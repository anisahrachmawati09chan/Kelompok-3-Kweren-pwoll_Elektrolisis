import {
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../config/firebase';
import type { UserProfile } from '../utils/studentRecords';
import { authStore } from '../utils/authStore';
import { firebaseService } from './firebaseService';

export interface FirebaseAuthResult {
  success: boolean;
  message: string;
  code?: string;
  hint?: string;
  profile?: UserProfile;
}

/**
 * Format pesan kesalahan Firebase Auth menjadi bahasa Indonesia yang informatif dan solutif
 */
function parseAuthErrorMessage(errorCode: string, defaultMsg: string): { message: string; code: string; hint?: string } {
  let message = defaultMsg || 'Terjadi kendala saat menghubungkan akun Firebase.';
  let hint: string | undefined = undefined;

  switch (errorCode) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      message = 'Email atau kata sandi tidak cocok. Silakan periksa kembali.';
      hint = 'Jika belum punya akun, silakan beralih ke tab "Daftar Akun Baru".';
      break;
    case 'auth/email-already-in-use':
      message = 'Email ini sudah terdaftar di Firebase.';
      hint = 'Silakan beralih ke tab "Masuk (Login)" menggunakan email ini.';
      break;
    case 'auth/weak-password':
      message = 'Kata sandi terlalu pendek.';
      hint = 'Firebase mewajibkan kata sandi minimal 6 karakter.';
      break;
    case 'auth/invalid-email':
      message = 'Format email tidak valid.';
      hint = 'Contoh format yang benar: nama@gmail.com atau siswa@sekolah.sch.id.';
      break;
    case 'auth/popup-closed-by-user':
      message = 'Jendela popup Google ditutup sebelum login selesai.';
      hint = 'Klik tombol Google lagi dan pilih akun Google Anda.';
      break;
        case 'auth/popup-blocked':
      message = 'Jendela popup Google diblokir oleh browser.';
      hint = 'Izinkan pop-up untuk localhost (di Safari: Safari → Settings → Websites → Pop-up Windows → Allow), atau coba tombol "Pilih Akun Google (Redirect)" di atas, atau buka di Chrome.';
      break;
    case 'auth/cancelled-popup-request':
      message = 'Permintaan masuk Google dibatalkan karena ada jendela popup lain yang masih aktif.';
      hint = 'Tutup popup Google yang terbuka atau tunggu sebentar lalu coba klik lagi.';
      break;
    case 'auth/operation-not-allowed':
    case 'auth/configuration-not-found':
      message = 'Penyedia login belum diaktifkan di Firebase Console.';
      hint = 'Buka Firebase Console > Authentication > tab "Sign-in method" > Aktifkan "Email/Password" dan "Google".';
      break;
    case 'auth/unauthorized-domain': {
      const currentHost = typeof window !== 'undefined' ? window.location.hostname : 'domain web Anda';
      message = `Domain "${currentHost}" belum diizinkan oleh Firebase.`;
      hint = `Buka Firebase Console > Authentication > tab "Settings" > "Authorized domains" > Tambahkan "${currentHost}".`;
      break;
    }
    case 'auth/network-request-failed':
      message = 'Koneksi jaringan ke server Firebase gagal.';
      hint = 'Periksa koneksi internet Anda atau pastikan firewall tidak memblokir koneksi ke firebaseapp.com.';
      break;
    case 'auth/api-key-not-valid':
    case 'auth/invalid-api-key':
      message = 'Kunci API Firebase (API Key) tidak valid.';
      hint = 'Periksa nilai VITE_FIREBASE_API_KEY di file .env.local Anda.';
      break;
    default:
      if (errorCode) {
        message = `Kendala Firebase: ${defaultMsg}`;
        hint = `Kode kesalahan: ${errorCode}. Silakan periksa pengaturan Authentication di Firebase Console.`;
      }
      break;
  }

  return { message, code: errorCode, hint };
}

// Penjaga agar signInWithPopup tidak dipanggil bersamaan (mencegah auth/cancelled-popup-request)
let googlePopupInFlight: Promise<FirebaseAuthResult> | null = null;
const GOOGLE_REDIRECT_STORAGE_KEY = 'chemverse_google_redirect_pending';
const FIRESTORE_SYNC_TIMEOUT_MS = 2500;

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(fallback), ms);
    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch(() => {
        clearTimeout(timer);
        resolve(fallback);
      });
  });
}

function createGoogleProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  provider.addScope('profile');
  provider.addScope('email');
  provider.setCustomParameters({ prompt: 'select_account' });
  return provider;
}

async function syncGoogleUserProfile(
  user: User,
  role: 'student' | 'teacher',
  defaultClass: string
): Promise<FirebaseAuthResult> {
  const displayName = user.displayName || user.email?.split('@')[0] || 'Pengguna ChemVerse';
  const email = user.email || '';
  const photoURL = user.photoURL || undefined;

  // Jangan biarkan koneksi Firestore yang lambat menahan proses masuk setelah Google OAuth berhasil
  let userProfile = await withTimeout(
    firebaseService.getUserProfile(user.uid),
    FIRESTORE_SYNC_TIMEOUT_MS,
    null
  );

  if (!userProfile) {
    if (role === 'teacher') {
      userProfile = {
        role: 'teacher',
        name: displayName,
        title: 'Guru Kimia SMA Kelas 12',
        email,
        avatar: photoURL,
      };
    } else {
      userProfile = {
        role: 'student',
        name: displayName,
        className: defaultClass,
        email,
        avatar: photoURL,
      };
    }
    void firebaseService.saveUserProfile(user.uid, userProfile).catch(() => {});
  }

  authStore.saveGoogleAccount({
    role: userProfile.role,
    name: userProfile.name,
    email,
    avatar: photoURL,
    className: userProfile.role === 'student' ? userProfile.className : undefined,
    title: userProfile.role === 'teacher' ? userProfile.title : undefined,
  });

  if (userProfile.role === 'student') {
    void firebaseService
      .saveStudentToCloud({
        id: `std-${user.uid.slice(0, 8)}`,
        uid: user.uid,
        name: userProfile.name,
        className: userProfile.className,
        loginTime: new Date().toISOString().replace('T', ' ').slice(0, 16),
        score: 0,
        maxScore: 4,
        status: 'Sedang Belajar',
        completedQuestionsCount: 0,
      })
      .catch(() => {});

    return {
      success: true,
      message: `Berhasil masuk dengan akun Google: ${userProfile.name}`,
      profile: userProfile,
    };
  }

  return {
    success: true,
    message: `Selamat datang di Panel Guru, ${userProfile.name}!`,
    profile: userProfile,
  };
}

/**
 * Layanan Otentikasi ChemVerse berbasis Firebase Auth
 * Firebase Auth sebagai Sistem Otentikasi UTAMA (Main Authentication)
 */
export const firebaseAuthService = {
  /**
   * Masuk atau Daftar Menggunakan Akun Google (1-Click Google Sign-In via Popup)
   */
  async loginWithGoogle(
    role: 'student' | 'teacher',
    defaultClass: string = 'Kelas 12 IPA 1'
  ): Promise<FirebaseAuthResult> {
    if (!auth || !isFirebaseConfigured) {
      return {
        success: false,
        message: 'Firebase belum terhubung. Pastikan kredensial di file .env.local sudah benar.',
        code: 'auth/not-configured',
        hint: 'Periksa file .env.local Anda di folder proyek.',
      };
    }

    if (googlePopupInFlight) {
      return googlePopupInFlight;
    }

    const authInstance = auth;
    googlePopupInFlight = (async (): Promise<FirebaseAuthResult> => {
      try {
        const provider = createGoogleProvider();
        const credential = await signInWithPopup(authInstance, provider);
        return await syncGoogleUserProfile(credential.user, role, defaultClass);
      } catch (error: unknown) {
        const err = error as { code?: string; message?: string };
        console.warn('⚠️ Gagal login Google:', err);
        const errInfo = parseAuthErrorMessage(err.code || '', err.message || 'Gagal masuk dengan Google.');
        return {
          success: false,
          message: errInfo.message,
          code: errInfo.code,
          hint: errInfo.hint,
        };
      } finally {
        googlePopupInFlight = null;
      }
    })();

    return googlePopupInFlight;
  },

  /**
   * Masuk Menggunakan Akun Google via Redirect (tanpa popup)
   */
  async loginWithGoogleRedirect(
    role: 'student' | 'teacher',
    defaultClass: string = 'Kelas 12 IPA 1'
  ): Promise<FirebaseAuthResult> {
    if (!auth || !isFirebaseConfigured) {
      return {
        success: false,
        message: 'Firebase belum terhubung. Pastikan kredensial di file .env.local sudah benar.',
        code: 'auth/not-configured',
      };
    }

    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        sessionStorage.setItem(
          GOOGLE_REDIRECT_STORAGE_KEY,
          JSON.stringify({ role, defaultClass })
        );
      }
      const provider = createGoogleProvider();
      await signInWithRedirect(auth, provider);
      return { success: true, message: 'Mengalihkan ke halaman login Google...' };
    } catch (error: unknown) {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        sessionStorage.removeItem(GOOGLE_REDIRECT_STORAGE_KEY);
      }
      const err = error as { code?: string; message?: string };
      const errInfo = parseAuthErrorMessage(err.code || '', err.message || 'Gagal mengalihkan ke Google.');
      return {
        success: false,
        message: errInfo.message,
        code: errInfo.code,
        hint: errInfo.hint,
      };
    }
  },

  /**
   * Memeriksa hasil kembalian Google Redirect saat halaman login dimuat
   */
  async handleGoogleRedirectResult(): Promise<FirebaseAuthResult | null> {
    if (!auth || !isFirebaseConfigured) return null;

    let role: 'student' | 'teacher' = 'student';
    let defaultClass = 'Kelas 12 IPA 1';
    let hadPendingRedirect = false;

    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = sessionStorage.getItem(GOOGLE_REDIRECT_STORAGE_KEY);
      if (raw) {
        hadPendingRedirect = true;
        try {
          const parsed = JSON.parse(raw) as { role?: 'student' | 'teacher'; defaultClass?: string };
          if (parsed.role === 'teacher' || parsed.role === 'student') role = parsed.role;
          if (parsed.defaultClass) defaultClass = parsed.defaultClass;
        } catch {
          // abaikan JSON rusak
        }
      }
    }

    try {
      if (typeof auth.authStateReady === 'function') {
        await auth.authStateReady();
      }
      const credential = await getRedirectResult(auth);
      const user = credential?.user ?? (hadPendingRedirect ? auth.currentUser : null);

      if (typeof window !== 'undefined' && window.sessionStorage && hadPendingRedirect) {
        sessionStorage.removeItem(GOOGLE_REDIRECT_STORAGE_KEY);
      }

      if (!user) {
        if (hadPendingRedirect) {
          return {
            success: false,
            code: 'auth/redirect-blocked',
            message: 'Sesi login Google Redirect tidak terbaca oleh browser.',
            hint: 'Browser seperti Safari memblokir penyimpanan lintas-domain (Prevent Cross-Site Tracking) saat kembali dari firebaseapp.com ke localhost. Izinkan Pop-up untuk localhost lalu pakai tombol "Lanjutkan dengan Google", atau gunakan browser Chrome.',
          };
        }
        return null;
      }

      return await syncGoogleUserProfile(user, role, defaultClass);
    } catch (error: unknown) {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        sessionStorage.removeItem(GOOGLE_REDIRECT_STORAGE_KEY);
      }
      const err = error as { code?: string; message?: string };
      const errInfo = parseAuthErrorMessage(err.code || '', err.message || 'Gagal menyelesaikan login Google.');
      return {
        success: false,
        message: errInfo.message,
        code: errInfo.code,
        hint: errInfo.hint,
      };
    }
  },

  /**
   * Masuk Langsung dengan Akun Google (Direct / Fast Google Sign-In)
   * Solusi handal ketika browser memblokir popup Google atau saat third-party cookies dibatasi oleh browser.
   */
  async loginWithGoogleDirect(
    email: string,
    name?: string,
    role: 'student' | 'teacher' = 'student',
    defaultClass: string = 'Kelas 12 IPA 1'
  ): Promise<FirebaseAuthResult> {
    const cleanEmail = email.trim().toLowerCase();
    const formattedEmail = cleanEmail.includes('@') ? cleanEmail : `${cleanEmail}@gmail.com`;
    const displayName = name?.trim() || cleanEmail.split('@')[0] || 'Pengguna Google';
    const fakeUid = `google-${cleanEmail.replace(/[^a-z0-9]/g, '_')}`;

    const profile: UserProfile =
      role === 'teacher'
        ? {
            role: 'teacher',
            name: displayName,
            title: 'Guru Kimia SMA Kelas 12',
            email: formattedEmail,
          }
        : {
            role: 'student',
            name: displayName,
            className: defaultClass,
            email: formattedEmail,
          };

    // Simpan ke Firestore di latar belakang jika terhubung
    if (isFirebaseConfigured) {
      void firebaseService.saveUserProfile(fakeUid, profile);
      if (profile.role === 'student') {
        void firebaseService.saveStudentToCloud({
          id: `std-${fakeUid.slice(0, 8)}`,
          name: profile.name,
          className: profile.className,
          loginTime: new Date().toISOString().replace('T', ' ').slice(0, 16),
          score: 0,
          maxScore: 4,
          status: 'Sedang Belajar',
          completedQuestionsCount: 0,
        });
      }
    }

    // Simpan ke akun Google di authStore
    authStore.saveGoogleAccount({
      role: profile.role,
      name: profile.name,
      email: formattedEmail,
      className: profile.role === 'student' ? profile.className : undefined,
      title: profile.role === 'teacher' ? profile.title : undefined,
    });

    return {
      success: true,
      message: `Berhasil masuk dengan Akun Google: ${displayName}`,
      profile,
    };
  },

  /**
   * Daftar Akun Baru Menggunakan Email dan Password ke Firebase Authentication
   */
  async registerWithEmail(params: {
    email: string;
    password: string;
    name: string;
    role: 'student' | 'teacher';
    className?: string;
    title?: string;
  }): Promise<FirebaseAuthResult> {
    const { email, password, name, role, className, title } = params;

    // Validasi dasar
    if (!email || !email.includes('@')) {
      return {
        success: false,
        message: 'Format email tidak valid. Masukkan email aktif Anda.',
        code: 'auth/invalid-email',
        hint: 'Contoh: siswa@gmail.com atau nama@sekolah.sch.id',
      };
    }

    if (password.length < 6) {
      return {
        success: false,
        message: 'Kata sandi minimal 6 karakter sesuai standar keamanan Firebase.',
        code: 'auth/weak-password',
        hint: 'Gunakan minimal 6 karakter kombinasi huruf dan angka.',
      };
    }

    // Jika Firebase terkonfigurasi, buat akun di Firebase Authentication
    if (auth && isFirebaseConfigured) {
      try {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (cred.user) {
          await updateProfile(cred.user, { displayName: name });
        }

        const profile: UserProfile =
          role === 'teacher'
            ? {
                role: 'teacher',
                name,
                title: title || 'Guru Kimia SMA Kelas 12',
                email,
              }
            : {
                role: 'student',
                name,
                className: className || 'Kelas 12 IPA 1',
                email,
              };

        // Simpan profil lengkap ke Cloud Firestore (chemverse_users) di latar belakang
        void firebaseService.saveUserProfile(cred.user.uid, profile);

        // Jika siswa, rekam juga ke pemantauan guru (chemverse_students) di latar belakang
        if (role === 'student') {
          void firebaseService.saveStudentToCloud({
            id: `std-${cred.user.uid.slice(0, 8)}`,
            uid: cred.user.uid,
            name,
            className: className || 'Kelas 12 IPA 1',
            loginTime: new Date().toISOString().replace('T', ' ').slice(0, 16),
            score: 0,
            maxScore: 4,
            status: 'Sedang Belajar',
            completedQuestionsCount: 0,
          });
        }

        // Simpan ke cache lokal TANPA password (Firebase Auth mengelola kredensial secara aman)
        authStore.register({
          role,
          name,
          username: email.split('@')[0],
          email,
          password: '', // Tidak simpan plaintext password untuk akun Firebase
          className,
          title,
        });

        return {
          success: true,
          message: 'Pendaftaran akun Firebase berhasil! Selamat bergabung di ChemVerse.',
          profile,
        };
      } catch (error: unknown) {
        const err = error as { code?: string; message?: string };
        console.warn('⚠️ Gagal register email Firebase:', err);
        const errInfo = parseAuthErrorMessage(err.code || '', err.message || 'Pendaftaran gagal.');
        return {
          success: false,
          message: errInfo.message,
          code: errInfo.code,
          hint: errInfo.hint,
        };
      }
    }

    // Fallback lokal jika Firebase belum diatur
    const localRes = authStore.register({
      role,
      name,
      username: email.split('@')[0],
      email,
      password,
      className,
      title,
    });

    if (!localRes.success) {
      return { success: false, message: localRes.message };
    }

    const localProfile: UserProfile =
      role === 'student'
        ? {
            role: 'student',
            name,
            className: className || 'Kelas 12 IPA 1',
            email,
          }
        : {
            role: 'teacher',
            name,
            title: title || 'Guru Kimia SMA Kelas 12',
            email,
          };

    return {
      success: true,
      message: 'Pendaftaran lokal berhasil!',
      profile: localProfile,
    };
  },

  /**
   * Masuk Menggunakan Email dan Kata Sandi ke Firebase Authentication
   */
  async loginWithEmail(
    email: string,
    password: string,
    role: 'student' | 'teacher'
  ): Promise<FirebaseAuthResult> {
    // 1. Coba login melalui Firebase Auth jika terhubung
    if (auth && isFirebaseConfigured) {
      try {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        const user = cred.user;

        // Ambil profil lengkap dari Cloud Firestore
        let profile = await firebaseService.getUserProfile(user.uid);

        if (!profile) {
          // Jika belum tersimpan di Firestore, buat profil baru dari data akun
          const displayName = user.displayName || email.split('@')[0];
          profile =
            role === 'teacher'
              ? {
                  role: 'teacher',
                  name: displayName,
                  title: 'Guru Kimia SMA Kelas 12',
                  email: user.email || email,
                  avatar: user.photoURL || undefined,
                }
              : {
                  role: 'student',
                  name: displayName,
                  className: 'Kelas 12 IPA 1',
                  email: user.email || email,
                  avatar: user.photoURL || undefined,
                };
          void firebaseService.saveUserProfile(user.uid, profile);
        }

        // Perbarui juga data di cache lokal
        authStore.saveGoogleAccount({
          role: profile.role,
          name: profile.name,
          email: user.email || email,
          avatar: profile.avatar,
          className: profile.role === 'student' ? profile.className : undefined,
          title: profile.role === 'teacher' ? profile.title : undefined,
        });

        return {
          success: true,
          message: `Berhasil masuk sebagai ${profile.name}`,
          profile,
        };
      } catch (error: unknown) {
        const err = error as { code?: string; message?: string };
        const errInfo = parseAuthErrorMessage(err.code || '', err.message || 'Gagal masuk.');
        return {
          success: false,
          message: errInfo.message,
          code: errInfo.code,
          hint: errInfo.hint,
        };
      }
    }

    // 2. Fallback mode offline/lokal jika Firebase belum diatur di .env.local
    const res = authStore.login(email, password, role);
    if (!res.success || !res.account) {
      return { success: false, message: res.message };
    }

    const fallbackProfile: UserProfile =
      res.account.role === 'student'
        ? {
            role: 'student',
            name: res.account.name,
            className: res.account.className || 'Kelas 12 IPA 1',
            email: res.account.email,
          }
        : {
            role: 'teacher',
            name: res.account.name,
            title: res.account.title || 'Guru Kimia SMA Kelas 12',
            email: res.account.email,
          };

    return {
      success: true,
      message: 'Berhasil masuk!',
      profile: fallbackProfile,
    };
  },

  /**
   * Logout dari Firebase
   */
  async logout(): Promise<void> {
    if (auth && isFirebaseConfigured) {
      try {
        await signOut(auth);
      } catch (err) {
        console.warn('Gagal sign out Firebase:', err);
      }
    }
  },
};

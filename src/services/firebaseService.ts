import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../config/firebase';
import type { StudentRecord, UserProfile } from '../utils/studentRecords';
import { studentRecordStore } from '../utils/studentRecords';
import type { QuizQuestion } from '../data/questionsData';
import { DEFAULT_QUESTIONS, questionStore } from '../data/questionsData';
import type { TeacherQuestion } from '../features/teacher/teacherData';
import { getSavedQuestions, saveQuestions } from '../features/teacher/teacherData';

const COLLECTION_USERS = 'chemverse_users';
const COLLECTION_STUDENTS = 'chemverse_students';
const COLLECTION_QUESTIONS = 'chemverse_questions';
const COLLECTION_TEACHER_QUESTIONS = 'chemverse_teacher_questions';
const CURRENT_QUESTIONS_BANK_VERSION = 4;
const FIRESTORE_OP_TIMEOUT_MS = 4000;

/**
 * Menjalankan operasi Firestore dengan batas waktu agar UI/login tidak macet
 * ketika klien sedang offline, database belum dibuat, atau koneksi WebChannel terblokir.
 */
function withFirestoreTimeout<T>(promise: Promise<T>, timeoutMs: number = FIRESTORE_OP_TIMEOUT_MS): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Firestore operation timed out after ${timeoutMs}ms (client offline or unreachable)`));
    }, timeoutMs);

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

/**
 * Layanan Sinkronisasi Cloud Firebase Firestore untuk ChemVerse
 * Mendukung arsitektur Hybrid (Cloud Firestore + LocalStorage Fallback)
 * sehingga aplikasi tidak akan macet atau blank jika koneksi internet terputus.
 */
export const firebaseService = {
  /**
   * Menyimpan atau memperbarui profil pengguna di Cloud Firestore (chemverse_users)
   */
  async saveUserProfile(uid: string, profile: UserProfile): Promise<boolean> {
    if (!db || !isFirebaseConfigured) return false;
    try {
      const userRef = doc(db, COLLECTION_USERS, uid);
      await withFirestoreTimeout(
        setDoc(
          userRef,
          {
            uid,
            role: profile.role,
            name: profile.name,
            email: profile.email || '',
            avatar: profile.avatar || '',
            ...(profile.role === 'student'
              ? { className: profile.className }
              : { title: profile.title }),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        )
      );
      console.log(`☁️ Profil user "${profile.name}" tersimpan di Cloud Firestore.`);
      return true;
    } catch (err) {
      console.warn('⚠️ Gagal menyimpan profil ke Firestore:', err);
      return false;
    }
  },

  /**
   * Mengambil profil pengguna dari Cloud Firestore berdasarkan UID
   */
  async getUserProfile(uid: string): Promise<UserProfile | null> {
    if (!db || !isFirebaseConfigured) return null;
    try {
      const userRef = doc(db, COLLECTION_USERS, uid);
      const snap = await withFirestoreTimeout(getDoc(userRef));
      if (snap.exists()) {
        const data = snap.data();
        if (data.role === 'teacher') {
          return {
            role: 'teacher',
            name: data.name || 'Guru Kimia',
            title: data.title || 'Guru Kimia SMA Kelas 12',
            email: data.email || undefined,
            avatar: data.avatar || undefined,
          };
        } else {
          return {
            role: 'student',
            name: data.name || 'Siswa',
            className: data.className || 'Kelas 12 IPA 1',
            email: data.email || undefined,
            avatar: data.avatar || undefined,
          };
        }
      }
      return null;
    } catch (err) {
      console.warn('⚠️ Gagal mengambil profil dari Firestore:', err);
      return null;
    }
  },

  /**
   * Menyimpan atau memperbarui data siswa ke Cloud Firestore
   */
  async saveStudentToCloud(student: StudentRecord): Promise<boolean> {
    if (!db || !isFirebaseConfigured) {
      // Fallback lokal
      return false;
    }

    try {
      // Gunakan student.id (unik per akun) sebagai Firestore document ID
      // untuk mencegah tabrakan data siswa yang memiliki nama sama
      const docId = student.id || `std_${student.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
      const studentDocRef = doc(db, COLLECTION_STUDENTS, docId);

      await withFirestoreTimeout(
        setDoc(
          studentDocRef,
          {
            id: student.id,
            uid: student.uid || null,
            name: student.name,
            className: student.className,
            loginTime: student.loginTime,
            score: student.score,
            maxScore: student.maxScore,
            status: student.status,
            completedQuestionsCount: student.completedQuestionsCount,
            attempts: student.attempts || [],
            instrumentVersion: student.instrumentVersion || 'v1.0',
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        )
      );

      console.log(`☁️ Data siswa "${student.name}" berhasil disinkronkan ke Firestore.`);
      return true;
    } catch (err) {
      console.warn('⚠️ Gagal menyimpan data siswa ke Firestore:', err);
      return false;
    }
  },

  /**
   * Mengambil seluruh data siswa dari Cloud Firestore
   */
  async fetchStudentsFromCloud(): Promise<StudentRecord[]> {
    if (!db || !isFirebaseConfigured) {
      return studentRecordStore.getAll();
    }

    try {
      const q = query(collection(db, COLLECTION_STUDENTS), orderBy('loginTime', 'desc'));
      const snapshot = await withFirestoreTimeout(getDocs(q));

      if (snapshot.empty) {
        // Jika Firestore masih kosong, gunakan data lokal dan unggah ke cloud di latar belakang
        const localList = studentRecordStore.getAll();
        void Promise.allSettled(localList.map((item) => this.saveStudentToCloud(item)));
        return localList;
      }

      const list: StudentRecord[] = [];
      snapshot.forEach((d) => {
        const data = d.data();
        list.push({
          id: data.id || d.id,
          name: data.name,
          className: data.className,
          loginTime: data.loginTime || '',
          score: data.score || 0,
          maxScore: data.maxScore || 4,
          status: data.status || 'Sedang Belajar',
          completedQuestionsCount: data.completedQuestionsCount || 0,
        });
      });

      return list;
    } catch (err) {
      console.warn('⚠️ Gagal mengambil data siswa dari Firestore, menggunakan data lokal:', err);
      return studentRecordStore.getAll();
    }
  },

  /**
   * Menyimpan bank soal ke Cloud Firestore
   */
  async saveQuestionsToCloud(questions: QuizQuestion[]): Promise<boolean> {
    if (!db || !isFirebaseConfigured) {
      return false;
    }

    try {
      const bankDocRef = doc(db, COLLECTION_QUESTIONS, 'default_bank');
      await withFirestoreTimeout(
        setDoc(bankDocRef, {
          items: questions,
          bankVersion: CURRENT_QUESTIONS_BANK_VERSION,
          updatedAt: serverTimestamp(),
        })
      );
      console.log('☁️ Bank soal berhasil disinkronkan ke Firestore.');
      return true;
    } catch (err) {
      console.warn('⚠️ Gagal menyimpan bank soal ke Firestore:', err);
      return false;
    }
  },

  /**
   * Mengambil bank soal dari Cloud Firestore
   */
  async fetchQuestionsFromCloud(): Promise<QuizQuestion[]> {
    if (!db || !isFirebaseConfigured) {
      return questionStore.getQuestions();
    }

    try {
      const bankDocRef = doc(db, COLLECTION_QUESTIONS, 'default_bank');
      const snap = await withFirestoreTimeout(getDoc(bankDocRef));

      if (snap.exists()) {
        const data = snap.data();
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          const cloudItems = data.items as QuizQuestion[];
          const cloudVersion = typeof data.bankVersion === 'number' ? data.bankVersion : 1;

          // Jika bank soal cloud berasal dari versi lama, perbarui dengan soal bawaan terbaru (sudah teracak)
          if (cloudVersion < CURRENT_QUESTIONS_BANK_VERSION) {
            const defaultIdSet = new Set(DEFAULT_QUESTIONS.map((q) => q.id));
            const customQuestions = cloudItems.filter((q) => !defaultIdSet.has(q.id));
            const merged = [...DEFAULT_QUESTIONS, ...customQuestions];
            questionStore.saveQuestions(merged);
            await this.saveQuestionsToCloud(merged);
            return merged;
          }

          return cloudItems;
        }
      }

      // Jika cloud masih kosong, inisialisasi dari default lokal
      const defaultQ = questionStore.getQuestions();
      await this.saveQuestionsToCloud(defaultQ);
      return defaultQ;
    } catch (err) {
      console.warn('⚠️ Gagal mengambil bank soal dari Firestore:', err);
      return questionStore.getQuestions();
    }
  },

  /**
   * Menyimpan atau memperbarui satu pertanyaan diskusi siswa ke Cloud Firestore
   */
  async saveTeacherQuestionToCloud(question: TeacherQuestion): Promise<boolean> {
    if (!db || !isFirebaseConfigured) {
      return false;
    }

    try {
      const qDocRef = doc(db, COLLECTION_TEACHER_QUESTIONS, question.id);
      const sanitizedReplies = (question.replies || []).map((r) => ({
        id: r.id,
        senderType: r.senderType,
        senderName: r.senderName,
        senderRole: r.senderRole,
        content: r.content,
        timestamp: r.timestamp,
        ...(r.formulaNotes ? { formulaNotes: r.formulaNotes } : {}),
      }));

      await setDoc(
        qDocRef,
        {
          id: question.id,
          studentName: question.studentName,
          studentClass: question.studentClass,
          teacherId: question.teacherId,
          teacherName: question.teacherName,
          topic: question.topic,
          title: question.title,
          content: question.content,
          status: question.status,
          createdAt: question.createdAt,
          createdAtMs: question.createdAtMs ?? 0,
          replies: sanitizedReplies,
          likes: question.likes ?? 0,
          pinned: Boolean(question.pinned),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      return true;
    } catch (err) {
      console.warn('⚠️ Gagal menyimpan pertanyaan siswa ke Firestore:', err);
      return false;
    }
  },

  /**
   * Menghapus pertanyaan diskusi siswa dari Cloud Firestore
   */
  async deleteTeacherQuestionFromCloud(questionId: string): Promise<boolean> {
    if (!db || !isFirebaseConfigured) {
      return false;
    }

    try {
      await deleteDoc(doc(db, COLLECTION_TEACHER_QUESTIONS, questionId));
      return true;
    } catch (err) {
      console.warn('⚠️ Gagal menghapus pertanyaan siswa dari Firestore:', err);
      return false;
    }
  },

  /**
   * Mengambil seluruh pertanyaan diskusi siswa dari Cloud Firestore
   */
  async fetchTeacherQuestionsFromCloud(): Promise<TeacherQuestion[]> {
    if (!db || !isFirebaseConfigured) {
      return getSavedQuestions();
    }

    try {
      const snapshot = await getDocs(collection(db, COLLECTION_TEACHER_QUESTIONS));

      if (snapshot.empty) {
        const localList = getSavedQuestions();
        for (const item of localList) {
          await this.saveTeacherQuestionToCloud(item);
        }
        return localList;
      }

      const cloudList: TeacherQuestion[] = [];
      snapshot.forEach((d) => {
        const data = d.data();
        cloudList.push({
          id: data.id || d.id,
          studentName: data.studentName || 'Siswa',
          studentClass: data.studentClass || 'Kelas 12 IPA',
          teacherId: data.teacherId || 'guru-ratna',
          teacherName: data.teacherName || 'Dra. Hj. Ratna Juwita, M.Pd.',
          topic: data.topic || '',
          title: data.title || '',
          content: data.content || '',
          status: data.status === 'waiting' ? 'waiting' : 'answered',
          createdAt: data.createdAt || '',
          createdAtMs: typeof data.createdAtMs === 'number' ? data.createdAtMs : 0,
          replies: Array.isArray(data.replies) ? data.replies : [],
          likes: typeof data.likes === 'number' ? data.likes : 0,
          pinned: Boolean(data.pinned),
        });
      });

      cloudList.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
      saveQuestions(cloudList);
      return cloudList;
    } catch (err) {
      console.warn('⚠️ Gagal mengambil pertanyaan siswa dari Firestore, menggunakan data lokal:', err);
      return getSavedQuestions();
    }
  },
};

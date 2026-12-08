import { useState, useEffect } from 'react';
import { Sidebar } from './components/dashboard/Sidebar';
import { TopNavbar } from './components/dashboard/TopNavbar';
import { WelcomeBanner } from './components/dashboard/WelcomeBanner';
import { LearningCardsRow } from './components/dashboard/LearningCardsRow';
import { HomeElectrolysisSimulation } from './components/dashboard/HomeElectrolysisSimulation';
import { QuickAppsGrid } from './components/dashboard/QuickAppsGrid';
import { ChemistryStatsWidget } from './components/dashboard/ChemistryStatsWidget';
import { LabSheetModal } from './features/home/LabSheetModal';
import { ModulAjarModal } from './features/home/ModulAjarModal';
import { HelpModal } from './components/help/HelpModal';
import { AskTeacherView } from './features/teacher/AskTeacherView';
import { ReferenceCenterView } from './features/reference/ReferenceCenterView';
import { LearningHistoryView } from './features/history/LearningHistoryView';
import { VirtualLabModal } from './features/virtualLab/VirtualLabModal';
import { LoginScreen } from './components/auth/LoginScreen';
import { TeacherDashboard } from './features/teacher/TeacherDashboard';
import type { TeacherQuestion } from './features/teacher/teacherData';
import {
  getSavedQuestions,
  saveQuestions as saveTeacherQuestionsLocal,
  STORAGE_KEY_TEACHER_QUESTIONS,
} from './features/teacher/teacherData';
import type { UserProfile, StudentRecord } from './utils/studentRecords';
import { studentRecordStore, STORAGE_KEY_STUDENTS } from './utils/studentRecords';
import type { QuizQuestion } from './data/questionsData';
import { questionStore } from './data/questionsData';
import { isFirebaseConfigured } from './config/firebase';
import { firebaseService } from './services/firebaseService';
import { firebaseAuthService } from './services/firebaseAuthService';
import { Lock, BookOpen } from 'lucide-react';

const STORAGE_KEY_USER = 'chemverse_active_user_v2';

/**
 * ChemVerse App - Modern Chemistry Learning Platform
 * Mendukung 2 Peran Utama:
 * 1. Akun Siswa: Mengakses beranda belajar, mengerjakan kuis 1.6, nilai otomatis tersimpan.
 * 2. Akun Guru: Mengakses Dashboard Guru (melihat data siswa, export ke Excel, menambah & mengubah soal).
 */
function App() {
  // State profil pengguna yang aktif (Siswa atau Guru)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const saved = localStorage.getItem(STORAGE_KEY_USER);
        if (saved) return JSON.parse(saved);
      }
    } catch {
      // Fallback
    }
    return null;
  });

  // State tampilan khusus guru: 'dashboard' atau 'student_preview'
  const [teacherViewMode, setTeacherViewMode] = useState<'dashboard' | 'student_preview'>('dashboard');

  // State tab aktif di TeacherDashboard
  const [teacherDashboardTab, setTeacherDashboardTab] = useState<
    'students' | 'questions' | 'student_questions'
  >('students');

  // State daftar siswa dan skor latihan
  const [students, setStudents] = useState<StudentRecord[]>(() => studentRecordStore.getAll());

  // State bank soal kuis dinamis
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => questionStore.getQuestions());

  // State pertanyaan diskusi siswa ke guru (Tanya Guru)
  const [teacherQuestions, setTeacherQuestions] = useState<TeacherQuestion[]>(() =>
    getSavedQuestions()
  );

  // State tab sidebar beranda siswa
  const [activeTab, setActiveTab] = useState<string>('home');

  // State pencarian konsep di topbar
  const [searchQuery, setSearchQuery] = useState<string>('');

  // State modal lembar kerja laboratorium Modul 1
  const [isLabSheetOpen, setIsLabSheetOpen] = useState<boolean>(false);
  const [selectedSubtopicId, setSelectedSubtopicId] = useState<string>('1.1');

  // State modal Modul Ajar 5E (tombol "Buka Lembar Modul" di Target Modul 1)
  const [isModulAjarOpen, setIsModulAjarOpen] = useState<boolean>(false);

  // State modal Lab Virtual Interaktif (Media Bantu Siswa Memahami Materi)
  const [isVirtualLabOpen, setIsVirtualLabOpen] = useState<boolean>(false);

  // State modal Tanya Guru / Kontak Tim Pendiri (dari commit c858d67)
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);

  // State notifikasi toast melayang
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  /**
   * Sinkronisasi data awal dari Cloud Firestore saat aplikasi pertama kali dimuat (jika Firebase terkonfigurasi)
   */
  useEffect(() => {
    if (!isFirebaseConfigured) return;

    let isMounted = true;
    const initCloudData = async () => {
      try {
        const cloudStudents = await firebaseService.fetchStudentsFromCloud();
        if (isMounted && cloudStudents && cloudStudents.length > 0) {
          studentRecordStore.saveAll(cloudStudents);
          setStudents(cloudStudents);
        }

        const cloudQuestions = await firebaseService.fetchQuestionsFromCloud();
        if (isMounted && cloudQuestions && cloudQuestions.length > 0) {
          setQuestions(cloudQuestions);
        }

        const cloudTeacherQuestions = await firebaseService.fetchTeacherQuestionsFromCloud();
        if (isMounted && cloudTeacherQuestions && cloudTeacherQuestions.length > 0) {
          setTeacherQuestions(cloudTeacherQuestions);
        }
      } catch (err) {
        console.warn('Gagal memuat data awal dari Firestore:', err);
      }
    };

    initCloudData();

    const unsubscribeTeacherQuestions = firebaseService.subscribeTeacherQuestions((cloudList) => {
      if (isMounted && cloudList.length > 0) {
        setTeacherQuestions(cloudList);
      }
    });

    const unsubscribeStudents = firebaseService.subscribeStudents((cloudList) => {
      if (isMounted && cloudList.length > 0) {
        studentRecordStore.saveAll(cloudList);
        setStudents(cloudList);
      }
    });

    return () => {
      isMounted = false;
      unsubscribeTeacherQuestions();
      unsubscribeStudents();
    };
  }, []);

  /**
   * Sinkronisasi pertanyaan diskusi & nilai siswa antar tab browser (mode lokal)
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY_TEACHER_QUESTIONS && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) {
            setTeacherQuestions(parsed);
          }
        } catch {
          // Abaikan JSON tidak valid
        }
      } else if (e.key === STORAGE_KEY_STUDENTS && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) {
            setStudents(parsed);
          }
        } catch {
          // Abaikan JSON tidak valid
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  /**
   * Handler Login Siswa atau Guru
   */
  const handleLogin = (profile: UserProfile) => {
    setUserProfile(profile);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(profile));
      }
    } catch (err) {
      console.warn('Gagal menyimpan profil login:', err);
    }

    if (profile.role === 'student') {
      // Rekam login siswa ke database lokal untuk guru
      const updated = studentRecordStore.recordLogin(profile.name, profile.className);
      setStudents(updated);
      setActiveTab('home');
      triggerToast(`Selamat datang, ${profile.name}!`);

      // Sinkronkan ke Cloud Firestore jika terhubung
      if (isFirebaseConfigured) {
        const currentStudent = updated.find((s) => s.name === profile.name);
        if (currentStudent) {
          firebaseService.saveStudentToCloud(currentStudent);
        }
      }
    } else {
      // Masuk ke dashboard guru
      setTeacherViewMode('dashboard');
      triggerToast(`Selamat datang di Panel Guru, ${profile.name}!`);
    }
  };

  /**
   * Handler Logout
   */
  const handleLogout = () => {
    setUserProfile(null);
    firebaseAuthService.logout().catch(() => {});
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(STORAGE_KEY_USER);
      }
    } catch (err) {
      console.warn('Gagal menghapus profil dari storage:', err);
    }
    triggerToast('Anda telah keluar. Silakan pilih akun masuk.');
  };

  /**
   * Handler saat profil siswa / guru diperbarui (nama, kelas, foto profil)
   */
  const handleUpdateProfile = (updated: UserProfile) => {
    const oldName = userProfile?.name || updated.name;
    setUserProfile(updated);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updated));
      }
    } catch (err) {
      console.warn('Gagal menyimpan profil terupdate:', err);
    }

    if (updated.role === 'student') {
      const newRecords = studentRecordStore.updateProfileInfo(oldName, {
        name: updated.name,
        className: updated.className,
      });
      setStudents(newRecords);
    }
    triggerToast(`Profil ${updated.name} berhasil diperbarui!`);
  };

  /**
   * Handler saat siswa memperoleh skor & rincian kesalahan di akhir kuis LabSheetModal
   */
  const handleStudentScoreUpdate = (
    score: number,
    maxScore: number,
    wrongCount?: number,
    wrongQuestions?: string[]
  ) => {
    if (userProfile && userProfile.role === 'student') {
      const updated = studentRecordStore.updateScore(
        userProfile.name,
        score,
        maxScore,
        wrongCount,
        wrongQuestions,
        userProfile.className
      );
      setStudents(updated);

      // Sinkronkan nilai dan kesalahan terbaru ke Cloud Firestore jika terhubung
      if (isFirebaseConfigured) {
        const currentStudent = updated.find(
          (s) => s.name.toLowerCase() === userProfile.name.toLowerCase()
        );
        if (currentStudent) {
          firebaseService.saveStudentToCloud(currentStudent);
        }
      }
    }
  };

  /**
   * Handler Guru: Simpan perubahan soal (Tambah / Edit / Hapus)
   */
  const handleSaveQuestions = (newQuestions: QuizQuestion[]) => {
    setQuestions(newQuestions);
    questionStore.saveQuestions(newQuestions);
    if (isFirebaseConfigured) {
      firebaseService.saveQuestionsToCloud(newQuestions);
    }
    triggerToast('Bank soal berhasil diperbarui!');
  };

  /**
   * Handler Guru: Reset ke soal standar PRD
   */
  const handleResetQuestions = () => {
    const defaultList = questionStore.resetToDefault();
    setQuestions(defaultList);
    if (isFirebaseConfigured) {
      firebaseService.saveQuestionsToCloud(defaultList);
    }
    triggerToast('Bank soal dikembalikan ke daftar soal standar Kurikulum Merdeka.');
  };

  /**
   * Handler Guru: Sinkronisasi Manual Data dari Cloud Firestore
   */
  const handleSyncCloud = async () => {
    if (!isFirebaseConfigured) {
      triggerToast('⚠️ Firebase belum terhubung. Periksa konfigurasi di .env.local.');
      return;
    }
    triggerToast('Menghubungkan ke Cloud Firestore...');
    try {
      const cloudStudents = await firebaseService.fetchStudentsFromCloud();
      setStudents(cloudStudents);
      const cloudQuestions = await firebaseService.fetchQuestionsFromCloud();
      setQuestions(cloudQuestions);
      const cloudTeacherQuestions = await firebaseService.fetchTeacherQuestionsFromCloud();
      setTeacherQuestions(cloudTeacherQuestions);
      // S2-03-06: Periksa apakah data benar-benar dari cloud atau dari fallback lokal
      const isOnline = typeof navigator !== 'undefined' && navigator.onLine;
      if (isOnline) {
        triggerToast('✅ Sinkronisasi Cloud Firestore berhasil!');
      } else {
        triggerToast('📴 Mode Offline: Menggunakan data lokal (Firestore tidak terhubung). Hubungkan internet untuk sinkronisasi.');
      }
    } catch {
      triggerToast('❌ Gagal menyinkronkan data dari Cloud Firestore. Data lokal tetap digunakan.');
    }
  };

  const handleOpenStudySheet = (subtopicId: string = '1.1') => {
    setSelectedSubtopicId(subtopicId);
    setIsLabSheetOpen(true);
  };

  /**
   * Handler Pertanyaan Diskusi Siswa -> Guru (Simpan lokal + sinkron Cloud Firestore)
   */
  const handleAddTeacherQuestion = (newQuestion: TeacherQuestion) => {
    setTeacherQuestions((prev) => {
      const updated = [newQuestion, ...prev];
      saveTeacherQuestionsLocal(updated);
      return updated;
    });
    if (isFirebaseConfigured) {
      firebaseService.saveTeacherQuestionToCloud(newQuestion);
    }
  };

  const handleUpdateTeacherQuestion = (updatedQuestion: TeacherQuestion) => {
    setTeacherQuestions((prev) => {
      const updated = prev.map((q) => (q.id === updatedQuestion.id ? updatedQuestion : q));
      saveTeacherQuestionsLocal(updated);
      return updated;
    });
    if (isFirebaseConfigured) {
      firebaseService.saveTeacherQuestionToCloud(updatedQuestion);
    }
  };

  const handleDeleteTeacherQuestion = (questionId: string) => {
    setTeacherQuestions((prev) => {
      const updated = prev.filter((q) => q.id !== questionId);
      saveTeacherQuestionsLocal(updated);
      return updated;
    });
    if (isFirebaseConfigured) {
      firebaseService.deleteTeacherQuestionFromCloud(questionId);
    }
  };

  // 1. JIKA BELUM LOGIN: Tampilkan Layar Pilihan Masuk (Siswa / Guru)
  if (!userProfile) {
    return <LoginScreen onLogin={handleLogin} defaultClass="Kelas 12 IPA 1" />;
  }

  // 2. JIKA GURU MEMBUKA DASHBOARD GURU:
  if (userProfile.role === 'teacher' && teacherViewMode === 'dashboard') {
    return (
      <div className="app-teacher-root">
        <TeacherDashboard
          teacherProfile={userProfile}
          students={students}
          questions={questions}
          onSaveQuestions={handleSaveQuestions}
          onResetQuestions={handleResetQuestions}
          studentQuestions={teacherQuestions}
          onUpdateStudentQuestion={handleUpdateTeacherQuestion}
          onDeleteStudentQuestion={handleDeleteTeacherQuestion}
          activeTab={teacherDashboardTab}
          onTabChange={setTeacherDashboardTab}
          onOpenStudentView={() => setTeacherViewMode('student_preview')}
          onLogout={handleLogout}
          isFirebaseConnected={isFirebaseConfigured}
          onSyncCloud={handleSyncCloud}
        />

        {toastMessage && (
          <div className="dash-toast" role="alert">
            <Lock size={16} className="dash-toast-icon" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    );
  }

  // 3. JIKA SISWA ATAU GURU SEDANG PRATINJAU SISWA:
  const isTeacherPreview = userProfile.role === 'teacher' && teacherViewMode === 'student_preview';

  return (
    <div className="dashboard-layout">
      {/* Banner Notifikasi jika Guru sedang dalam Mode Pratinjau Siswa */}
      {isTeacherPreview && (
        <div className="teacher-preview-banner">
          <span>Anda sedang melihat tampilan siswa sebagai <strong>{userProfile.name}</strong>.</span>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => setTeacherViewMode('dashboard')}
          >
            <BookOpen size={14} />
            <span>Kembali ke Dashboard Guru</span>
          </button>
        </div>
      )}

      {/* 1. Sidebar Navigasi Kiri */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={(tabId) => {
          if (tabId === 'teacher' && userProfile.role === 'teacher') {
            setTeacherViewMode('dashboard');
            return;
          }
          if (tabId === 'help') {
            setIsContactModalOpen(true);
            return;
          }
          if (tabId === 'modules') {
            handleOpenStudySheet('1.1');
            return;
          }
          setActiveTab(tabId);
        }}
        onLogout={handleLogout}
        isTeacher={userProfile.role === 'teacher'}
      />

      {/* 2. Area Konten Utama Beranda Siswa */}
      <main className="dashboard-main">
        {/* Topbar dengan Search & Profil Akun */}
        <TopNavbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenStudySheet={() => handleOpenStudySheet('1.1')}
          userProfile={userProfile}
          onLogout={handleLogout}
          onOpenTeacherDashboard={
            userProfile.role === 'teacher' ? () => setTeacherViewMode('dashboard') : undefined
          }
          onUpdateProfile={handleUpdateProfile}
        />

        {/* TAMPILAN BERDASARKAN TAB AKTIF: HALAMAN PESAN / TANYA GURU VS PUSAT REFERENSI VS RIWAYAT VS BERANDA */}
        {activeTab === 'discuss' ? (
          <AskTeacherView
            studentProfile={userProfile}
            questions={teacherQuestions}
            onAddQuestion={handleAddTeacherQuestion}
            onUpdateQuestion={handleUpdateTeacherQuestion}
            onBackToHome={() => setActiveTab('home')}
            onOpenHelp={() => setIsContactModalOpen(true)}
            onOpenTeacherDashboard={
              userProfile.role === 'teacher'
                ? () => {
                    setTeacherDashboardTab('student_questions');
                    setTeacherViewMode('dashboard');
                  }
                : undefined
            }
          />
        ) : activeTab === 'reference' ? (
          <ReferenceCenterView
            onOpenStudySheet={(subId) => handleOpenStudySheet(subId)}
            onOpenVirtualLab={() => setIsVirtualLabOpen(true)}
          />
        ) : activeTab === 'history' ? (
          <LearningHistoryView
            userProfile={userProfile}
            questions={questions}
            onOpenStudySheet={(subId) => handleOpenStudySheet(subId)}
            onOpenVirtualLab={() => setIsVirtualLabOpen(true)}
          />
        ) : (
          <>
            {/* Banner Sambutan Personalisasi */}
            <WelcomeBanner
              userProfile={userProfile}
              onStartLearning={() => setIsModulAjarOpen(true)}
              onOpenVirtualLab={() => setIsVirtualLabOpen(true)}
            />
            {/* 6 Kartu Bagian Belajar Utama */}
            <LearningCardsRow
              onSelectSubtopic={(subId) => handleOpenStudySheet(subId)}
              onSeeAll={() => handleOpenStudySheet('1.1')}
              totalQuestions={questions.length}
            />

            {/* BAHAN ANIMASI BELAJAR INTERAKTIF DI BERANDA */}
            <HomeElectrolysisSimulation
              onOpenFullLab={() => setIsVirtualLabOpen(true)}
            />

            {/* Baris Bawah: Modul Lanjutan & Statistik Kimia */}
            <div className="bottom-sections-row">
              <QuickAppsGrid
                onOpenStudySheet={(subId) => handleOpenStudySheet(subId)}
                onLockedClick={(title) =>
                  triggerToast(`${title} berstatus BELUM TERSEDIA — Selesaikan Bab 1 terlebih dahulu sesuai PRD.`)
                }
                onOpenVirtualLab={() => setIsVirtualLabOpen(true)}
              />
              <ChemistryStatsWidget />
            </div>
          </>
        )}
      </main>

      {/* 3. Lembar Belajar Laboratorium Interaktif (Dengan Bank Soal Dinamis & Catat Nilai) */}
      {isLabSheetOpen && (
        <LabSheetModal
          initialSubtopicId={selectedSubtopicId}
          onClose={() => setIsLabSheetOpen(false)}
          questions={questions}
          onScoreUpdate={handleStudentScoreUpdate}
          studentId={userProfile.email || userProfile.name}
        />
      )}

      {/* 3b. Modul Ajar 5E — dibuka dari tombol "Buka Lembar Modul" di Target Modul 1 */}
      {isModulAjarOpen && (
        <ModulAjarModal onClose={() => setIsModulAjarOpen(false)} />
      )}

      {/* 4. Lab Virtual Sel Elektrolisis (Media Bantu Praktikum & Pemahaman Reaksi Redoks) */}
      <VirtualLabModal
        isOpen={isVirtualLabOpen}
        onClose={() => setIsVirtualLabOpen(false)}
      />

      {/* 5. Modal Tanya Guru / Kontak Tim Pendiri (dari commit c858d67) */}
      <HelpModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        onOpenTeacherView={
          userProfile.role === 'teacher' ? () => setTeacherViewMode('dashboard') : undefined
        }
      />

      {/* 6. Notifikasi Toast */}
      {toastMessage && (
        <div className="dash-toast" role="alert">
          <Lock size={16} className="dash-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;

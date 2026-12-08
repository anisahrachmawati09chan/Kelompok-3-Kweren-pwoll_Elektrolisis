/**
 * Student Records Store & Excel Export Helper
 * Menyimpan data riwayat login dan nilai latihan siswa untuk dipantau oleh guru.
 */

export interface StudentRecord {
  id: string;
  uid?: string; // Firebase Auth UID untuk isolasi data unik per akun
  name: string;
  className: string;
  loginTime: string;
  score: number;
  maxScore: number;
  wrongCount?: number;
  wrongQuestions?: string[];
  status: 'Sedang Belajar' | 'Selesai Latihan';
  completedQuestionsCount: number;
  attempts?: { attemptId: string; timestamp: string; score: number; maxScore: number }[];
  instrumentVersion?: string;
}

export interface StudentProfile {
  role: 'student';
  name: string;
  className: string;
  email?: string;
  avatar?: string;
}

export interface TeacherProfile {
  role: 'teacher';
  name: string;
  title: string;
  email?: string;
  avatar?: string;
}

export type UserProfile = StudentProfile | TeacherProfile;

export const STORAGE_KEY_STUDENTS = 'chemverse_students_list_v2';

const INITIAL_STUDENT_RECORDS: StudentRecord[] = [
  {
    id: 'std-0',
    name: 'Anisah Rachmawati',
    className: 'Kelas 12 IPA 1',
    loginTime: '2026-11-24 10:00',
    score: 4,
    maxScore: 4,
    status: 'Selesai Latihan',
    completedQuestionsCount: 4,
    attempts: [],
    instrumentVersion: 'v1.0',
  },
  {
    id: 'std-1',
    name: 'Elsa Rasengraffe',
    className: 'Kelas 12 IPA 1',
    loginTime: '2026-11-10 08:15',
    score: 4,
    maxScore: 4,
    status: 'Selesai Latihan',
    completedQuestionsCount: 4,
  },
  {
    id: 'std-2',
    name: 'Ahmad Fauzi',
    className: 'Kelas 12 IPA 2',
    loginTime: '2026-11-10 09:30',
    score: 3,
    maxScore: 4,
    status: 'Selesai Latihan',
    completedQuestionsCount: 4,
  },
  {
    id: 'std-3',
    name: 'Siti Rahmawati',
    className: 'Kelas 12 IPA 1',
    loginTime: '2026-11-10 10:05',
    score: 2,
    maxScore: 4,
    status: 'Sedang Belajar',
    completedQuestionsCount: 2,
  },
  {
    id: 'std-4',
    name: 'Budi Santoso',
    className: 'Fase F - Kimia 1',
    loginTime: '2026-11-10 11:20',
    score: 4,
    maxScore: 4,
    status: 'Selesai Latihan',
    completedQuestionsCount: 4,
  },
];

export const studentRecordStore = {
  getAll(): StudentRecord[] {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = localStorage.getItem(STORAGE_KEY_STUDENTS);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      }
    } catch (err) {
      console.warn('Gagal memuat rekam siswa:', err);
    }
    return INITIAL_STUDENT_RECORDS;
  },

  saveAll(records: StudentRecord[]): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(STORAGE_KEY_STUDENTS, JSON.stringify(records));
      }
    } catch (err) {
      console.warn('Gagal menyimpan rekam siswa:', err);
    }
  },

  recordLogin(name: string, className: string, uid?: string): StudentRecord[] {
    const list = this.getAll();
    // Cari berdasarkan uid (unik) jika ada, fallback ke nama+kelas atau nama
    const existingIndex = uid
      ? list.findIndex((s) => s.uid === uid || s.name.toLowerCase() === name.toLowerCase())
      : list.findIndex(
          (s) =>
            (s.name.toLowerCase() === name.toLowerCase() && s.className === className) ||
            s.name.toLowerCase() === name.toLowerCase()
        );

    const now = new Date();
    const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(
      2,
      '0'
    )}`;

    if (existingIndex >= 0) {
      list[existingIndex].loginTime = timeStr;
      list[existingIndex].className = className || list[existingIndex].className;
      if (uid) list[existingIndex].uid = uid;
    } else {
      list.unshift({
        id: uid ? `std-${uid.slice(0, 8)}` : `std-${Date.now()}`,
        uid,
        name,
        className,
        loginTime: timeStr,
        score: 0,
        maxScore: 9,
        wrongCount: undefined,
        wrongQuestions: [],
        status: 'Sedang Belajar',
        completedQuestionsCount: 0,
        attempts: [],
        instrumentVersion: 'v1.0',
      });
    }

    this.saveAll(list);
    return list;
  },

  updateScore(
    id: string,
    score: number,
    maxScore: number = 9,
    wrongCount?: number,
    wrongQuestions?: string[],
    fallbackClassName: string = 'Kelas 12 IPA 1'
  ): StudentRecord[] {
    const list = this.getAll();
    // Cari berdasarkan id unik atau uid, fallback ke nama
    let existing = list.find((s) => s.id === id || s.uid === id || s.name.toLowerCase() === id.toLowerCase());
    const computedWrong = typeof wrongCount === 'number' ? wrongCount : Math.max(0, maxScore - score);
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);

    if (!existing) {
      existing = {
        id: `std-${Date.now()}`,
        name: id,
        className: fallbackClassName,
        loginTime: nowStr,
        score,
        maxScore,
        wrongCount: computedWrong,
        wrongQuestions: wrongQuestions ?? [],
        status: 'Selesai Latihan',
        completedQuestionsCount: maxScore,
        attempts: [],
        instrumentVersion: 'v1.0',
      };
      list.unshift(existing);
    }

    existing.score = score;
    existing.maxScore = maxScore;
    existing.wrongCount = computedWrong;
    existing.wrongQuestions = wrongQuestions ?? existing.wrongQuestions ?? [];
    existing.completedQuestionsCount = maxScore;
    existing.status = 'Selesai Latihan';

    // Tambahkan ke riwayat percobaan
    if (!existing.attempts) existing.attempts = [];
    existing.attempts.push({
      attemptId: `att-${Date.now()}`,
      timestamp: nowStr,
      score,
      maxScore,
    });

    this.saveAll(list);
    return list;
  },

  resetScore(name: string): StudentRecord[] {
    const list = this.getAll();
    const existing = list.find((s) => s.name.toLowerCase() === name.toLowerCase());

    if (existing) {
      existing.score = 0;
      existing.completedQuestionsCount = 0;
      existing.status = 'Sedang Belajar';

      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem(STORAGE_KEY_STUDENTS, JSON.stringify(list));
        }
      } catch (err) {
        console.warn('Gagal mereset nilai siswa:', err);
      }
    }

    return list;
  },

  getStudentRecord(nameOrUid: string): StudentRecord | undefined {
    const list = this.getAll();
    return list.find(
      (s) => s.id === nameOrUid || s.uid === nameOrUid || s.name.toLowerCase() === nameOrUid.toLowerCase()
    );
  },

  updateProfileInfo(
    oldName: string,
    newProfile: { name: string; className?: string }
  ): StudentRecord[] {
    const list = this.getAll();
    const student = list.find((s) => s.name.toLowerCase() === oldName.toLowerCase());
    if (student) {
      student.name = newProfile.name;
      if (newProfile.className) student.className = newProfile.className;
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem(STORAGE_KEY_STUDENTS, JSON.stringify(list));
        }
      } catch (err) {
        console.warn('Gagal update rekam siswa:', err);
      }
    }
    return list;
  },
};

/**
 * Fungsi untuk mengunduh rekapitulasi data dan nilai siswa ke berkas CSV yang ramah Microsoft Excel.
 * Menggunakan UTF-8 BOM (\uFEFF) dan pemisah titik koma/koma agar format karakter dan tabel rapi di Excel.
 */
export function exportStudentsToExcel(
  students: StudentRecord[],
  classFilterLabel?: string
): void {
  const headers = [
    'No',
    'Nama Siswa',
    'Kelas',
    'Waktu Login Terakhir',
    'Skor Cek Pemahaman (1.6)',
    'Skor Maksimal',
    'Jumlah Kesalahan',
    'Soal Salah',
    'Persentase Nilai',
    'Status Pengerjaan',
  ];

  const rows = students.map((s, idx) => {
    const percent = Math.round((s.score / (s.maxScore || 1)) * 100);
    const wrongCount =
      typeof s.wrongCount === 'number'
        ? s.wrongCount
        : s.status === 'Selesai Latihan'
        ? Math.max(0, s.maxScore - s.score)
        : 0;
    const wrongList = (s.wrongQuestions || []).join(', ');
    return [
      idx + 1,
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.className.replace(/"/g, '""')}"`,
      `"${s.loginTime}"`,
      s.score,
      s.maxScore,
      wrongCount,
      `"${wrongList.replace(/"/g, '""')}"`,
      `"${percent}%"`,
      `"${s.status}"`,
    ];
  });

  const csvContent =
    '\uFEFF' +
    [headers.join(';'), ...rows.map((row) => row.join(';'))].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  const dateStr = new Date().toISOString().slice(0, 10);
  const suffix =
    classFilterLabel && classFilterLabel !== 'Semua'
      ? `_${classFilterLabel.replace(/[^a-zA-Z0-9]+/g, '_')}`
      : '';
  link.setAttribute('href', url);
  link.setAttribute('download', `Rekap_Nilai_Siswa_ChemVerse${suffix}_${dateStr}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}


/**
 * Questions Data & Store for ChemVerse
 * Mendukung kuis dinamis untuk siswa dan fitur kelola soal (CRUD) untuk guru.
 */

export interface OptionItem {
  key: string;
  text: string;
  isCorrect: boolean;
}

export interface MultipleChoiceQuestion {
  id: string;
  type: 'multiple_choice';
  title: string;
  topic: string;
  questionText: string;
  options: OptionItem[];
  explanation: string;
}

export interface TrueFalseStatement {
  num: number;
  text: string;
  correct: 'benar' | 'salah';
  reason: string;
}

export interface TrueFalseQuestion {
  id: string;
  type: 'true_false_table';
  title: string;
  topic: string;
  questionText: string;
  statements: TrueFalseStatement[];
}

export type QuizQuestion = MultipleChoiceQuestion | TrueFalseQuestion;

export const DEFAULT_QUESTIONS: QuizQuestion[] = [
  /* ── SOAL HOTS TAMBAHAN (dari Soal_HOTS_Sel_Elektrolisis.pdf) ── */
  {
    id: 'hots1',
    type: 'multiple_choice',
    title: 'Soal HOTS 1',
    topic: 'Identifikasi Komponen Sel Elektrolisis',
    questionText:
      'Perhatikan pernyataan berikut mengenai komponen sel elektrolisis. Pasangan yang BENAR antara komponen dan fungsinya adalah ….',
    options: [
      { key: 'A', text: 'Katode → tempat oksidasi; Anode → tempat reduksi', isCorrect: false },
      { key: 'B', text: 'Sumber arus DC → menghasilkan energi kimia dari reaksi redoks spontan', isCorrect: false },
      { key: 'C', text: 'Katode → tempat reduksi (menerima elektron); Anode → tempat oksidasi (melepas elektron)', isCorrect: true },
      { key: 'D', text: 'Larutan elektrolit → menghantarkan elektron antara dua elektroda', isCorrect: false },
      { key: 'E', text: 'Anode → bermuatan negatif pada sel elektrolisis', isCorrect: false },
    ],
    explanation:
      'Aturan KRAO: Katode = Reduksi (tempat ion positif / kation menerima elektron), Anode = Oksidasi (tempat ion negatif / anion melepas elektron). Larutan elektrolit menghantarkan ion (bukan elektron). Sumber DC mengubah energi listrik menjadi energi kimia. Anode pada sel elektrolisis bermuatan positif (berbeda dengan sel Volta).',
  },
  {
    id: 'hots2',
    type: 'multiple_choice',
    title: 'Soal HOTS 2',
    topic: 'Perbedaan Sel Volta & Sel Elektrolisis',
    questionText:
      'Dua siswa berdebat tentang perbedaan sel Volta dan sel elektrolisis. Siswa A berkata: "Pada sel Volta, anode bermuatan negatif karena melepaskan elektron." Siswa B berkata: "Pada sel elektrolisis, anode juga bermuatan negatif karena sama-sama tempat oksidasi." Manakah pernyataan yang benar?',
    options: [
      { key: 'A', text: 'Hanya Siswa A yang benar', isCorrect: true },
      { key: 'B', text: 'Hanya Siswa B yang benar', isCorrect: false },
      { key: 'C', text: 'Keduanya benar', isCorrect: false },
      { key: 'D', text: 'Keduanya salah', isCorrect: false },
      { key: 'E', text: 'Tidak dapat ditentukan tanpa data lebih lanjut', isCorrect: false },
    ],
    explanation:
      'Siswa A benar: pada sel Volta, anode melepaskan elektron ke sirkuit luar sehingga bermuatan negatif. Siswa B salah: pada sel elektrolisis, anode dihubungkan ke kutub positif sumber DC sehingga bermuatan positif — meski keduanya tempat oksidasi, polaritas elektroda berbeda antara sel Volta dan sel elektrolisis.',
  },
  {
    id: 'hots3',
    type: 'multiple_choice',
    title: 'Soal HOTS 3',
    topic: 'Elektrolisis Larutan dengan Elektroda Aktif',
    questionText:
      'Larutan CuSO₄ dielektrolisis menggunakan elektroda tembaga (Cu) aktif. Pernyataan yang TEPAT mengenai proses yang terjadi adalah ….',
    options: [
      { key: 'A', text: 'Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻; massa anode berkurang', isCorrect: false },
      { key: 'B', text: 'Anode: Cu → Cu²⁺ + 2e⁻; massa anode berkurang; massa katode bertambah', isCorrect: true },
      { key: 'C', text: 'Katode: Cu²⁺ + 2e⁻ → Cu; anode: 2H₂O → O₂ + 4H⁺ + 4e⁻', isCorrect: false },
      { key: 'D', text: 'Konsentrasi CuSO₄ meningkat seiring berjalannya elektrolisis', isCorrect: false },
      { key: 'E', text: 'Massa anode dan katode sama-sama bertambah', isCorrect: false },
    ],
    explanation:
      'Elektroda aktif Cu tidak inert — akan teroksidasi di anode (Cu → Cu²⁺ + 2e⁻), sehingga massa anode berkurang. Di katode, Cu²⁺ tereduksi menjadi Cu, sehingga massa katode bertambah. Konsentrasi larutan CuSO₄ relatif tetap karena Cu yang lepas dari anode menggantikan Cu²⁺ yang diendapkan di katode (prinsip pemurnian tembaga).',
  },
  {
    id: 'hots4',
    type: 'multiple_choice',
    title: 'Soal HOTS 4',
    topic: 'Hukum Faraday — Elektrolisis Seri',
    questionText:
      'Dua sel elektrolisis, sel P (berisi larutan AgNO₃) dan sel Q (berisi larutan CuSO₄), dihubungkan secara seri sehingga dialiri arus yang sama. Jika dihasilkan 10,8 gram perak (Ar Ag = 108 g/mol, n = 1) di sel P, massa tembaga (Ar Cu = 63,5 g/mol, n = 2) yang dihasilkan di sel Q adalah ….',
    options: [
      { key: 'A', text: '31,75 gram', isCorrect: false },
      { key: 'B', text: '6,35 gram', isCorrect: false },
      { key: 'C', text: '3,175 gram', isCorrect: true },
      { key: 'D', text: '12,70 gram', isCorrect: false },
      { key: 'E', text: '63,50 gram', isCorrect: false },
    ],
    explanation:
      'Sel seri → arus dan muatan listrik sama. n(Ag) = 10,8 / 108 = 0,1 mol. Mol elektron (Q) = 1 × 0,1 = 0,1 mol e⁻ (karena n Ag = 1). Di sel Q: n(Cu) = 0,1 / 2 = 0,05 mol (karena n Cu = 2). Massa Cu = 0,05 × 63,5 = 3,175 gram.',
  },
  {
    id: 'hots5',
    type: 'multiple_choice',
    title: 'Soal HOTS 5',
    topic: 'Aplikasi Elektrolisis — Elektroplating',
    questionText:
      'Sebuah sendok makan besi akan dilapisi nikel melalui proses elektroplating. Susunan yang benar untuk proses ini adalah ….',
    options: [
      { key: 'A', text: 'Sendok besi sebagai anode; logam Ni sebagai katode; larutan NiSO₄ sebagai elektrolit', isCorrect: false },
      { key: 'B', text: 'Logam Ni sebagai anode; sendok besi sebagai katode; larutan NiSO₄ sebagai elektrolit', isCorrect: true },
      { key: 'C', text: 'Sendok besi sebagai anode; logam Ni sebagai katode; larutan FeSO₄ sebagai elektrolit', isCorrect: false },
      { key: 'D', text: 'Logam Ni sebagai anode; sendok besi sebagai katode; larutan FeSO₄ sebagai elektrolit', isCorrect: false },
      { key: 'E', text: 'Keduanya sebagai anode; larutan NiSO₄ sebagai elektrolit', isCorrect: false },
    ],
    explanation:
      'Elektroplating: objek yang dilapisi (sendok besi) ditempatkan sebagai KATODE sehingga ion Ni²⁺ tereduksi dan mengendap di permukaan sendok. Logam pelapis (Ni) ditempatkan sebagai ANODE sehingga teroksidasi dan memasok ion Ni²⁺ ke larutan. Larutan elektrolit mengandung garam logam pelapis (NiSO₄).',
  },
  {
    id: 'hots6',
    type: 'multiple_choice',
    title: 'Soal HOTS 6',
    topic: 'Elektrolisis Lelehan NaCl — Produk & Reaksi',
    questionText:
      'Lelehan NaCl (NaCl murni dicairkan pada suhu tinggi, bukan larutan) dielektrolisis. Produk yang terbentuk di katode dan anode secara berurutan adalah ….',
    options: [
      { key: 'A', text: 'Katode: H₂; Anode: Cl₂', isCorrect: false },
      { key: 'B', text: 'Katode: Na; Anode: O₂', isCorrect: false },
      { key: 'C', text: 'Katode: Na; Anode: Cl₂', isCorrect: true },
      { key: 'D', text: 'Katode: Cl₂; Anode: Na', isCorrect: false },
      { key: 'E', text: 'Katode: H₂; Anode: O₂', isCorrect: false },
    ],
    explanation:
      'Lelehan NaCl tidak mengandung air — tidak ada kompetisi dengan H₂O. Katode: Na⁺ + e⁻ → Na(l) [logam natrium cair]. Anode: 2Cl⁻ → Cl₂(g) + 2e⁻ [gas klorin]. Ini berbeda dari elektrolisis larutan NaCl, di mana air bersaing di katode menghasilkan H₂, bukan Na.',
  },
  {
    id: 'hots7',
    type: 'multiple_choice',
    title: 'Soal HOTS 7',
    topic: 'Analisis Reaksi Elektroda — Larutan H₂SO₄',
    questionText:
      'Larutan H₂SO₄ encer dielektrolisis menggunakan elektroda platina (Pt). Reaksi yang terjadi pada masing-masing elektroda dan perubahan pH larutan yang diperkirakan adalah ….',
    options: [
      { key: 'A', text: 'Katode: 2H⁺ + 2e⁻ → H₂; Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻; pH larutan menurun', isCorrect: true },
      { key: 'B', text: 'Katode: 2H₂O + 2e⁻ → H₂ + 2OH⁻; Anode: SO₄²⁻ → SO₃ + O²⁻; pH meningkat', isCorrect: false },
      { key: 'C', text: 'Katode: 2H⁺ + 2e⁻ → H₂; Anode: SO₄²⁻ → SO₃ + O²⁻; pH tetap', isCorrect: false },
      { key: 'D', text: 'Katode: 2H₂O + 2e⁻ → H₂ + 2OH⁻; Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻; pH tetap', isCorrect: false },
      { key: 'E', text: 'Katode: 2H⁺ + 2e⁻ → H₂; Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻; pH meningkat', isCorrect: false },
    ],
    explanation:
      'Larutan H₂SO₄: H⁺ tersedia banyak → di katode H⁺ tereduksi (2H⁺ + 2e⁻ → H₂). Anode: Pt inert, SO₄²⁻ adalah sisa asam oksi stabil → air yang teroksidasi (2H₂O → O₂ + 4H⁺ + 4e⁻), menghasilkan H⁺ tambahan. Net: H⁺ dikonsumsi di katode tapi diproduksi di anode → konsentrasi H⁺ neto meningkat (pH larutan menurun / semakin asam).',
  },
  {
    id: 'hots8',
    type: 'multiple_choice',
    title: 'Soal HOTS 8',
    topic: 'Hukum Faraday — Menghitung Waktu',
    questionText:
      'Elektrolisis larutan NiSO₄ menggunakan arus 2 A menghasilkan endapan nikel (Ar Ni = 58,7 g/mol, n = 2) sebanyak 2,935 gram. Waktu yang diperlukan untuk proses ini (Tetapan Faraday = 96.500 C/mol) adalah ….',
    options: [
      { key: 'A', text: '4.825 sekon', isCorrect: true },
      { key: 'B', text: '9.650 sekon', isCorrect: false },
      { key: 'C', text: '2.412,5 sekon', isCorrect: false },
      { key: 'D', text: '19.300 sekon', isCorrect: false },
      { key: 'E', text: '48.250 sekon', isCorrect: false },
    ],
    explanation:
      'n(Ni) = 2,935 / 58,7 = 0,05 mol. Mol elektron = 2 × 0,05 = 0,1 mol (karena Ni²⁺ + 2e⁻ → Ni). Q = 0,1 × 96.500 = 9.650 C. Waktu t = Q / I = 9.650 / 2 = 4.825 sekon.',
  },

  {
    id: 'q1',
    type: 'multiple_choice',
    title: 'Soal 1',
    topic: 'Elektrolisis Larutan KNO₃ (Elektroda Inert Pt)',
    questionText:
      'Larutan KNO₃ dielektrolisis menggunakan elektroda platina (Pt). Diketahui bahwa platina merupakan elektroda inert. Reaksi yang terjadi pada katode dan anode secara berurutan adalah ....',
    options: [
      { key: 'A', text: 'Katode: K⁺ + e⁻ → K; Anode: 2NO₃⁻ → N₂ + 3O₂', isCorrect: false },
      { key: 'B', text: 'Katode: 2H₂O + 2e⁻ → H₂ + 2OH⁻; Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻', isCorrect: true },
      { key: 'C', text: 'Katode: 2H₂O → O₂ + 4H⁺ + 4e⁻; Anode: 2H₂O + 2e⁻ → H₂ + 2OH⁻', isCorrect: false },
      { key: 'D', text: 'Katode: K⁺ + e⁻ → K; Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻', isCorrect: false },
      { key: 'E', text: 'Katode: 2H⁺ + 2e⁻ → H₂; Anode: 2NO₃⁻ → 2NO₂ + O₂ + 2e⁻', isCorrect: false },
    ],
    explanation:
      'Katode: Kation K⁺ (Golongan IA, E° = -2,92 V) kalah bersaing dengan air (E° = -0,83 V), sehingga air yang tereduksi (2H₂O + 2e⁻ → H₂ + 2OH⁻). Anode: Pt bersifat inert dan NO₃⁻ adalah sisa asam oksi (biloks N maksimum +5), sehingga air yang teroksidasi (2H₂O → O₂ + 4H⁺ + 4e⁻).',
  },
  {
    id: 'q2',
    type: 'multiple_choice',
    title: 'Soal 2',
    topic: 'Elektrolisis Larutan NaCl & Muatan Faraday',
    questionText:
      'Larutan NaCl dielektrolisis menggunakan elektroda grafit. Dari proses elektrolisis tersebut diperoleh gas klorin (Cl₂) sebanyak 11,2 liter pada kondisi STP. Diketahui volume molar gas pada STP adalah 22,4 L/mol dan tetapan Faraday sebesar 96.500 C/mol elektron. Berdasarkan informasi tersebut, pernyataan yang tepat mengenai reaksi elektrolisis dan muatan listrik yang digunakan adalah ....',
    options: [
      { key: 'A', text: 'Anode: 2Cl⁻ → Cl₂ + 2e⁻; Katode: 2H₂O + 2e⁻ → H₂ + 2OH⁻; Muatan listrik 48.250 C.', isCorrect: false },
      { key: 'B', text: 'Anode: 2Cl⁻ → Cl₂ + 2e⁻; Katode: 2H₂O + 2e⁻ → H₂ + 2OH⁻; Muatan listrik 96.500 C.', isCorrect: true },
      { key: 'C', text: 'Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻; Katode: Na⁺ + e⁻ → Na; Muatan listrik 96.500 C.', isCorrect: false },
      { key: 'D', text: 'Anode: 2Cl⁻ → Cl₂ + 2e⁻; Katode: Na⁺ + e⁻ → Na; Muatan listrik 48.250 C.', isCorrect: false },
      { key: 'E', text: 'Anode: 2Cl⁻ → Cl₂ + 2e⁻; Katode: 2H⁺ + 2e⁻ → H₂; Muatan listrik 193.000 C.', isCorrect: false },
    ],
    explanation:
      'Katode: Na⁺ tidak tereduksi dalam larutan, melainkan air (2H₂O + 2e⁻ → H₂ + 2OH⁻). Anode: Ion halida Cl⁻ teroksidasi (2Cl⁻ → Cl₂ + 2e⁻). Mol Cl₂ = 11,2 / 22,4 = 0,5 mol. Mol e⁻ = 2 × 0,5 = 1,0 mol elektron. Q = 1,0 × 96.500 = 96.500 C.',
  },
  {
    id: 'q3',
    type: 'multiple_choice',
    title: 'Soal 3',
    topic: 'Elektrolisis Larutan CuSO₄ dan Lelehan AgI',
    questionText:
      'Elektrolisis larutan CuSO₄ menggunakan elektroda Fe selama 20 menit menghasilkan endapan tembaga sebanyak 3,175 gram. Arus listrik yang sama kemudian digunakan untuk melakukan elektrolisis lelehan AgI selama 30 menit. Diketahui Ar Cu = 63,5 g/mol, Ar Ag = 108 g/mol, dan tetapan Faraday = 96.500 C/mol elektron. Jika elektrolisis AgI menghasilkan endapan perak, massa perak yang dihasilkan dan reaksi pada masing-masing elektrode secara berurutan adalah ....',
    options: [
      { key: 'A', text: '10,8 gram; Katode: Ag⁺ + e⁻ → Ag; Anode: 2I⁻ → I₂ + 2e⁻.', isCorrect: false },
      { key: 'B', text: '16,2 gram; Katode: Ag⁺ + e⁻ → Ag; Anode: 2I⁻ → I₂ + 2e⁻.', isCorrect: true },
      { key: 'C', text: '21,6 gram; Katode: Ag⁺ + e⁻ → Ag; Anode: 2I⁻ → I₂ + 2e⁻.', isCorrect: false },
      { key: 'D', text: '16,2 gram; Katode: Ag⁺ + e⁻ → Ag; Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻.', isCorrect: false },
      { key: 'E', text: '32,4 gram; Katode: Ag⁺ + e⁻ → Ag; Anode: 2I⁻ → I₂ + 2e⁻.', isCorrect: false },
    ],
    explanation:
      'CuSO₄: n(Cu) = 3,175 / 63,5 = 0,05 mol -> n(e⁻)₁ = 2 × 0,05 = 0,10 mol (20 menit). Lelehan AgI (30 menit, arus sama): n(e⁻)₂ = 1,5 × 0,10 = 0,15 mol. Katode: Ag⁺ + e⁻ → Ag -> n(Ag) = 0,15 mol. Anode: 2I⁻ → I₂ + 2e⁻ (lelehan, tanpa air). Massa Ag = 0,15 × 108 = 16,2 gram.',
  },
  {
    id: 'q4',
    type: 'true_false_table',
    title: 'Soal 4',
    topic: 'Pemurnian Logam Tembaga (Tabel Benar–Salah)',
    questionText:
      'Pemurnian logam tembaga dilakukan melalui proses elektrolisis menggunakan arus listrik sebesar 10 A dan menghasilkan 15,875 gram tembaga murni. Diketahui Ar Cu = 63,5 g/mol dan tetapan Faraday = 96.500 C/mol elektron. Tentukan apakah setiap pernyataan berikut benar atau salah!',
    statements: [
      {
        num: 1,
        text: 'Larutan elektrolit yang digunakan mengandung ion tembaga, misalnya CuSO₄.',
        correct: 'benar',
        reason: 'Benar: Larutan CuSO₄ berfungsi sebagai penyedia ion Cu²⁺ dalam medium elektrolit.',
      },
      {
        num: 2,
        text: 'Pada anode digunakan elektroda inert seperti platina atau grafit.',
        correct: 'salah',
        reason: 'Salah: Pada pemurnian tembaga, anode adalah tembaga kotor yang harus larut, bukan elektroda inert.',
      },
      {
        num: 3,
        text: 'Reaksi yang terjadi pada katode merupakan reaksi oksidasi.',
        correct: 'salah',
        reason: 'Salah: Katode selalu merupakan tempat terjadinya reaksi reduksi (aturan KRAO).',
      },
      {
        num: 4,
        text: 'Reaksi yang terjadi pada katode adalah Cu²⁺(aq) + 2e⁻ → Cu(s).',
        correct: 'benar',
        reason: 'Benar: Kation Cu²⁺ menerima 2 elektron di katode dan mengendap sebagai tembaga murni.',
      },
      {
        num: 5,
        text: 'Muatan listrik yang digunakan untuk menghasilkan 15,875 gram tembaga adalah sebesar 0,5 F.',
        correct: 'benar',
        reason: 'Benar: n(Cu) = 15,875/63,5 = 0,25 mol. n(e⁻) = 2 × 0,25 = 0,5 mol elektron = 0,5 Faraday.',
      },
      {
        num: 6,
        text: 'Waktu yang diperlukan untuk proses elektrolisis tersebut adalah 4.825 sekon.',
        correct: 'benar',
        reason: 'Benar: Q = 0,5 F × 96.500 C/F = 48.250 C. Waktu t = 48.250 / 10 = 4.825 sekon.',
      },
    ],
  },
];

const STORAGE_KEY_QUESTIONS = 'chemverse_questions_bank_v2';

export const questionStore = {
  getQuestions(): QuizQuestion[] {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = localStorage.getItem(STORAGE_KEY_QUESTIONS);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      }
    } catch (err) {
      console.warn('Gagal memuat bank soal:', err);
    }
    return DEFAULT_QUESTIONS;
  },

  saveQuestions(questions: QuizQuestion[]): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(questions));
      }
    } catch (err) {
      console.warn('Gagal menyimpan bank soal:', err);
    }
  },

  resetToDefault(): QuizQuestion[] {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(STORAGE_KEY_QUESTIONS);
      }
    } catch (err) {
      console.warn('Gagal mereset bank soal:', err);
    }
    return DEFAULT_QUESTIONS;
  },
};


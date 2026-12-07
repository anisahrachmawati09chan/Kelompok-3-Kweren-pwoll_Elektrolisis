/**
 * Questions Data & Store for ChemVerse
 * Mendukung kuis dinamis untuk siswa dan fitur kelola soal (CRUD) untuk guru.
 * Tipe soal: multiple_choice, true_false_table, multiple_select, matching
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

/** Pilihan Ganda Kompleks — pilih 2 atau 3 jawaban benar */
export interface MultipleSelectQuestion {
  id: string;
  type: 'multiple_select';
  title: string;
  topic: string;
  questionText: string;
  requiredCount: number; // berapa jawaban benar yang harus dipilih
  options: OptionItem[];
  explanation: string;
}

/** Menjodohkan — pasangkan item kolom A dengan kolom B */
export interface MatchingPair {
  num: number;
  leftText: string;
  correctKey: string; // huruf kunci dari kolom B
}

export interface MatchingOption {
  key: string;
  text: string;
}

export interface MatchingQuestion {
  id: string;
  type: 'matching';
  title: string;
  topic: string;
  questionText: string;
  pairs: MatchingPair[];
  rightOptions: MatchingOption[];
  explanation: string;
}

export type QuizQuestion =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | MultipleSelectQuestion
  | MatchingQuestion;

export const DEFAULT_QUESTIONS: QuizQuestion[] = [
  /* ═══════════════════════════════════════════════════════════
     BANK SOAL CEK PEMAHAMAN 1.6 (30 SOAL TERACAK)
     Gabungan soal konsep, HOTS, reaksi elektrolisis, & hukum Faraday
     ═══════════════════════════════════════════════════════════ */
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
    id: 'q23',
    type: 'multiple_choice',
    title: 'Soal 2',
    topic: 'Hukum Faraday — Muatan Listrik Reduksi Ion Kalsium',
    questionText:
      'Jumlah muatan listrik yang diperlukan untuk mereduksi 60 gram ion kalsium menjadi logam kalsium adalah .... (Ar Ca = 40)',
    options: [
      { key: 'A', text: '1,0 F', isCorrect: false },
      { key: 'B', text: '1,5 F', isCorrect: false },
      { key: 'C', text: '2,0 F', isCorrect: false },
      { key: 'D', text: '3,0 F', isCorrect: true },
      { key: 'E', text: '4,0 F', isCorrect: false },
    ],
    explanation:
      'Ion kalsium adalah Ca²⁺ (Golongan IIA, n = 2), dengan reaksi reduksi: Ca²⁺ + 2e⁻ → Ca. Mol Ca = 60 / 40 = 1,5 mol. Mol elektron = 2 × 1,5 = 3,0 mol elektron = 3,0 F.',
  },
  {
    id: 'q16',
    type: 'multiple_choice',
    title: 'Soal 3',
    topic: 'Reaksi Anode Elektrolisis Larutan CrCl₃ (Elektrode Karbon)',
    questionText:
      'Reaksi yang terjadi pada anode jika larutan CrCl₃ dielektrolisis dengan menggunakan electrode karbon adalah…',
    options: [
      { key: 'A', text: 'Cr³⁺(aq) + 3e⁻ → Cr(s)', isCorrect: false },
      { key: 'B', text: '2Cl⁻(aq) → Cl₂(g) + 2e⁻', isCorrect: true },
      { key: 'C', text: 'Cr(s) → Cr³⁺(aq) + 3e⁻', isCorrect: false },
      { key: 'D', text: '2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)', isCorrect: false },
      { key: 'E', text: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻', isCorrect: false },
    ],
    explanation:
      'Karbon (C) termasuk elektrode inert sehingga tidak ikut bereaksi di anode. Pada larutan CrCl₃, anionnya adalah ion halida Cl⁻ yang mengalami oksidasi di anode: 2Cl⁻(aq) → Cl₂(g) + 2e⁻.',
  },
  {
    id: 'pdf5',
    type: 'multiple_select',
    title: 'Soal 4',
    topic: 'Analisis Data Dua Sel Elektrolisis CuSO₄ (C4) — Pilih 2 Jawaban',
    questionText:
      'Hasil pengamatan dua sel elektrolisis larutan CuSO₄:\n\n• Sel A: Anoda karbon, Katoda karbon → massa anoda relatif tetap, warna larutan memudar.\n• Sel B: Anoda tembaga, Katoda karbon → massa anoda berkurang, warna larutan relatif tetap.\n\nBerdasarkan data tersebut, pilihlah DUA (2) pernyataan yang benar.',
    requiredCount: 2,
    options: [
      { key: 'A', text: 'Anoda tembaga pada sel B mengalami oksidasi.', isCorrect: true },
      { key: 'B', text: 'Berkurangnya intensitas warna pada sel A menunjukkan berkurangnya konsentrasi ion Cu²⁺.', isCorrect: true },
      { key: 'C', text: 'Elektroda karbon pada sel A menghasilkan ion Cu²⁺.', isCorrect: false },
      { key: 'D', text: 'Katoda pada sel B mengalami oksidasi.', isCorrect: false },
      { key: 'E', text: 'Jenis elektroda tidak memengaruhi hasil elektrolisis.', isCorrect: false },
    ],
    explanation:
      'A: Benar — anoda Cu aktif teroksidasi (Cu → Cu²⁺ + 2e⁻), sehingga massa anoda berkurang. B: Benar — warna biru CuSO₄ memudar karena Cu²⁺ diendapkan di katoda tanpa digantikan (anoda inert). C: Salah — karbon inert tidak melepas Cu²⁺. D: Salah — katoda selalu tempat reduksi. E: Salah — jenis elektroda sangat memengaruhi. Kunci: A dan B.',
  },
  {
    id: 'q28',
    type: 'multiple_choice',
    title: 'Soal 5',
    topic: 'Hukum Faraday I — Massa Endapan Nikel',
    questionText:
      'Larutan nikel(II) sulfat dielektrolisis dengan arus listrik sebesar 1,93 A selama 1.000 s, massa endapan nikel yang terbentuk di katode adalah .... (Ar Ni = 58)',
    options: [
      { key: 'A', text: '0,58 gram', isCorrect: true },
      { key: 'B', text: '1,16 gram', isCorrect: false },
      { key: 'C', text: '5,8 gram', isCorrect: false },
      { key: 'D', text: '116 gram', isCorrect: false },
      { key: 'E', text: '55.970 gram', isCorrect: false },
    ],
    explanation:
      'Pada larutan nikel(II) sulfat (NiSO₄), ion Ni²⁺ tereduksi dengan valensi n = 2 (e = Ar/n = 58/2 = 29). Dengan Hukum Faraday I: w = (e × i × t) / 96.500 = (29 × 1,93 × 1.000) / 96.500 = 29 × 0,02 = 0,58 gram.',
  },
  {
    id: 'pdf1',
    type: 'multiple_choice',
    title: 'Soal 6',
    topic: 'Analisis Pengamatan Elektrolisis CuSO₄ — Elektroda Karbon (C4)',
    questionText:
      'Seorang siswa mengamati simulasi elektrolisis larutan CuSO₄ menggunakan elektroda karbon. Hasil pengamatannya:\n\n• Elektroda X: Terbentuk endapan kemerahan, tidak terlihat gelembung gas.\n• Elektroda Y: Tidak berubah secara nyata, terlihat gelembung gas.\n\nBerdasarkan hasil pengamatan tersebut, kesimpulan yang tepat adalah ….',
    options: [
      { key: 'A', text: 'Elektroda X merupakan anoda karena terjadi oksidasi Cu.', isCorrect: false },
      { key: 'B', text: 'Elektroda Y merupakan katoda karena menghasilkan gas.', isCorrect: false },
      { key: 'C', text: 'Elektroda X merupakan katoda karena terjadi reduksi ion Cu²⁺.', isCorrect: true },
      { key: 'D', text: 'Elektroda Y merupakan anoda karena terjadi reduksi air.', isCorrect: false },
      { key: 'E', text: 'Kedua elektroda mengalami reaksi reduksi.', isCorrect: false },
    ],
    explanation:
      'Endapan kemerahan = tembaga (Cu) mengendap → berarti terjadi REDUKSI Cu²⁺ + 2e⁻ → Cu di elektroda X → X adalah KATODA. Gelembung gas di Y = gas O₂ dari oksidasi air (2H₂O → O₂ + 4H⁺ + 4e⁻) → Y adalah ANODA. Jawaban: C. (Level kognitif C4 — menganalisis)',
  },
  {
    id: 'q19',
    type: 'multiple_choice',
    title: 'Soal 7',
    topic: 'Reaksi Katode Elektrolisis Lelehan AlCl₃ (Elektrode Au)',
    questionText:
      'Pada elektrolisis lelehan AlCl₃ dengan electrode Au, reaksi yang terjadi di katode adalah…',
    options: [
      { key: 'A', text: 'Al³⁺(aq) + 3e⁻ → Al(s)', isCorrect: true },
      { key: 'B', text: '2Cl⁻(aq) → Cl₂(aq) + 2e⁻', isCorrect: false },
      { key: 'C', text: 'AlCl₃(aq) → Al³⁺(aq) + Cl⁻(aq)', isCorrect: false },
      { key: 'D', text: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻', isCorrect: false },
      { key: 'E', text: '2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)', isCorrect: false },
    ],
    explanation:
      'Pada elektrolisis lelehan (leburan) AlCl₃ tidak terdapat molekul air (H₂O), sehingga kation Al³⁺ langsung mengalami reduksi di katode menjadi logam Al: Al³⁺ + 3e⁻ → Al(s).',
  },
  {
    id: 'pdf8',
    type: 'matching',
    title: 'Soal 8',
    topic: 'Analisis Fenomena pada Sel Elektrolisis (C4) — Menjodohkan',
    questionText:
      'Pasangkan setiap fenomena pada Kolom A dengan analisis yang tepat pada Kolom B.',
    pairs: [
      { num: 1, leftText: 'Massa anoda tembaga berkurang.', correctKey: 'B' },
      { num: 2, leftText: 'Terbentuk endapan tembaga pada katoda.', correctKey: 'D' },
      { num: 3, leftText: 'Warna biru larutan CuSO₄ memudar.', correctKey: 'A' },
      { num: 4, leftText: 'Reaksi berhenti ketika sumber listrik diputus.', correctKey: 'C' },
    ],
    rightOptions: [
      { key: 'A', text: 'Konsentrasi ion Cu²⁺ berkurang.' },
      { key: 'B', text: 'Terjadi oksidasi logam.' },
      { key: 'C', text: 'Tidak terdapat aliran arus listrik yang diperlukan.' },
      { key: 'D', text: 'Terjadi reduksi ion logam.' },
    ],
    explanation:
      '1–B: Massa anoda berkurang karena Cu teroksidasi (Cu → Cu²⁺ + 2e⁻). 2–D: Endapan tembaga = reduksi ion Cu²⁺ + 2e⁻ → Cu. 3–A: Warna biru memudar = konsentrasi Cu²⁺ berkurang. 4–C: Tanpa sumber arus DC, tidak ada driving force untuk reaksi tidak spontan.',
  },
  {
    id: 'q30',
    type: 'multiple_choice',
    title: 'Soal 9',
    topic: 'Stoikiometri Elektron pada Reduksi Ion Permanganat',
    questionText:
      'Reduksi ion MnO₄⁻ menjadi ion Mn²⁺ membutuhkan elektron sebanyak ....',
    options: [
      { key: 'A', text: '2 mol', isCorrect: false },
      { key: 'B', text: '3 mol', isCorrect: false },
      { key: 'C', text: '4 mol', isCorrect: false },
      { key: 'D', text: '5 mol', isCorrect: true },
      { key: 'E', text: '6 mol', isCorrect: false },
    ],
    explanation:
      'Bilangan oksidasi Mn dalam MnO₄⁻ adalah +7, sedangkan dalam Mn²⁺ adalah +2. Penurunan biloks sebesar 5 (MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O), sehingga setiap 1 mol MnO₄⁻ membutuhkan 5 mol elektron.',
  },
  {
    id: 'q2',
    type: 'multiple_choice',
    title: 'Soal 10',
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
    id: 'q21',
    type: 'multiple_choice',
    title: 'Soal 11',
    topic: 'Zat yang Dihasilkan di Katode pada Larutan MgCl₂',
    questionText:
      'Zat yang dihasilkan di katode pada elektrolisis larutan MgCl₂ adalah…',
    options: [
      { key: 'A', text: 'Gas klor', isCorrect: false },
      { key: 'B', text: 'Gas hydrogen', isCorrect: true },
      { key: 'C', text: 'Gas oksigen', isCorrect: false },
      { key: 'D', text: 'Endapan MgCl₂', isCorrect: false },
      { key: 'E', text: 'Endapan Mg', isCorrect: false },
    ],
    explanation:
      'Dalam larutan MgCl₂, ion Mg²⁺ (Golongan IIA) memiliki potensial reduksi lebih negatif dibandingkan air, sehingga air yang tereduksi di katode: 2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq), menghasilkan gas hidrogen (H₂).',
  },
  {
    id: 'q34',
    type: 'multiple_choice',
    title: 'Soal 12',
    topic: 'Hukum Faraday — Menentukan Massa Atom Relatif (Ar) Logam',
    questionText:
      'Arus listrik 9.650 A dialirkan melalui suatu larutan garam sulfat dari logam bervalensi dua. Selama 10 s, terbentuk 28 gram logam tersebut. Massa atom relatif logam tersebut adalah .... (1 F = 96.500)',
    options: [
      { key: 'A', text: '11', isCorrect: false },
      { key: 'B', text: '13', isCorrect: false },
      { key: 'C', text: '27', isCorrect: false },
      { key: 'D', text: '28', isCorrect: false },
      { key: 'E', text: '56', isCorrect: true },
    ],
    explanation:
      'Mol elektron = (I × t) / 96.500 = (9.650 × 10) / 96.500 = 1 mol elektron. Karena logam bervalensi dua (M²⁺ + 2e⁻ → M), mol logam = 1/2 × 1 mol = 0,5 mol. Maka Ar logam = massa / mol = 28 / 0,5 = 56.',
  },
  {
    id: 'pdf3',
    type: 'multiple_choice',
    title: 'Soal 13',
    topic: 'Evaluasi Pernyataan tentang Aliran Elektron (C5)',
    questionText:
      'Seorang siswa menyatakan bahwa elektron bergerak melalui larutan elektrolit dari anoda menuju katoda. Ia menggunakan munculnya produk reaksi pada kedua elektroda sebagai bukti. Evaluasi yang tepat terhadap pernyataan tersebut adalah ….',
    options: [
      { key: 'A', text: 'Benar, karena elektron merupakan pembawa muatan utama dalam larutan.', isCorrect: false },
      { key: 'B', text: 'Benar, karena anion membawa elektron menuju katoda.', isCorrect: false },
      { key: 'C', text: 'Salah, karena elektron hanya bergerak melalui larutan elektrolit.', isCorrect: false },
      { key: 'D', text: 'Salah, karena elektron bergerak melalui rangkaian luar, sedangkan ion membawa muatan dalam elektrolit.', isCorrect: true },
      { key: 'E', text: 'Salah, karena elektrolisis tidak melibatkan perpindahan muatan.', isCorrect: false },
    ],
    explanation:
      'Elektron TIDAK bergerak melalui larutan. Dalam larutan elektrolit, muatan dibawa oleh ION (kation bergerak ke katoda, anion bergerak ke anoda). Elektron hanya bergerak melalui rangkaian luar (kawat/kabel) dari sumber DC ke katoda dan dari anoda kembali ke sumber DC. Jawaban: D. (Level kognitif C5 — mengevaluasi)',
  },
  {
    id: 'q4',
    type: 'true_false_table',
    title: 'Soal 14',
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
  {
    id: 'q24',
    type: 'multiple_choice',
    title: 'Soal 15',
    topic: 'Hukum Faraday — Menghitung Muatan Listrik (Faraday)',
    questionText:
      'Sebanyak 2 liter larutan NaNO₃ dielektrolisis selama 2 jam. Jika arus listrik yang digunakan sebanyak 2 A, muatan listrik yang dibutuhkan sebesar ....',
    options: [
      { key: 'A', text: '0,14 F', isCorrect: false },
      { key: 'B', text: '0,15 F', isCorrect: true },
      { key: 'C', text: '1,5 F', isCorrect: false },
      { key: 'D', text: '14,4 F', isCorrect: false },
      { key: 'E', text: '14.400 F', isCorrect: false },
    ],
    explanation:
      'Waktu t = 2 jam = 2 × 3.600 = 7.200 s. Muatan listrik Q = I × t = 2 A × 7.200 s = 14.400 C. Dalam satuan Faraday: n(e⁻) = 14.400 / 96.500 ≈ 0,149 F ≈ 0,15 F.',
  },
  {
    id: 'q15',
    type: 'multiple_choice',
    title: 'Soal 16',
    topic: 'Elektrolisis Leburan BaCl₂ (Elektrode Grafit)',
    questionText:
      'Pada elektrolisis leburan BaCl₂ dengan electrode grafit, di katode akan dihasilkan…',
    options: [
      { key: 'A', text: 'Gas klor', isCorrect: false },
      { key: 'B', text: 'Gas hydrogen', isCorrect: false },
      { key: 'C', text: 'Larutan Ba(OH)₂', isCorrect: false },
      { key: 'D', text: 'Logam Ba', isCorrect: true },
      { key: 'E', text: 'Gas oksigen', isCorrect: false },
    ],
    explanation:
      'Leburan BaCl₂ tidak mengandung air (H₂O), sehingga hanya terdapat ion Ba²⁺ dan Cl⁻. Di katode terjadi reduksi langsung terhadap kation Ba²⁺: Ba²⁺(l) + 2e⁻ → Ba(s), sehingga dihasilkan logam Ba.',
  },
  {
    id: 'pdf6',
    type: 'multiple_select',
    title: 'Soal 17',
    topic: 'Pola Data Hukum Faraday — Hubungan Arus, Waktu, dan Massa (C4) — Pilih 3 Jawaban',
    questionText:
      'Empat percobaan elektrolisis CuSO₄ menghasilkan data berikut:\n\n• Percobaan I: 1 A, 10 menit → 0,20 g endapan Cu\n• Percobaan II: 2 A, 10 menit → 0,40 g endapan Cu\n• Percobaan III: 1 A, 20 menit → 0,40 g endapan Cu\n• Percobaan IV: 2 A, 20 menit → 0,80 g endapan Cu\n\nBerdasarkan pola data tersebut, pilihlah TIGA (3) pernyataan yang benar.',
    requiredCount: 3,
    options: [
      { key: 'A', text: 'Peningkatan kuat arus pada waktu yang sama meningkatkan massa endapan.', isCorrect: true },
      { key: 'B', text: 'Massa endapan tidak dipengaruhi oleh waktu elektrolisis.', isCorrect: false },
      { key: 'C', text: 'Percobaan II dan III menghasilkan massa endapan sama karena jumlah muatan listriknya sama.', isCorrect: true },
      { key: 'D', text: 'Massa endapan berbanding terbalik dengan jumlah muatan listrik.', isCorrect: false },
      { key: 'E', text: 'Data menunjukkan bahwa massa endapan sebanding dengan jumlah muatan listrik.', isCorrect: true },
    ],
    explanation:
      'A: Benar — Percobaan I vs II: arus 2× lipat, waktu tetap → massa 2× lipat. B: Salah — Percobaan I vs III menunjukkan waktu 2× lipat → massa 2× lipat. C: Benar — Q(II) = 2A × 600s = 1.200 C = Q(III) = 1A × 1.200s → massa sama (0,40 g). D: Salah — massa BERBANDING LURUS. E: Benar — sesuai Hukum Faraday I (m ∝ Q). Kunci: A, C, dan E.',
  },
  {
    id: 'q31',
    type: 'multiple_choice',
    title: 'Soal 18',
    topic: 'Hukum Faraday — Volume/Mol Gas Hidrogen di Larutan Asam',
    questionText:
      'Arus listrik 965 A dialirkan melalui suatu larutan asam selama 10 menit. Banyaknya gas hidrogen yang terbentuk adalah .... (1 F = 96.500)',
    options: [
      { key: 'A', text: '1,0 mol', isCorrect: false },
      { key: 'B', text: '1,5 mol', isCorrect: false },
      { key: 'C', text: '2,0 mol', isCorrect: false },
      { key: 'D', text: '2,5 mol', isCorrect: false },
      { key: 'E', text: '3 mol', isCorrect: true },
    ],
    explanation:
      'Waktu t = 10 menit = 600 s. Mol elektron = (I × t) / 96.500 = (965 × 600) / 96.500 = 6 mol elektron. Pada katode larutan asam terjadi reaksi 2H⁺(aq) + 2e⁻ → H₂(g), sehingga mol H₂ = 1/2 × 6 mol = 3 mol.',
  },
  {
    id: 'q18',
    type: 'multiple_choice',
    title: 'Soal 19',
    topic: 'Reaksi Anode Elektrolisis Larutan Al₂(SO₄)₃ (Elektrode Aluminium)',
    questionText:
      'Reaksi yang terjadi pada anode jika larutan Al₂(SO₄)₃ dielektrolisis dengan menggunakan electrode dari logam aluminium adalah…',
    options: [
      { key: 'A', text: 'Al³⁺(aq) + 3e⁻ → Al(s)', isCorrect: false },
      { key: 'B', text: '2SO₄²⁻(aq) → S₂O₈²⁻(aq) + 2e⁻', isCorrect: false },
      { key: 'C', text: 'Al(s) → Al³⁺(aq) + 3e⁻', isCorrect: true },
      { key: 'D', text: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻', isCorrect: false },
      { key: 'E', text: '2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)', isCorrect: false },
    ],
    explanation:
      'Logam aluminium (Al) adalah elektrode aktif (non-inert, selain Pt, Au, dan C). Oleh karena itu, di anode logam aluminium itu sendiri yang mengalami oksidasi: Al(s) → Al³⁺(aq) + 3e⁻.',
  },
  {
    id: 'pdf2',
    type: 'multiple_choice',
    title: 'Soal 20',
    topic: 'Pengaruh Jenis Elektroda terhadap Konsentrasi Ion Cu²⁺ (C4)',
    questionText:
      'Dua sel elektrolisis menggunakan larutan CuSO₄ dengan jenis elektroda berbeda:\n\n• Sel I: Anoda karbon, Katoda karbon.\n• Sel II: Anoda tembaga, Katoda karbon.\n\nSetelah elektrolisis, konsentrasi ion Cu²⁺ pada sel I berkurang, sedangkan pada sel II relatif tetap. Fenomena tersebut terjadi karena ….',
    options: [
      { key: 'A', text: 'Elektroda karbon menghasilkan ion Cu²⁺.', isCorrect: false },
      { key: 'B', text: 'Anoda tembaga mengalami oksidasi dan menghasilkan ion Cu²⁺.', isCorrect: true },
      { key: 'C', text: 'Katoda karbon mengalami oksidasi pada sel II.', isCorrect: false },
      { key: 'D', text: 'Ion Cu²⁺ mengalami oksidasi pada katoda.', isCorrect: false },
      { key: 'E', text: 'Elektroda tembaga tidak terlibat dalam reaksi elektrolisis.', isCorrect: false },
    ],
    explanation:
      'Sel I: anoda inert (karbon) → air teroksidasi, Cu²⁺ terus tereduksi di katoda → konsentrasi Cu²⁺ berkurang. Sel II: anoda aktif (tembaga) → Cu → Cu²⁺ + 2e⁻, menggantikan Cu²⁺ yang diendapkan di katoda → konsentrasi Cu²⁺ relatif tetap. Jawaban: B.',
  },
  {
    id: 'q26',
    type: 'multiple_choice',
    title: 'Soal 21',
    topic: 'Hukum Faraday I — Waktu Elektrolisis Timah(II) Sulfat',
    questionText:
      'Larutan timah(II) sulfat dielektrolisis dengan kuat arus listrik searah sebesar 2 A. Jika di katode diendapkan logam nikel sebesar 1 gram, waktu yang digunakan untuk elektrolisis tersebut adalah .... (Ar Sn = 119)',
    options: [
      { key: 'A', text: '81 s', isCorrect: false },
      { key: 'B', text: '810 s', isCorrect: true },
      { key: 'C', text: '965 s', isCorrect: false },
      { key: 'D', text: '8.110 s', isCorrect: false },
      { key: 'E', text: '9.650 s', isCorrect: false },
    ],
    explanation:
      'Larutan timah(II) sulfat (SnSO₄) mengandung ion Sn²⁺ (valensi n = 2, e = Ar Sn / 2 = 119 / 2). Dengan Hukum Faraday I: w = (e × i × t) / 96.500 → 1 = ((119/2) × 2 × t) / 96.500 → t = 96.500 / 119 ≈ 810,9 s ≈ 810 s. (Catatan: pada teks soal asli tertulis "logam nikel", namun perhitungan mengacu pada timah(II) sulfat dengan Ar Sn = 119).',
  },
  {
    id: 'pdf9',
    type: 'matching',
    title: 'Soal 22',
    topic: 'Analisis Faktor yang Memengaruhi Elektrolisis (C4) — Menjodohkan',
    questionText:
      'Pasangkan setiap perubahan kondisi pada Kolom A dengan pengaruhnya yang tepat pada Kolom B.',
    pairs: [
      { num: 1, leftText: 'Kuat arus meningkat pada waktu tetap.', correctKey: 'B' },
      { num: 2, leftText: 'Waktu elektrolisis meningkat pada arus tetap.', correctKey: 'D' },
      { num: 3, leftText: 'Anoda inert diganti dengan anoda aktif.', correctKey: 'C' },
      { num: 4, leftText: 'Jenis elektrolit diganti.', correctKey: 'A' },
    ],
    rightOptions: [
      { key: 'A', text: 'Jenis produk reaksi dapat berubah.' },
      { key: 'B', text: 'Massa endapan meningkat akibat bertambahnya muatan per satuan waktu.' },
      { key: 'C', text: 'Reaksi pada anoda dapat berubah karena elektroda terlibat dalam reaksi.' },
      { key: 'D', text: 'Massa endapan meningkat akibat bertambahnya durasi perpindahan muatan.' },
    ],
    explanation:
      '1–B: Arus naik, waktu tetap → Q = I×t naik → massa endapan naik (Hukum Faraday I). 2–D: Waktu naik, arus tetap → Q naik → massa naik. 3–C: Anoda aktif ikut teroksidasi (berbeda dari anoda inert yang hanya air teroksidasi). 4–A: Elektrolit berbeda → ion berbeda → produk reaksi berbeda.',
  },
  {
    id: 'q20',
    type: 'multiple_choice',
    title: 'Soal 23',
    topic: 'Produk Gas pada Anode dan Katode (Elektrode Karbon)',
    questionText:
      'Larutan berikut yang menghasilkan gas pada anode dan katode jika dielektrolisis menggunakan electrode karbon adalah…',
    options: [
      { key: 'A', text: 'Larutan Na₂SO₄', isCorrect: true },
      { key: 'B', text: 'Lelehan KCl', isCorrect: false },
      { key: 'C', text: 'Larutan AgNO₃', isCorrect: false },
      { key: 'D', text: 'Larutan NaI', isCorrect: false },
      { key: 'E', text: 'Lelehan KBr', isCorrect: false },
    ],
    explanation:
      'Pada elektrolisis larutan Na₂SO₄ dengan elektrode karbon: di katode air tereduksi menjadi gas H₂ (2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)) karena Na⁺ golongan IA tidak tereduksi; di anode air teroksidasi menjadi gas O₂ (2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻) karena SO₄²⁻ sisa asam oksi. Keduanya menghasilkan gas.',
  },
  {
    id: 'q3',
    type: 'multiple_choice',
    title: 'Soal 24',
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
    id: 'q35',
    type: 'multiple_choice',
    title: 'Soal 25',
    topic: 'Hukum Faraday — Massa Endapan Besi pada Larutan FeSO₄',
    questionText:
      'Jika ke dalam larutan FeSO₄ dialirkan listrik sebesar 0,1 F; di katode akan diperoleh logam Ni sebesar .... (Ar Fe = 56)',
    options: [
      { key: 'A', text: '2,80 g', isCorrect: true },
      { key: 'B', text: '5,60 g', isCorrect: false },
      { key: 'C', text: '5,80 g', isCorrect: false },
      { key: 'D', text: '28,00 g', isCorrect: false },
      { key: 'E', text: '56,00 g', isCorrect: false },
    ],
    explanation:
      'Dalam larutan FeSO₄ terdapat ion Fe²⁺ yang tereduksi di katode: Fe²⁺(aq) + 2e⁻ → Fe(s) (valensi n = 2). Dengan muatan listrik 0,1 F (= 0,1 mol elektron), mol logam yang mengendap = 1/2 × 0,1 = 0,05 mol. Massa logam = 0,05 × 56 = 2,80 g. (Catatan: pada teks soal asli tertulis "logam Ni", namun larutan yang digunakan adalah FeSO₄ dengan Ar Fe = 56).',
  },
  {
    id: 'pdf4',
    type: 'multiple_choice',
    title: 'Soal 26',
    topic: 'Kesalahan dalam Pelapisan Logam / Elektroplating (C4)',
    questionText:
      'Dalam suatu kasus pelapisan logam, benda yang seharusnya dilapisi justru mengalami pengurangan massa. Kesalahan yang paling mungkin terjadi adalah ….',
    options: [
      { key: 'A', text: 'Benda tersebut ditempatkan sebagai anoda dan mengalami oksidasi.', isCorrect: true },
      { key: 'B', text: 'Benda tersebut ditempatkan sebagai katoda dan mengalami reduksi.', isCorrect: false },
      { key: 'C', text: 'Ion logam bergerak menuju katoda.', isCorrect: false },
      { key: 'D', text: 'Elektron diterima oleh ion logam pada katoda.', isCorrect: false },
      { key: 'E', text: 'Logam pelapis mengalami reduksi pada permukaan benda.', isCorrect: false },
    ],
    explanation:
      'Jika benda justru kehilangan massa → benda mengalami oksidasi → benda salah ditempatkan sebagai ANODA (seharusnya KATODA). Pada elektroplating, benda yang dilapisi harus menjadi katoda agar ion logam pelapis tereduksi dan mengendap di permukaannya. Jawaban: A.',
  },
  {
    id: 'q17',
    type: 'multiple_choice',
    title: 'Soal 27',
    topic: 'Reaksi Anode Elektrolisis Larutan FeSO₄ (Elektrode Platina)',
    questionText:
      'Reaksi yang terjadi pada anode jika larutan FeSO₄ dielektrolisis dengan menggunakan electrode dari logam platina adalah…',
    options: [
      { key: 'A', text: 'Fe²⁺(aq) + 2e⁻ → Fe(s)', isCorrect: false },
      { key: 'B', text: '2SO₄²⁻(aq) → S₂O₈²⁻(aq) + 2e⁻', isCorrect: false },
      { key: 'C', text: 'Fe(s) → Fe²⁺(aq) + 2e⁻', isCorrect: false },
      { key: 'D', text: '2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)', isCorrect: false },
      { key: 'E', text: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻', isCorrect: true },
    ],
    explanation:
      'Platina (Pt) merupakan elektrode inert sehingga tidak teroksidasi. Anion SO₄²⁻ merupakan sisa asam oksi yang sukar teroksidasi dalam air, maka air (H₂O) yang teroksidasi di anode: 2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻.',
  },
  {
    id: 'pdf7',
    type: 'multiple_select',
    title: 'Soal 28',
    topic: 'Simulasi Pemurnian Logam Tembaga (C4) — Pilih 3 Jawaban',
    questionText:
      'Suatu simulasi pemurnian logam tembaga menunjukkan bahwa massa anoda berkurang, massa katoda bertambah, dan sebagian pengotor terkumpul di dasar wadah. Berdasarkan fenomena tersebut, pilihlah TIGA (3) pernyataan yang benar.',
    requiredCount: 3,
    options: [
      { key: 'A', text: 'Tembaga pada anoda mengalami oksidasi menjadi ion Cu²⁺.', isCorrect: true },
      { key: 'B', text: 'Pertambahan massa katoda disebabkan oleh reduksi ion Cu²⁺.', isCorrect: true },
      { key: 'C', text: 'Seluruh pengotor pada anoda berpindah dan mengendap pada katoda.', isCorrect: false },
      { key: 'D', text: 'Proses tersebut menghasilkan tembaga yang lebih murni pada katoda.', isCorrect: true },
      { key: 'E', text: 'Berkurangnya massa anoda menunjukkan terjadinya reduksi.', isCorrect: false },
    ],
    explanation:
      'A: Benar — anoda Cu kotor teroksidasi (Cu → Cu²⁺ + 2e⁻). B: Benar — Cu²⁺ tereduksi di katoda → Cu murni mengendap → massa katoda bertambah. C: Salah — pengotor TIDAK berpindah ke katoda; pengotor yang kurang aktif (Ag, Au) jatuh sebagai lumpur anoda di dasar wadah. D: Benar — tujuan pemurnian = mendapat Cu murni di katoda. E: Salah — massa anoda berkurang karena OKSIDASI, bukan reduksi. Kunci: A, B, dan D.',
  },
  {
    id: 'q22',
    type: 'multiple_choice',
    title: 'Soal 29',
    topic: 'Hasil Elektrolisis Larutan KCl',
    questionText:
      'Hasil yang diperoleh pada elektrolisis larutan KCl adalah…',
    options: [
      { key: 'A', text: 'Logam K dan HCl', isCorrect: false },
      { key: 'B', text: 'Logam K dan gas Cl₂', isCorrect: false },
      { key: 'C', text: 'Lelehan K dan gas Cl₂', isCorrect: false },
      { key: 'D', text: 'Gas H₂ dan gas Cl₂', isCorrect: true },
      { key: 'E', text: 'Logam K, gas Cl₂, dan gas H₂', isCorrect: false },
    ],
    explanation:
      'Pada elektrolisis larutan KCl: di katode, K⁺ (Golongan IA) kalah bersaing dengan air sehingga air tereduksi menghasilkan gas H₂ (2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)). Di anode, ion Cl⁻ teroksidasi menghasilkan gas Cl₂ (2Cl⁻(aq) → Cl₂(g) + 2e⁻).',
  },
  {
    id: 'pdf10',
    type: 'matching',
    title: 'Soal 30',
    topic: 'Analisis Permasalahan Penerapan Elektrolisis (C4) — Menjodohkan',
    questionText:
      'Pasangkan setiap permasalahan/fenomena pada Kolom A dengan analisis yang tepat pada Kolom B.',
    pairs: [
      { num: 1, leftText: 'Perhiasan yang seharusnya dilapisi justru mengalami pelarutan.', correctKey: 'C' },
      { num: 2, leftText: 'Tembaga murni terbentuk dari tembaga yang mengandung pengotor.', correctKey: 'A' },
      { num: 3, leftText: 'Endapan logam lebih banyak ketika jumlah muatan listrik meningkat.', correctKey: 'D' },
      { num: 4, leftText: 'Reaksi elektrolisis tidak berlangsung tanpa sumber energi listrik.', correctKey: 'B' },
    ],
    rightOptions: [
      { key: 'A', text: 'Pemurnian logam melalui oksidasi dan reduksi.' },
      { key: 'B', text: 'Diperlukan energi listrik untuk mendorong reaksi tidak spontan.' },
      { key: 'C', text: 'Kesalahan penempatan benda sebagai anoda.' },
      { key: 'D', text: 'Sesuai dengan prinsip Hukum Faraday I.' },
    ],
    explanation:
      '1–C: Benda larut karena salah ditempatkan sebagai anoda (teroksidasi), seharusnya katoda. 2–A: Pemurnian Cu → Cu kotor (anoda) teroksidasi, Cu murni mengendap di katoda. 3–D: m ∝ Q (Hukum Faraday I). 4–B: Elektrolisis = reaksi tidak spontan → butuh energi listrik dari luar.',
  },
];

const STORAGE_KEY_QUESTIONS = 'chemverse_questions_bank_v4';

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


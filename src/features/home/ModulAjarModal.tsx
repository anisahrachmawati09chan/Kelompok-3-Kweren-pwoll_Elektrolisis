import React, { useRef, useEffect } from 'react';
import {
  X,
  BookOpen,
  Target,
  Lightbulb,
  CheckCircle2,
  Clock,
  Users,
  Star,
  Zap,
  Atom,
  FlaskConical,
  ChevronRight,
} from 'lucide-react';
import './ModulAjarModal.css';

interface ModulAjarModalProps {
  onClose: () => void;
}

/**
 * ModulAjarModal — Lembar Modul Ajar Sel Elektrolisis (Model Pembelajaran 5E)
 * Berisi: Identitas Modul, Tujuan, Komponen 5E (Engage→Explore→Explain→Elaborate→Evaluate)
 * Sumber: Modul_Ajar_Sel_Elektrolisis_5E.pdf
 */
export const ModulAjarModal: React.FC<ModulAjarModalProps> = ({ onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (el) el.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div className="modul-overlay" role="dialog" aria-modal="true" aria-label="Modul Ajar Sel Elektrolisis">
      <div className="modul-sheet" ref={dialogRef} tabIndex={-1}>
        {/* ── HEADER ── */}
        <div className="modul-header">
          <div className="modul-header-left">
            <div className="modul-header-icon">
              <Atom size={22} />
            </div>
            <div>
              <p className="modul-header-label">Modul Ajar • Fase F Kurikulum Merdeka</p>
              <h2 className="modul-header-title">Sel Elektrolisis</h2>
            </div>
          </div>
          <button type="button" className="modul-close-btn" onClick={onClose} aria-label="Tutup">
            <X size={20} />
          </button>
        </div>

        <div className="modul-body">

          {/* ── IDENTITAS MODUL ── */}
          <section className="modul-section modul-identity-grid">
            <div className="modul-identity-card">
              <Users size={16} />
              <div>
                <span className="modul-id-label">Jenjang / Kelas</span>
                <span className="modul-id-val">SMA / XII</span>
              </div>
            </div>
            <div className="modul-identity-card">
              <BookOpen size={16} />
              <div>
                <span className="modul-id-label">Mata Pelajaran</span>
                <span className="modul-id-val">Kimia</span>
              </div>
            </div>
            <div className="modul-identity-card">
              <Clock size={16} />
              <div>
                <span className="modul-id-label">Alokasi Waktu</span>
                <span className="modul-id-val">3 × 45 menit (135 menit)</span>
              </div>
            </div>
            <div className="modul-identity-card">
              <Star size={16} />
              <div>
                <span className="modul-id-label">Model Pembelajaran</span>
                <span className="modul-id-val">5E (Engage–Explore–Explain–Elaborate–Evaluate)</span>
              </div>
            </div>
          </section>

          {/* ── CAPAIAN PEMBELAJARAN ── */}
          <section className="modul-section">
            <div className="modul-section-header modul-cp-header">
              <Target size={18} />
              <h3>Capaian Pembelajaran</h3>
            </div>
            <p className="modul-prose">
              Peserta didik mampu mendeskripsikan prinsip kerja sel elektrolisis, menentukan reaksi yang terjadi pada
              elektroda, menghitung massa zat yang dihasilkan menggunakan Hukum Faraday, serta menganalisis penerapan
              elektrolisis dalam kehidupan sehari-hari (elektroplating, pemurnian logam, dan produksi aluminium).
            </p>
          </section>

          {/* ── TUJUAN PEMBELAJARAN ── */}
          <section className="modul-section">
            <div className="modul-section-header modul-tp-header">
              <Target size={18} />
              <h3>Tujuan Pembelajaran</h3>
            </div>
            <ul className="modul-goal-list">
              <li><CheckCircle2 size={14} /> Menjelaskan pengertian dan prinsip dasar sel elektrolisis (reaksi redoks tidak spontan).</li>
              <li><CheckCircle2 size={14} /> Membedakan sel Volta dan sel elektrolisis berdasarkan spontanitas reaksi dan sumber energi.</li>
              <li><CheckCircle2 size={14} /> Mengidentifikasi komponen sel elektrolisis: sumber arus DC, elektroda (katode & anode), larutan/lelehan elektrolit, dan kabel penghantar.</li>
              <li><CheckCircle2 size={14} /> Menentukan reaksi yang terjadi di katode dan anode pada elektrolisis larutan dan lelehan.</li>
              <li><CheckCircle2 size={14} /> Menerapkan Hukum Faraday I untuk menghitung massa zat hasil elektrolisis.</li>
              <li><CheckCircle2 size={14} /> Menganalisis penerapan elektrolisis dalam industri (elektroplating, pemurnian Cu, produksi NaOH, Al).</li>
            </ul>
          </section>

          {/* ── MATERI PRASYARAT ── */}
          <section className="modul-section">
            <div className="modul-section-header modul-prasyarat-header">
              <Lightbulb size={18} />
              <h3>Materi Prasyarat</h3>
            </div>
            <div className="modul-prasyarat-row">
              <span className="modul-pill">Reaksi Redoks</span>
              <span className="modul-pill">Bilangan Oksidasi</span>
              <span className="modul-pill">Deret Aktivitas Logam</span>
              <span className="modul-pill">Sel Volta</span>
              <span className="modul-pill">Mol & Stoikiometri</span>
            </div>
          </section>

          {/* ── MODEL 5E ── */}
          <section className="modul-section">
            <div className="modul-section-header modul-5e-header">
              <Zap size={18} />
              <h3>Model Pembelajaran 5E</h3>
            </div>

            <div className="modul-5e-steps">

              {/* E1 — ENGAGE */}
              <div className="modul-5e-card engage">
                <div className="modul-5e-label">
                  <span className="modul-5e-num">E1</span>
                  <span className="modul-5e-name">Engage (Pembangkitan Minat)</span>
                  <span className="modul-5e-dur">± 10 mnt</span>
                </div>
                <div className="modul-5e-body">
                  <p><strong>Apersepsi:</strong> Guru menampilkan video singkat proses pelapisan logam (elektroplating) perhiasan emas dan pemurnian tembaga di industri.</p>
                  <p><strong>Pertanyaan Pemantik:</strong></p>
                  <ul>
                    <li>Bagaimana cincin besi bisa dilapisi emas tanpa dicelup langsung ke logam cair?</li>
                    <li>Mengapa proses ini memerlukan arus listrik?</li>
                  </ul>
                  <p><strong>Tujuan:</strong> Membangun rasa ingin tahu tentang hubungan arus listrik DC dengan reaksi kimia yang tidak berlangsung spontan.</p>
                </div>
              </div>

              {/* E2 — EXPLORE */}
              <div className="modul-5e-card explore">
                <div className="modul-5e-label">
                  <span className="modul-5e-num">E2</span>
                  <span className="modul-5e-name">Explore (Eksplorasi)</span>
                  <span className="modul-5e-dur">± 30 mnt</span>
                </div>
                <div className="modul-5e-body">
                  <p><strong>Kegiatan Lab Virtual / Demonstrasi:</strong> Peserta didik membuka simulasi sel elektrolisis, mengamati pergerakan ion-ion dan elektron.</p>
                  <div className="modul-explore-table">
                    <table>
                      <thead>
                        <tr><th>Larutan/Lelehan</th><th>Elektroda</th><th>Reaksi Katode</th><th>Reaksi Anode</th></tr>
                      </thead>
                      <tbody>
                        <tr><td>KNO₃(aq)</td><td>Pt (inert)</td><td>2H₂O + 2e⁻ → H₂ + 2OH⁻</td><td>2H₂O → O₂ + 4H⁺ + 4e⁻</td></tr>
                        <tr><td>NaCl(aq)</td><td>Grafit (inert)</td><td>2H₂O + 2e⁻ → H₂ + 2OH⁻</td><td>2Cl⁻ → Cl₂ + 2e⁻</td></tr>
                        <tr><td>CuSO₄(aq)</td><td>Pt (inert)</td><td>Cu²⁺ + 2e⁻ → Cu</td><td>2H₂O → O₂ + 4H⁺ + 4e⁻</td></tr>
                        <tr><td>NaCl(l) lelehan</td><td>Grafit</td><td>Na⁺ + e⁻ → Na</td><td>2Cl⁻ → Cl₂ + 2e⁻</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p><strong>LKPD:</strong> Peserta didik mencatat hasil pengamatan dan menyimpulkan aturan <strong>KRAO</strong> (Katode Reduksi, Anode Oksidasi).</p>
                </div>
              </div>

              {/* E3 — EXPLAIN */}
              <div className="modul-5e-card explain">
                <div className="modul-5e-label">
                  <span className="modul-5e-num">E3</span>
                  <span className="modul-5e-name">Explain (Penjelasan Konsep)</span>
                  <span className="modul-5e-dur">± 30 mnt</span>
                </div>
                <div className="modul-5e-body">
                  <p><strong>Konsep Kunci yang Dijelaskan Guru:</strong></p>
                  <ul>
                    <li>
                      <strong>Hukum Faraday I:</strong> Massa zat yang diendapkan berbanding lurus dengan muatan listrik yang mengalir.
                      <div className="modul-formula">m = (M × I × t) / (n × F)</div>
                      <p className="modul-formula-desc">m = massa zat (g) | M = massa molar (g/mol) | I = kuat arus (A) | t = waktu (s) | n = jumlah elektron yang terlibat | F = tetapan Faraday (96.500 C/mol)</p>
                    </li>
                    <li>
                      <strong>Aturan Prioritas Katode:</strong> Ion logam aktif (IA, IIA) tidak tereduksi dalam larutan — air yang tereduksi.
                    </li>
                    <li>
                      <strong>Aturan Prioritas Anode:</strong>
                      <ul>
                        <li>Elektroda aktif (bukan Pt/C): elektroda yang teroksidasi.</li>
                        <li>Elektroda inert + halida: ion halida teroksidasi.</li>
                        <li>Elektroda inert + non-halida: air yang teroksidasi.</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>

              {/* E4 — ELABORATE */}
              <div className="modul-5e-card elaborate">
                <div className="modul-5e-label">
                  <span className="modul-5e-num">E4</span>
                  <span className="modul-5e-name">Elaborate (Pengembangan)</span>
                  <span className="modul-5e-dur">± 30 mnt</span>
                </div>
                <div className="modul-5e-body">
                  <p><strong>Aplikasi Industri yang Dianalisis:</strong></p>
                  <div className="modul-app-grid">
                    <div className="modul-app-card">
                      <FlaskConical size={20} />
                      <strong>Elektroplating</strong>
                      <p>Pelapisan logam (nikel, krom, emas) untuk perlindungan korosi dan estetika. Objek yang dilapisi sebagai katode; logam pelapis sebagai anode.</p>
                    </div>
                    <div className="modul-app-card">
                      <FlaskConical size={20} />
                      <strong>Pemurnian Tembaga</strong>
                      <p>Tembaga kotor sebagai anode, tembaga murni sebagai katode, larutan CuSO₄ sebagai elektrolit. Cu kotor larut dan Cu murni mengendap di katode.</p>
                    </div>
                    <div className="modul-app-card">
                      <FlaskConical size={20} />
                      <strong>Produksi Aluminium (Hall-Héroult)</strong>
                      <p>Lelehan Al₂O₃ dielektrolisis pada suhu tinggi. Al cair mengendap di katode, gas CO₂ / CO dihasilkan di anode grafit.</p>
                    </div>
                    <div className="modul-app-card">
                      <FlaskConical size={20} />
                      <strong>Produksi NaOH (Proses Klor-Alkali)</strong>
                      <p>Elektrolisis larutan NaCl pekat menghasilkan Cl₂ (anode), H₂ (katode), dan NaOH. Digunakan untuk industri sabun dan tekstil.</p>
                    </div>
                  </div>
                  <p className="modul-prose" style={{marginTop:'0.75rem'}}>
                    <strong>Latihan Soal Bertingkat:</strong> Peserta didik mengerjakan soal Hukum Faraday dengan data arus dan waktu yang bervariasi, kemudian membandingkan massa hasil elektrolisis pada dua sel yang dihubungkan seri.
                  </p>
                </div>
              </div>

              {/* E5 — EVALUATE */}
              <div className="modul-5e-card evaluate">
                <div className="modul-5e-label">
                  <span className="modul-5e-num">E5</span>
                  <span className="modul-5e-name">Evaluate (Evaluasi)</span>
                  <span className="modul-5e-dur">± 35 mnt</span>
                </div>
                <div className="modul-5e-body">
                  <p><strong>Instrumen Penilaian:</strong></p>
                  <ul>
                    <li>✍️ <strong>Tes Tertulis:</strong> 5 soal pilihan ganda HOTS dan 1 soal uraian (menentukan reaksi elektroda + menghitung massa hasil elektrolisis).</li>
                    <li>📋 <strong>Penilaian LKPD:</strong> Rubrik pengisian tabel pengamatan dan kesimpulan.</li>
                    <li>🎤 <strong>Presentasi Kelompok:</strong> Menyajikan hasil analisis aplikasi industri elektrolisis.</li>
                  </ul>
                  <div className="modul-eval-rubric">
                    <h4>Kriteria Ketuntasan Minimum (KKM)</h4>
                    <div className="modul-kkm-row">
                      <span>Tes Tertulis</span><span className="modul-kkm-score">≥ 75</span>
                    </div>
                    <div className="modul-kkm-row">
                      <span>LKPD</span><span className="modul-kkm-score">≥ 80</span>
                    </div>
                    <div className="modul-kkm-row">
                      <span>Presentasi</span><span className="modul-kkm-score">≥ 75</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>{/* end modul-5e-steps */}
          </section>

          {/* ── REFERENSI ── */}
          <section className="modul-section modul-ref-section">
            <div className="modul-section-header">
              <BookOpen size={16} />
              <h3>Referensi</h3>
            </div>
            <ul className="modul-ref-list">
              <li><ChevronRight size={12} /> Silberberg, M. S. &amp; Amateis, P. (2015). <em>Chemistry: The Molecular Nature of Matter and Change</em>, 7th Ed. McGraw-Hill.</li>
              <li><ChevronRight size={12} /> Chang, R. &amp; Goldsby, K. A. (2016). <em>Kimia Dasar</em>, Ed. Ke-10. Erlangga.</li>
              <li><ChevronRight size={12} /> Kemendikbudristek (2022). <em>Capaian Pembelajaran Kimia Fase F</em>. Jakarta.</li>
            </ul>
          </section>

        </div>{/* end modul-body */}
      </div>
    </div>
  );
};

import React from 'react';
import {
  FlaskConical,
  Calculator,
  Target,
  CheckCircle2,
  BookOpen,
  Zap,
  Scale,
  Wind,
  AlertCircle,
  Table,
  ListChecks,
  ArrowLeft,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';

interface Subtopic14InfographicProps {
  onPrev: () => void;
  onNext: () => void;
}

export const Subtopic14Infographic: React.FC<Subtopic14InfographicProps> = ({ onPrev, onNext }) => {
  return (
    <div className="info-sheet-container">
      {/* 1. Header Banner */}
      <div className="info-sheet-header">
        <div className="info-module-pill">
          <FlaskConical size={14} />
          <span>Modul 1 • Dasar Elektrokimia</span>
        </div>

        <div className="info-header-content">
          <div className="info-title-left">
            <div className="info-title-icon-bubble cyan">
              <Calculator size={28} />
            </div>
            <div>
              <h1 className="info-main-title">1.4 Hukum Faraday 1 dan 2</h1>
              <p className="info-main-subtitle">
                Materi Kimia – Elektrolisis • Hubungan Kuantitatif Muatan Listrik &amp; Massa Zat
              </p>
            </div>
          </div>

          {/* Ilustrasi Amperemeter + Rangkaian Sel Seri SVG */}
          <div className="info-header-illustration" aria-hidden="true">
            <svg width="150" height="85" viewBox="0 0 150 85" fill="none">
              {/* Baterai / Sumber Arus */}
              <rect x="52" y="6" width="46" height="20" rx="5" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.8" />
              <text x="75" y="19" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#5B21B6">DC • i</text>
              {/* Kabel Seri */}
              <path d="M52 16H26V38" stroke="#475569" strokeWidth="1.8" />
              <path d="M98 16H124V38" stroke="#475569" strokeWidth="1.8" />
              <path d="M54 45H96" stroke="#475569" strokeWidth="1.8" strokeDasharray="3 2" />
              {/* Sel 1 */}
              <rect x="16" y="34" width="44" height="42" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
              <rect x="24" y="38" width="6" height="28" rx="1.5" fill="#64748B" />
              <rect x="46" y="38" width="6" height="28" rx="1.5" fill="#94A3B8" />
              <text x="38" y="72" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0369A1">w₁ / e₁</text>
              {/* Sel 2 */}
              <rect x="90" y="34" width="44" height="42" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
              <rect x="98" y="38" width="6" height="28" rx="1.5" fill="#64748B" />
              <rect x="120" y="38" width="6" height="28" rx="1.5" fill="#F97316" />
              <text x="112" y="72" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#15803D">w₂ / e₂</text>
            </svg>
          </div>
        </div>

        <div className="info-purple-divider" />
      </div>

      {/* 2. Pendahuluan & Tujuan Pembelajaran */}
      <div className="info-objective-card">
        <div className="info-objective-icon-sq green">
          <Target size={26} />
        </div>
        <div className="info-objective-body">
          <h2 className="info-objective-title">Pendahuluan &amp; Tujuan Pembelajaran</h2>
          <p className="info-card-p" style={{ marginBottom: '0.65rem' }}>
            <strong>Michael Faraday (1834)</strong> meneliti hubungan kuantitatif antara jumlah muatan listrik yang
            dialirkan dalam sel elektrolisis dengan jumlah zat yang dihasilkan di elektrode. Hasil penelitiannya
            dirumuskan dalam dua hukum yang dikenal sebagai <strong>Hukum Faraday I</strong> dan{' '}
            <strong>Hukum Faraday II</strong>.
          </p>
          <div className="info-objective-list">
            <div className="info-objective-item">
              <CheckCircle2 size={18} className="info-objective-check" />
              <span>Memahami bunyi dan rumus Hukum Faraday I beserta konsep muatan listrik dan mol elektron.</span>
            </div>
            <div className="info-objective-item">
              <CheckCircle2 size={18} className="info-objective-check" />
              <span>Menerapkan Hukum Faraday II untuk membandingkan massa zat pada sel elektrolisis rangkaian seri.</span>
            </div>
            <div className="info-objective-item">
              <CheckCircle2 size={18} className="info-objective-check" />
              <span>Menghitung volume gas hasil elektrolisis pada keadaan STP, RTP, dan kondisi tertentu.</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Dua Kolom Utama: Hukum Faraday I (Kiri) & Hukum Faraday II (Kanan) */}
      <div className="info-two-col">
        {/* KOLOM KIRI: HUKUM FARADAY I */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Card: Hukum Faraday I */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq purple">
                <Zap size={20} />
              </div>
              <h3 className="info-card-title">Hukum Faraday I</h3>
            </div>

            {/* Bunyi Hukum */}
            <div
              style={{
                borderLeft: '4px solid #3B82F6',
                backgroundColor: '#EFF6FF',
                padding: '0.85rem 1rem',
                borderRadius: '0 12px 12px 0',
                fontStyle: 'italic',
                fontSize: '0.875rem',
                color: '#1E3A8A',
                lineHeight: 1.5,
              }}
            >
              &ldquo;Massa zat yang dihasilkan (diendapkan atau dilarutkan) di elektrode selama elektrolisis
              berbanding lurus dengan jumlah muatan listrik yang melalui sel.&rdquo;
            </div>

            {/* Rumus */}
            <div>
              <strong style={{ fontSize: '0.875rem', color: '#1E1B4B' }}>Rumus:</strong>
              <div
                style={{
                  marginTop: '0.45rem',
                  backgroundColor: '#F1F5F9',
                  border: '1px solid #CBD5E1',
                  borderRadius: '12px',
                  padding: '0.7rem 1rem',
                  textAlign: 'center',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  color: '#0F172A',
                }}
              >
                w = (e &times; i &times; t) / 96.500
              </div>
              <p className="info-card-p" style={{ fontSize: '0.8125rem', margin: '0.45rem 0' }}>
                atau dalam bentuk lain:
              </p>
              <div
                style={{
                  backgroundColor: '#F1F5F9',
                  border: '1px solid #CBD5E1',
                  borderRadius: '12px',
                  padding: '0.7rem 1rem',
                  textAlign: 'center',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  color: '#0F172A',
                }}
              >
                w = (Ar / n) &times; (i &times; t / 96.500)
              </div>
            </div>

            {/* Keterangan */}
            <div>
              <strong style={{ fontSize: '0.875rem', color: '#1E1B4B' }}>Keterangan:</strong>
              <div className="info-bullet-list" style={{ marginTop: '0.5rem', gap: '0.45rem' }}>
                <div className="info-bullet-item">
                  <span className="info-bullet-dot" />
                  <span><strong>w</strong> = massa zat yang dihasilkan (gram)</span>
                </div>
                <div className="info-bullet-item">
                  <span className="info-bullet-dot" />
                  <span><strong>e</strong> = massa ekuivalen = Ar/n (atau Mr/n)</span>
                </div>
                <div className="info-bullet-item">
                  <span className="info-bullet-dot" />
                  <span><strong>Ar</strong> = massa atom relatif</span>
                </div>
                <div className="info-bullet-item">
                  <span className="info-bullet-dot" />
                  <span><strong>n</strong> = jumlah elektron yang terlibat dalam reaksi (valensi)</span>
                </div>
                <div className="info-bullet-item">
                  <span className="info-bullet-dot" />
                  <span><strong>i</strong> = kuat arus (Ampere)</span>
                </div>
                <div className="info-bullet-item">
                  <span className="info-bullet-dot" />
                  <span><strong>t</strong> = waktu (sekon)</span>
                </div>
                <div className="info-bullet-item">
                  <span className="info-bullet-dot" />
                  <span><strong>96.500</strong> = tetapan Faraday (C/mol elektron)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card: Konsep Pendukung */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq cyan">
                <BookOpen size={20} />
              </div>
              <h3 className="info-card-title">Konsep Pendukung</h3>
            </div>

            <div className="info-subconcept-box cyan" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.4rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>1. Muatan Listrik</div>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #A5F3FC',
                  borderRadius: '8px',
                  padding: '0.45rem 0.75rem',
                  textAlign: 'center',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  fontWeight: 800,
                }}
              >
                Q = i &times; t
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 500 }}>Satuan Q adalah Coulomb (C).</div>
            </div>

            <div className="info-subconcept-box orange" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.4rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>2. Mol Elektron</div>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #FED7AA',
                  borderRadius: '8px',
                  padding: '0.45rem 0.75rem',
                  textAlign: 'center',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  fontWeight: 800,
                }}
              >
                mol elektron = Q / F = (i &times; t) / 96.500
              </div>
            </div>

            <div>
              <strong style={{ fontSize: '0.875rem', color: '#1E1B4B' }}>
                3. Hubungan Mol Zat dengan Mol Elektron
              </strong>
              <p className="info-card-p" style={{ fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}>
                Diperoleh dari koefisien reaksi di elektrode. Contoh:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div className="reaction-row-card blue-tint">
                  <span className="reaction-equation-pill" style={{ fontSize: '0.82rem', padding: '0.3rem 0.65rem' }}>
                    Ag<sup>+</sup> + e<sup>-</sup> &rarr; Ag
                  </span>
                  <span className="reaction-label-sub">1 mol e⁻ menghasilkan 1 mol Ag</span>
                </div>
                <div className="reaction-row-card blue-tint">
                  <span className="reaction-equation-pill" style={{ fontSize: '0.82rem', padding: '0.3rem 0.65rem' }}>
                    Cu<sup>2+</sup> + 2e<sup>-</sup> &rarr; Cu
                  </span>
                  <span className="reaction-label-sub">2 mol e⁻ menghasilkan 1 mol Cu</span>
                </div>
                <div className="reaction-row-card blue-tint">
                  <span className="reaction-equation-pill" style={{ fontSize: '0.82rem', padding: '0.3rem 0.65rem' }}>
                    Al<sup>3+</sup> + 3e<sup>-</sup> &rarr; Al
                  </span>
                  <span className="reaction-label-sub">3 mol e⁻ menghasilkan 1 mol Al</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card: Contoh Soal 1 */}
          <div className="info-card" style={{ backgroundColor: '#F8FAFC', borderColor: '#CBD5E1' }}>
            <div className="info-card-header">
              <div className="info-card-icon-sq amber">
                <HelpCircle size={20} />
              </div>
              <h3 className="info-card-title">Contoh Soal 1 (Faraday I)</h3>
            </div>

            <p className="info-card-p" style={{ fontSize: '0.85rem' }}>
              Larutan <strong>AgNO<sub>3</sub></strong> dielektrolisis dengan arus <strong>2 A</strong> selama{' '}
              <strong>30 menit</strong>. Berapa massa perak yang diendapkan di katode? (Ar Ag = 108)
            </p>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '0.85rem 1rem',
                fontSize: '0.825rem',
                color: '#334155',
                lineHeight: 1.55,
              }}
            >
              <strong style={{ color: '#1E1B4B' }}>Penyelesaian:</strong>
              <p style={{ margin: '0.3rem 0' }}>
                Diketahui: i = 2 A; t = 30 menit = 1.800 s; Ar Ag = 108; n = 1
              </p>
              <p style={{ margin: '0.3rem 0' }}>
                Reaksi katode: Ag<sup>+</sup> + e<sup>-</sup> &rarr; Ag
              </p>
              <div
                style={{
                  backgroundColor: '#F1F5F9',
                  borderRadius: '8px',
                  padding: '0.55rem 0.75rem',
                  margin: '0.45rem 0',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  color: '#0F172A',
                }}
              >
                w = (Ar / n) &times; (i &times; t / 96.500) = (108 / 1) &times; (2 &times; 1.800 / 96.500)
                <br />
                w = 108 &times; 0,0373 = 4,03 gram
              </div>
              <p style={{ margin: '0.3rem 0 0 0', fontWeight: 700, color: '#0369A1' }}>
                Jadi, massa perak yang diendapkan adalah &plusmn; 4,03 gram.
              </p>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN: HUKUM FARADAY II & APLIKASI GAS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Card: Hukum Faraday II */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq green">
                <Scale size={20} />
              </div>
              <h3 className="info-card-title">Hukum Faraday II</h3>
            </div>

            {/* Bunyi Hukum */}
            <div
              style={{
                borderLeft: '4px solid #16A34A',
                backgroundColor: '#F0FDF4',
                padding: '0.85rem 1rem',
                borderRadius: '0 12px 12px 0',
                fontStyle: 'italic',
                fontSize: '0.875rem',
                color: '#14532D',
                lineHeight: 1.5,
              }}
            >
              &ldquo;Massa zat-zat yang dihasilkan pada elektrode dalam beberapa sel elektrolisis yang dialiri muatan
              listrik yang sama berbanding lurus dengan massa ekuivalen masing-masing zat.&rdquo;
            </div>

            {/* Rumus */}
            <div>
              <p className="info-card-p" style={{ fontSize: '0.825rem', marginBottom: '0.45rem' }}>
                Untuk dua zat (1 dan 2) yang dielektrolisis dengan muatan listrik yang sama (sel dirangkai seri):
              </p>
              <div
                style={{
                  backgroundColor: '#F1F5F9',
                  border: '1px solid #CBD5E1',
                  borderRadius: '12px',
                  padding: '0.7rem 1rem',
                  textAlign: 'center',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  fontWeight: 800,
                  fontSize: '0.92rem',
                  color: '#0F172A',
                  lineHeight: 1.6,
                }}
              >
                w<sub>1</sub> / w<sub>2</sub> = e<sub>1</sub> / e<sub>2</sub>
                <br />
                w<sub>1</sub> / w<sub>2</sub> = (Ar<sub>1</sub> / n<sub>1</sub>) / (Ar<sub>2</sub> / n<sub>2</sub>)
              </div>
            </div>

            {/* Keterangan */}
            <div>
              <strong style={{ fontSize: '0.875rem', color: '#1E1B4B' }}>Keterangan:</strong>
              <div className="info-bullet-list" style={{ marginTop: '0.4rem', gap: '0.4rem' }}>
                <div className="info-bullet-item">
                  <span className="info-bullet-dot" />
                  <span><strong>w<sub>1</sub>, w<sub>2</sub></strong> = massa zat 1 dan zat 2 (gram)</span>
                </div>
                <div className="info-bullet-item">
                  <span className="info-bullet-dot" />
                  <span><strong>e<sub>1</sub>, e<sub>2</sub></strong> = massa ekuivalen zat 1 dan zat 2</span>
                </div>
              </div>
            </div>

            {/* Catatan Penting */}
            <div
              style={{
                backgroundColor: '#FFFBEB',
                border: '1px solid #FDE68A',
                borderRadius: '12px',
                padding: '0.75rem 0.95rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', color: '#92400E', fontWeight: 700, fontSize: '0.85rem' }}>
                <AlertCircle size={16} />
                <span>Catatan Penting</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8125rem', color: '#78350F', lineHeight: 1.5 }}>
                <li>Sel-sel harus <strong>dirangkai seri</strong> agar arus (dan muatan) yang melalui setiap sel sama.</li>
                <li>Hukum ini membandingkan massa zat yang berbeda untuk jumlah muatan yang sama.</li>
              </ul>
            </div>
          </div>

          {/* Card: Contoh Soal 2 */}
          <div className="info-card" style={{ backgroundColor: '#F8FAFC', borderColor: '#CBD5E1' }}>
            <div className="info-card-header">
              <div className="info-card-icon-sq green">
                <HelpCircle size={20} />
              </div>
              <h3 className="info-card-title">Contoh Soal 2 (Faraday II — Sel Seri)</h3>
            </div>

            <p className="info-card-p" style={{ fontSize: '0.85rem' }}>
              Dua sel elektrolisis dirangkai seri. Sel pertama berisi larutan <strong>AgNO<sub>3</sub></strong> dan
              sel kedua berisi larutan <strong>CuSO<sub>4</sub></strong>. Jika di sel pertama diendapkan{' '}
              <strong>5,4 gram Ag</strong>, berapa gram Cu yang diendapkan di sel kedua? (Ar Ag = 108; Cu = 63,5)
            </p>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '0.85rem 1rem',
                fontSize: '0.825rem',
                color: '#334155',
                lineHeight: 1.55,
              }}
            >
              <strong style={{ color: '#1E1B4B' }}>Penyelesaian:</strong>
              <p style={{ margin: '0.3rem 0' }}>e Ag = 108 / 1 = 108</p>
              <p style={{ margin: '0.3rem 0' }}>e Cu = 63,5 / 2 = 31,75</p>
              <div
                style={{
                  backgroundColor: '#F1F5F9',
                  borderRadius: '8px',
                  padding: '0.55rem 0.75rem',
                  margin: '0.45rem 0',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  color: '#0F172A',
                  lineHeight: 1.55,
                }}
              >
                w Ag / w Cu = e Ag / e Cu
                <br />
                5,4 / w Cu = 108 / 31,75
                <br />
                w Cu = (5,4 &times; 31,75) / 108 = 1,59 gram
              </div>
              <p style={{ margin: '0.3rem 0 0 0', fontWeight: 700, color: '#15803D' }}>
                Jadi, massa Cu yang diendapkan adalah &plusmn; 1,59 gram.
              </p>
            </div>
          </div>

          {/* Card: Aplikasi Hukum Faraday pada Gas + Contoh Soal 3 */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq cyan">
                <Wind size={20} />
              </div>
              <h3 className="info-card-title">Aplikasi Hukum Faraday pada Gas</h3>
            </div>

            <p className="info-card-p" style={{ fontSize: '0.85rem' }}>
              Untuk zat berupa gas, volume dapat dihitung dari mol gas:
            </p>
            <div className="info-bullet-list" style={{ gap: '0.4rem' }}>
              <div className="info-bullet-item">
                <span className="info-bullet-dot" />
                <span><strong>Keadaan STP (0 &deg;C, 1 atm):</strong> V = mol &times; 22,4 L</span>
              </div>
              <div className="info-bullet-item">
                <span className="info-bullet-dot" />
                <span><strong>Keadaan RTP (25 &deg;C, 1 atm):</strong> V = mol &times; 24 L</span>
              </div>
              <div className="info-bullet-item">
                <span className="info-bullet-dot" />
                <span><strong>Keadaan tertentu:</strong> menggunakan PV = nRT</span>
              </div>
            </div>

            {/* Contoh Soal 3 */}
            <div
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '0.85rem 1rem',
                fontSize: '0.825rem',
                color: '#334155',
                lineHeight: 1.55,
              }}
            >
              <strong style={{ color: '#1E1B4B' }}>Contoh Soal 3:</strong>
              <p style={{ margin: '0.3rem 0' }}>
                Larutan <strong>CuSO<sub>4</sub></strong> dielektrolisis dengan elektrode inert menggunakan arus{' '}
                <strong>5 A</strong> selama <strong>965 detik</strong>. Hitung volume gas <strong>O<sub>2</sub></strong>{' '}
                yang dihasilkan di anode pada keadaan STP.
              </p>
              <strong style={{ color: '#1E1B4B' }}>Penyelesaian:</strong>
              <p style={{ margin: '0.25rem 0' }}>
                Reaksi anode: 2H<sub>2</sub>O &rarr; 4H<sup>+</sup> + O<sub>2</sub> + 4e<sup>-</sup>
              </p>
              <div
                style={{
                  backgroundColor: '#F1F5F9',
                  borderRadius: '8px',
                  padding: '0.55rem 0.75rem',
                  margin: '0.45rem 0',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  color: '#0F172A',
                  lineHeight: 1.55,
                }}
              >
                mol e⁻ = (i &times; t) / 96.500 = (5 &times; 965) / 96.500 = 0,05 mol
                <br />
                mol O<sub>2</sub> = 0,05 / 4 = 0,0125 mol
                <br />
                V = 0,0125 &times; 22,4 = 0,28 L
              </div>
              <p style={{ margin: '0.3rem 0 0 0', fontWeight: 700, color: '#0369A1' }}>
                Jadi, volume O<sub>2</sub> yang dihasilkan adalah 0,28 L (280 mL).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Tabel Perbandingan Hukum Faraday I dan II */}
      <div className="info-card">
        <div className="info-card-header">
          <div className="info-card-icon-sq purple">
            <Table size={20} />
          </div>
          <h3 className="info-card-title">Perbandingan Hukum Faraday I dan II</h3>
        </div>

        <div className="volta-table-container">
          <table className="volta-table">
            <thead>
              <tr>
                <th>Aspek</th>
                <th className="th-volta">Hukum Faraday I</th>
                <th className="th-elektro">Hukum Faraday II</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="td-aspect">Yang dibandingkan</span></td>
                <td>Massa zat dengan muatan listrik</td>
                <td>Massa berbagai zat dengan massa ekuivalennya</td>
              </tr>
              <tr>
                <td><span className="td-aspect">Hubungan</span></td>
                <td>w &prop; Q (i &times; t)</td>
                <td>w &prop; e (Ar/n) pada muatan sama</td>
              </tr>
              <tr>
                <td><span className="td-aspect">Jumlah sel</span></td>
                <td>Satu sel</td>
                <td>Dua sel atau lebih (seri)</td>
              </tr>
              <tr>
                <td><span className="td-aspect">Rumus</span></td>
                <td><code>w = (e &middot; i &middot; t) / 96.500</code></td>
                <td><code>w<sub>1</sub>/w<sub>2</sub> = e<sub>1</sub>/e<sub>2</sub></code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Ringkasan */}
      <div className="info-exercise-card">
        <div className="info-card-header">
          <div className="info-card-icon-sq purple">
            <ListChecks size={20} />
          </div>
          <h3 className="info-card-title">Ringkasan Hukum Faraday 1 dan 2</h3>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">1</div>
          <p className="exercise-text">
            <strong>Hukum Faraday I:</strong> massa zat yang terbentuk sebanding dengan muatan listrik (kuat arus &times; waktu).
          </p>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">2</div>
          <p className="exercise-text">
            <strong>Hukum Faraday II:</strong> pada muatan listrik yang sama, massa zat sebanding dengan massa ekuivalennya.
          </p>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">3</div>
          <p className="exercise-text">
            <strong>Tetapan Faraday:</strong> 1 F = 96.500 C/mol elektron.
          </p>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">4</div>
          <p className="exercise-text">
            <strong>Langkah umum penyelesaian soal:</strong> tulis reaksi di elektrode, tentukan <em>n</em>, hitung mol elektron, lalu hubungkan dengan mol atau massa zat.
          </p>
        </div>
      </div>

      {/* 6. Navigasi Bawah */}
      <div className="info-footer-nav">
        <button
          type="button"
          className="info-nav-btn secondary"
          onClick={onPrev}
        >
          <ArrowLeft size={16} />
          <span>Kembali ke 1.3</span>
        </button>

        <div className="info-page-indicator" title="Halaman 5">
          5
        </div>

        <button
          type="button"
          className="info-nav-btn primary"
          onClick={onNext}
        >
          <span>Lanjut ke 1.5 Penggunaan Sel Elektrolisis</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};


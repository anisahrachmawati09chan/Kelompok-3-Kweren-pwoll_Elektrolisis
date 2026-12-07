import React from 'react';
import {
  FlaskConical,
  Factory,
  Target,
  CheckCircle2,
  Hammer,
  Beaker,
  Gem,
  Zap,
  AlertCircle,
  ListChecks,
  ArrowLeft,
  ArrowRight,
  Layers,
  ShieldCheck,
} from 'lucide-react';

interface Subtopic15InfographicProps {
  onPrev: () => void;
  onNext: () => void;
}

export const Subtopic15Infographic: React.FC<Subtopic15InfographicProps> = ({ onPrev, onNext }) => {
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
            <div className="info-title-icon-bubble yellow">
              <Factory size={28} />
            </div>
            <div>
              <h1 className="info-main-title">1.5 Penggunaan Sel Elektrolisis dalam Industri</h1>
              <p className="info-main-subtitle">
                Materi Kimia – Elektrolisis • Metalurgi, Industri Bahan Kimia, dan Industri Kerajinan
              </p>
            </div>
          </div>

          {/* Ilustrasi Industri Elektrolisis SVG */}
          <div className="info-header-illustration" aria-hidden="true">
            <svg width="150" height="85" viewBox="0 0 150 85" fill="none">
              {/* Pabrik / Sel Industri */}
              <rect x="14" y="34" width="44" height="42" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
              <rect x="24" y="16" width="8" height="18" rx="2" fill="#F59E0B" />
              <rect x="40" y="22" width="8" height="12" rx="2" fill="#FBBF24" />
              <text x="36" y="58" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#92400E">Al / Cu</text>
              <text x="36" y="69" textAnchor="middle" fontSize="7" fill="#B45309">Metalurgi</text>

              {/* Panah Proses */}
              <path d="M62 54H86" stroke="#64748B" strokeWidth="2" strokeDasharray="3 2" />
              <path d="M83 50L88 54L83 58" fill="#64748B" />

              {/* Tangki Sel Diafragma / Elektroplating */}
              <rect x="92" y="26" width="46" height="50" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
              <line x1="115" y1="30" x2="115" y2="72" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="3 2" />
              <rect x="99" y="18" width="6" height="36" rx="1.5" fill="#475569" />
              <rect x="125" y="18" width="6" height="36" rx="1.5" fill="#EA580C" />
              <circle cx="102" cy="64" r="2.2" fill="#0EA5E9" />
              <circle cx="128" cy="62" r="2.2" fill="#10B981" />
              <text x="115" y="13" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0369A1">Cl₂ • NaOH • Ag</text>
            </svg>
          </div>
        </div>

        <div className="info-purple-divider" />
      </div>

      {/* 2. Pendahuluan & Tujuan Pembelajaran */}
      <div className="info-objective-card">
        <div className="info-objective-icon-sq orange">
          <Target size={26} />
        </div>
        <div className="info-objective-body">
          <h2 className="info-objective-title">Pendahuluan &amp; Tujuan Pembelajaran</h2>
          <p className="info-card-p" style={{ marginBottom: '0.65rem' }}>
            Sel elektrolisis banyak dimanfaatkan dalam industri, di antaranya pada{' '}
            <strong>industri metalurgi (pengolahan logam)</strong>, <strong>industri bahan kimia</strong>, dan{' '}
            <strong>industri kerajinan</strong>. Pada industri metalurgi, elektrolisis digunakan untuk memisahkan
            logam dari bijihnya.
          </p>
          <div className="info-objective-list">
            <div className="info-objective-item">
              <CheckCircle2 size={18} className="info-objective-check" />
              <span>Memahami proses Hall-Heroult untuk produksi aluminium dan pemurnian tembaga pada industri metalurgi.</span>
            </div>
            <div className="info-objective-item">
              <CheckCircle2 size={18} className="info-objective-check" />
              <span>Menjelaskan reaksi pada sel diafragma untuk pembuatan gas klor (Cl<sub>2</sub>) dan NaOH dari larutan NaCl pekat.</span>
            </div>
            <div className="info-objective-item">
              <CheckCircle2 size={18} className="info-objective-check" />
              <span>Menganalisis prinsip penyepuhan logam (vernikel, verkrom, pelapisan emas, dan perak) dalam industri kerajinan.</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Dua Kolom Utama: 1. Metalurgi (Kiri) & 2. Industri Bahan Kimia (Kanan) */}
      <div className="info-two-col">
        {/* KOLOM KIRI: 1. METALURGI */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq amber">
                <Hammer size={20} />
              </div>
              <h3 className="info-card-title">1. Metalurgi (Pengolahan &amp; Pemurnian Logam)</h3>
            </div>

            <p className="info-card-p">
              Proses pemisahan (pemurnian) logam dari bijih logam yang menggunakan proses elektrolisis, di antaranya sebagai berikut:
            </p>

            {/* a. Proses Hall-Heroult */}
            <div
              style={{
                backgroundColor: '#FFFBEB',
                border: '1.5px solid #FDE68A',
                borderRadius: '14px',
                padding: '0.95rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  style={{
                    backgroundColor: '#D97706',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    padding: '0.15rem 0.55rem',
                    borderRadius: '9999px',
                  }}
                >
                  1.a
                </span>
                <strong style={{ fontSize: '0.95rem', color: '#78350F' }}>Proses Hall-Heroult</strong>
              </div>
              <p className="info-card-p" style={{ fontSize: '0.86rem', color: '#451A03' }}>
                Aluminium diperoleh dari bijih bauksit dengan cara elektrolisis lelehan{' '}
                <strong>Al<sub>2</sub>O<sub>3</sub></strong> yang diperoleh dari bijih bauksit. Pada proses ini, lelehan{' '}
                <strong>Al<sub>2</sub>O<sub>3</sub></strong> yang dicampur dengan{' '}
                <strong>kriolit (Na<sub>3</sub>AlF<sub>6</sub>)</strong> dielektrolisis dengan menggunakan elektrode dari{' '}
                <strong>grafit</strong>.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.2rem' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    backgroundColor: '#FEF3C7',
                    color: '#92400E',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '8px',
                    border: '1px solid #FCD34D',
                  }}
                >
                  Bahan: Lelehan Al₂O₃ + Kriolit (Na₃AlF₆)
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    backgroundColor: '#FEF3C7',
                    color: '#92400E',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '8px',
                    border: '1px solid #FCD34D',
                  }}
                >
                  Elektrode: Grafit (C)
                </span>
              </div>
            </div>

            {/* b. Pemurnian Tembaga */}
            <div
              style={{
                backgroundColor: '#FFF7ED',
                border: '1.5px solid #FED7AA',
                borderRadius: '14px',
                padding: '0.95rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  style={{
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    padding: '0.15rem 0.55rem',
                    borderRadius: '9999px',
                  }}
                >
                  1.b
                </span>
                <strong style={{ fontSize: '0.95rem', color: '#7C2D12' }}>Pemurnian Tembaga</strong>
              </div>
              <p className="info-card-p" style={{ fontSize: '0.86rem', color: '#431407' }}>
                Proses pengambilan tembaga dari bijih tembaga mula-mula dilakukan dengan reduksi. Akan tetapi, tembaga
                yang dihasilkan belum murni. Pemurnian tembaga tersebut dilakukan dengan elektrolisis larutan{' '}
                <strong>CuSO<sub>4</sub></strong>:
              </p>

              <div className="info-bullet-list" style={{ gap: '0.5rem' }}>
                <div className="info-bullet-item">
                  <div className="info-bullet-dot" style={{ backgroundColor: '#EA580C' }} />
                  <span>
                    <strong>Anode (+):</strong> Logam tembaga yang <strong>tidak murni</strong>. Di anode, tembaga tidak
                    murni mengalami oksidasi dan larut sebagai ion <strong>Cu<sup>2+</sup></strong>.
                  </span>
                </div>
                <div className="info-bullet-item">
                  <div className="info-bullet-dot" style={{ backgroundColor: '#0284C7' }} />
                  <span>
                    <strong>Katode (-):</strong> Logam tembaga <strong>murni</strong>. Ion <strong>Cu<sup>2+</sup></strong>{' '}
                    bergerak menuju katode dan mengendap sebagai logam tembaga murni.
                  </span>
                </div>
              </div>

              {/* Skema Mini Pemurnian Cu */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #FDBA74',
                  borderRadius: '12px',
                  padding: '0.65rem',
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <svg width="280" height="105" viewBox="0 0 280 105" fill="none" style={{ maxWidth: '100%', height: 'auto' }}>
                  <rect x="20" y="25" width="240" height="70" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
                  <text x="140" y="86" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0369A1">
                    Larutan Elektrolit CuSO₄(aq)
                  </text>
                  {/* Anode Cu tidak murni */}
                  <rect x="55" y="12" width="22" height="58" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="1.5" />
                  <text x="66" y="9" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#9A3412">
                    Anode (+) Cu Kotor
                  </text>
                  {/* Katode Cu murni */}
                  <rect x="203" y="12" width="22" height="58" rx="3" fill="#EA580C" stroke="#9A3412" strokeWidth="1.5" />
                  <text x="214" y="9" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0369A1">
                    Katode (-) Cu Murni
                  </text>
                  {/* Migrasi Cu2+ */}
                  <circle cx="122" cy="52" r="11" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
                  <text x="122" y="55" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0C4A6E">Cu²⁺</text>
                  <path d="M138 52H185" stroke="#0284C7" strokeWidth="2" strokeDasharray="3 2" />
                  <path d="M182 48L189 52L182 56" fill="#0284C7" />
                  <text x="160" y="42" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0369A1">Mengendap</text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN: 2. INDUSTRI BAHAN KIMIA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq cyan">
                <Beaker size={20} />
              </div>
              <h3 className="info-card-title">2. Industri Bahan Kimia (Sel Diafragma)</h3>
            </div>

            <p className="info-card-p">
              Pembuatan bahan-bahan kimia tertentu, misalnya <strong>gas klor (Cl<sub>2</sub>)</strong> dan{' '}
              <strong>NaOH</strong>, dilakukan dengan cara elektrolisis. Cara ini dinilai lebih ekonomis dibandingkan
              menggunakan proses reaksi kimia biasa.
            </p>

            <p className="info-card-p">
              Pembuatan gas klor dan NaOH dilakukan dengan elektrolisis <strong>larutan NaCl pekat</strong> yang diperoleh
              dari pemekatan air laut sehingga bahan baku mudah dan murah didapat. Proses ini menggunakan sel elektrolisis
              yang diberi diafragma untuk <strong>mencegah bereaksinya gas klor dan NaOH yang dihasilkan</strong>, sehingga
              dikenal sebagai <span className="highlight-yellow">sel diafragma</span>.
            </p>

            {/* Reaksi Kimia Sel Diafragma */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="reaction-row-card blue-tint">
                <div className="reaction-label-area">
                  <span className="reaction-label-bold">Ionisasi</span>
                  <span className="reaction-label-sub">Larutan NaCl pekat</span>
                </div>
                <div className="reaction-equation-pill">NaCl(aq) &rarr; Na⁺(aq) + Cl⁻(aq)</div>
              </div>

              <div className="reaction-row-card">
                <div className="reaction-label-area">
                  <span className="reaction-label-bold">Anode (+)</span>
                  <span className="reaction-label-sub">Oksidasi ion klorida</span>
                </div>
                <div className="reaction-equation-pill">2Cl⁻(aq) &rarr; Cl₂(g) + 2e⁻</div>
              </div>

              <div className="reaction-row-card">
                <div className="reaction-label-area">
                  <span className="reaction-label-bold">Katode (-)</span>
                  <span className="reaction-label-sub">Reduksi molekul air</span>
                </div>
                <div className="reaction-equation-pill">2H₂O(l) + 2e⁻ &rarr; H₂(g) + 2OH⁻(aq)</div>
              </div>

              <div className="reaction-overall-box">
                <div className="reaction-overall-title">
                  <Zap size={15} />
                  <span>Reaksi Sel Keseluruhan</span>
                </div>
                <div className="reaction-overall-pill" style={{ fontSize: '0.88rem' }}>
                  2Cl⁻(aq) + 2H₂O(l) &rarr; Cl₂(g) + H₂(g) + 2OH⁻(aq)
                </div>
              </div>
            </div>

            <div className="info-subconcept-box cyan">
              <div className="subconcept-icon-wrap">
                <Layers size={18} />
              </div>
              <div className="subconcept-text" style={{ fontWeight: 500 }}>
                Ion <strong>OH<sup>-</sup></strong> bereaksi dengan ion <strong>Na<sup>+</sup></strong> menghasilkan{' '}
                <strong>NaOH</strong> yang selanjutnya dapat dikristalkan. Jadi, pada proses ini dihasilkan{' '}
                <strong>gas klor (Cl<sub>2</sub>) di anode</strong>, <strong>gas H<sub>2</sub> di katode</strong>, serta{' '}
                <strong>NaOH</strong>.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bagian Penuh: 3. Industri Kerajinan & Diagram Proses Penyepuhan Logam */}
      <div className="info-card">
        <div className="info-card-header">
          <div className="info-card-icon-sq purple">
            <Gem size={20} />
          </div>
          <h3 className="info-card-title">3. Industri Kerajinan (Penyepuhan, Vernikel, dan Verkrom)</h3>
        </div>

        <div className="info-two-col" style={{ alignItems: 'start' }}>
          {/* Penjelasan Teks Industri Kerajinan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <p className="info-card-p">
              Industri kerajinan dari logam, misalnya perhiasan dan alat-alat rumah tangga, banyak memanfaatkan proses
              elektrolisis melalui <strong>penyepuhan</strong>, <strong>vernikel</strong>, dan <strong>verkrom</strong>.
              Penyepuhan dilakukan untuk <strong>meningkatkan nilai jual barang kerajinan</strong>.
            </p>

            {/* Contoh 1: Verkrom */}
            <div className="info-subconcept-box orange" style={{ alignItems: 'flex-start' }}>
              <div className="subconcept-icon-wrap" style={{ marginTop: '2px' }}>
                <ShieldCheck size={18} />
              </div>
              <div className="subconcept-text" style={{ fontWeight: 500 }}>
                <strong style={{ display: 'block', marginBottom: '0.2rem' }}>Contoh Verkrom (Pelapisan Kromium):</strong>
                Kursi lipat yang terbuat dari logam besi disepuh dengan logam kromium melalui elektrolisis{' '}
                <strong>Cr<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub></strong> dengan <strong>anode dari logam kromium</strong>{' '}
                dan <strong>katode dari logam yang akan dilapisi kromium</strong>. Cara ini dikenal dengan{' '}
                <em>verkrom</em>.
              </div>
            </div>

            {/* Contoh 2: Pelapisan Emas */}
            <div
              style={{
                backgroundColor: '#FEFCE8',
                border: '1.5px solid #FEF08A',
                borderRadius: '14px',
                padding: '0.9rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <strong style={{ fontSize: '0.9rem', color: '#854D0E' }}>
                Pelapisan Emas pada Perhiasan:
              </strong>
              <p className="info-card-p" style={{ fontSize: '0.85rem', color: '#713F12' }}>
                Perhiasan yang akan dilapisi (disepuh) diletakkan pada <strong>katode</strong> dan logam emas yang
                digunakan untuk menyepuh diletakkan di <strong>anode</strong>. Elektrolitnya merupakan larutan yang
                mengandung ion <strong>Au<sup>3+</sup></strong>.
              </p>

              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #FDE047',
                  borderRadius: '10px',
                  padding: '0.65rem 0.8rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.55rem',
                  fontSize: '0.8125rem',
                  color: '#78350F',
                  lineHeight: 1.45,
                }}
              >
                <AlertCircle size={17} style={{ flexShrink: 0, color: '#D97706', marginTop: '2px' }} />
                <span>
                  Larutan <strong>Au<sup>3+</sup></strong> harus dibuat dengan <strong>konsentrasi sekecil-kecilnya</strong>{' '}
                  dan menggunakan <strong>arus listrik sekecil-kecilnya</strong> agar proses penempelannya sempurna. Jika
                  penempelannya terlalu cepat, proses kristalisasinya tidak sempurna sehingga menjadi hitam (tidak mengilap).
                  Oleh karena itu, garam <strong>Au<sup>3+</sup></strong> ditambah apotas (
                  <strong>K<sub>2</sub>CO<sub>3</sub>&middot;KCN</strong>) untuk membentuk ion kompleks{' '}
                  <strong>[Au(CN)<sub>6</sub>]<sup>3-</sup></strong>.
                </span>
              </div>
            </div>
          </div>

          {/* Diagram Proses Penyepuhan Logam (Sesuai Gambar 2.17) */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              border: '1.5px solid #CBD5E1',
              borderRadius: '16px',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span
              style={{
                fontSize: '0.82rem',
                fontWeight: 800,
                color: '#1E1B4B',
                backgroundColor: '#E0E7FF',
                padding: '0.3rem 0.85rem',
                borderRadius: '9999px',
              }}
            >
              Diagram Proses Penyepuhan Logam (Perak pada Garpu)
            </span>

            <svg width="340" height="255" viewBox="0 0 340 255" fill="none" style={{ maxWidth: '100%', height: 'auto' }}>
              {/* Aliran Elektron */}
              <text x="175" y="14" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1E293B">
                Aliran elektron
              </text>
              <path d="M148 22H200" stroke="#0F172A" strokeWidth="1.8" />
              <path d="M196 18L204 22L196 26" fill="#0F172A" />

              {/* Sumber Listrik */}
              <text x="175" y="37" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#334155">
                Sumber listrik
              </text>
              <rect x="148" y="42" width="54" height="18" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.6" />
              <line x1="175" y1="42" x2="175" y2="60" stroke="#334155" strokeWidth="1.4" />
              <text x="161" y="55" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#DC2626">+</text>
              <text x="189" y="55" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0284C7">-</text>

              {/* Kabel Anode (Kiri) & Katode (Kanan) */}
              <path d="M148 51H116V118" stroke="#334155" strokeWidth="1.8" />
              <path d="M202 51H235V120" stroke="#334155" strokeWidth="1.8" />

              {/* Label Anode Ag & Katode Garpu */}
              <text x="90" y="68" textAnchor="end" fontSize="10" fontWeight="bold" fill="#1E293B">
                Anode Ag
              </text>
              <text x="245" y="62" textAnchor="start" fontSize="10" fontWeight="bold" fill="#1E293B">
                Katode
              </text>
              <text x="245" y="75" textAnchor="start" fontSize="10" fontWeight="bold" fill="#1E293B">
                garpu
              </text>

              {/* Wadah Gelas Kimia */}
              <path
                d="M90 92V208C90 214 95 218 102 218H252C259 218 264 214 264 208V92"
                stroke="#334155"
                strokeWidth="2.2"
                fill="none"
              />
              {/* Larutan Elektrolit */}
              <path
                d="M92 108H262V207C262 212 258 216 251 216H103C96 216 92 212 92 207V108Z"
                fill="#E2E8F0"
                opacity="0.7"
              />

              {/* Batang Anode Ag */}
              <rect x="108" y="118" width="16" height="58" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />

              {/* Katode Garpu */}
              <g transform="translate(215, 118) rotate(22)">
                {/* Gagang garpu */}
                <rect x="14" y="0" width="5" height="32" rx="2" fill="#CBD5E1" stroke="#334155" strokeWidth="1.4" />
                {/* Kepala & Gigi Garpu */}
                <rect x="6" y="31" width="21" height="8" rx="2" fill="#CBD5E1" stroke="#334155" strokeWidth="1.4" />
                <rect x="6" y="39" width="3.5" height="19" rx="1" fill="#CBD5E1" stroke="#334155" strokeWidth="1.2" />
                <rect x="11.8" y="39" width="3.5" height="19" rx="1" fill="#CBD5E1" stroke="#334155" strokeWidth="1.2" />
                <rect x="17.6" y="39" width="3.5" height="19" rx="1" fill="#CBD5E1" stroke="#334155" strokeWidth="1.2" />
                <rect x="23.4" y="39" width="3.5" height="19" rx="1" fill="#CBD5E1" stroke="#334155" strokeWidth="1.2" />
              </g>

              {/* Garis penunjuk & label */}
              <line x1="78" y1="158" x2="108" y2="158" stroke="#475569" strokeWidth="1.2" />
              <text x="74" y="161" textAnchor="end" fontSize="9.5" fontWeight="600" fill="#334155">
                Ag akan melarut
              </text>

              <line x1="78" y1="200" x2="100" y2="200" stroke="#475569" strokeWidth="1.2" />
              <text x="74" y="203" textAnchor="end" fontSize="9.5" fontWeight="600" fill="#334155">
                Perak sianida
              </text>

              <text x="166" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">
                Larutan
              </text>
              <text x="166" y="189" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">
                elektrolit
              </text>
              <line x1="166" y1="193" x2="166" y2="206" stroke="#475569" strokeWidth="1.2" />

              <line x1="215" y1="184" x2="215" y2="226" stroke="#475569" strokeWidth="1.2" />
              <text x="215" y="239" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E293B">
                Lapisan Ag pada garpu
              </text>
            </svg>

            <p style={{ margin: 0, fontSize: '0.8rem', color: '#475569', textAlign: 'center', lineHeight: 1.45 }}>
              <strong>Prinsip:</strong> Benda yang dilapisi (garpu) ditempatkan di <strong>katode (-)</strong> dan logam
              pelapis (Ag) ditempatkan di <strong>anode (+)</strong> dalam larutan elektrolit perak sianida.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Ringkasan Poin Penting */}
      <div className="info-exercise-card">
        <div className="info-card-header">
          <div className="info-card-icon-sq purple">
            <ListChecks size={20} />
          </div>
          <h3 className="info-card-title">Ringkasan Penggunaan Sel Elektrolisis dalam Industri</h3>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">1</div>
          <p className="exercise-text">
            <strong>Metalurgi — Proses Hall-Heroult:</strong> Produksi aluminium melalui elektrolisis lelehan Al<sub>2</sub>O<sub>3</sub> yang dicampur kriolit (Na<sub>3</sub>AlF<sub>6</sub>) dengan elektrode grafit.
          </p>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">2</div>
          <p className="exercise-text">
            <strong>Metalurgi — Pemurnian Tembaga:</strong> Elektrolisis larutan CuSO<sub>4</sub> menggunakan tembaga tidak murni sebagai anode (+) dan tembaga murni sebagai katode (-).
          </p>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">3</div>
          <p className="exercise-text">
            <strong>Industri Bahan Kimia — Sel Diafragma:</strong> Elektrolisis larutan NaCl pekat menghasilkan gas Cl<sub>2</sub> (anode), gas H<sub>2</sub> (katode), serta NaOH.
          </p>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">4</div>
          <p className="exercise-text">
            <strong>Industri Kerajinan — Penyepuhan:</strong> Objek yang dilapisi dipasang sebagai katode dan logam pelapis sebagai anode; pada pelapisan emas diperlukan konsentrasi ion Au<sup>3+</sup> dan arus listrik sekecil-kecilnya agar mengilap sempurna.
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
          <span>Kembali ke 1.4</span>
        </button>

        <div className="info-page-indicator" title="Halaman 6">
          6
        </div>

        <button
          type="button"
          className="info-nav-btn primary"
          onClick={onNext}
        >
          <span>Mulai Kuis (1.6 Cek Pemahaman)</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};


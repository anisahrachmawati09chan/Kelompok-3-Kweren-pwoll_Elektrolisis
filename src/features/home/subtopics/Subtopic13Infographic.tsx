import React from 'react';
import {
  FlaskConical,
  Atom,
  Target,
  CheckCircle2,
  Lightbulb,
  Settings,
  Battery,
  Plus,
  Minus,
  Cable,
  Tag,
  ArrowLeft,
  ArrowRight,
  PlayCircle,
} from 'lucide-react';
import { ElectrolysisVideoPlayer } from '../../../components/chemistry/ElectrolysisVideoPlayer';

interface Subtopic13InfographicProps {
  onPrev: () => void;
  onNext: () => void;
}

export const Subtopic13Infographic: React.FC<Subtopic13InfographicProps> = ({ onPrev, onNext }) => {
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
            <div className="info-title-icon-bubble purple">
              <Atom size={28} />
            </div>
            <div>
              <h1 className="info-main-title">1.3 Komponen Sel Elektrolisis</h1>
              <p className="info-main-subtitle">Sumber DC, Katode, Anode, dan Cairan Elektrolit</p>
            </div>
          </div>

          {/* Molekul / Atom Network SVG */}
          <div className="info-header-illustration" aria-hidden="true">
            <svg width="140" height="75" viewBox="0 0 140 75" fill="none">
              <line x1="30" y1="35" x2="70" y2="20" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="70" y1="20" x2="110" y2="40" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="70" y1="20" x2="65" y2="60" stroke="#38BDF8" strokeWidth="2.5" />
              <circle cx="30" cy="35" r="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <circle cx="70" cy="20" r="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
              <circle cx="110" cy="40" r="9" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <circle cx="65" cy="60" r="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            </svg>
          </div>
        </div>

        <div className="info-purple-divider" />
      </div>

      {/* 2. Tujuan Pembelajaran Card */}
      <div className="info-objective-card">
        <div className="info-objective-icon-sq green">
          <Target size={26} />
        </div>
        <div className="info-objective-body">
          <h2 className="info-objective-title">Tujuan Pembelajaran</h2>
          <p className="info-card-p" style={{ fontSize: '0.925rem', color: '#334155' }}>
            Mengidentifikasi bagian-bagian sel elektrolisis dan menjelaskan fungsi dari setiap komponen.
          </p>
        </div>
      </div>

      {/* 2.5 Video Animasi Pembelajaran Interaktif */}
      <div className="info-card" style={{ borderColor: '#a5b4fc', boxShadow: '0 4px 20px rgba(99, 102, 241, 0.08)' }}>
        <div className="info-card-header" style={{ marginBottom: '0.25rem' }}>
          <div className="info-card-icon-sq purple">
            <PlayCircle size={20} />
          </div>
          <div>
            <h3 className="info-card-title">Video Animasi: Prinsip Kerja Sel Elektrolisis</h3>
            <p style={{ margin: 0, fontSize: '0.825rem', color: '#64748b' }}>
              Simulasi interaktif dengan narasi terpandu: amati pompa elektron dari baterai, ion Cu²⁺ menuju katode, dan pelepasan gelembung O₂ di anode.
            </p>
          </div>
        </div>

        <ElectrolysisVideoPlayer />
      </div>

      {/* 3. Dua Kolom Utama */}
      <div className="info-two-col">
        {/* Kolom Kiri */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Card: Diagram Sel Elektrolisis Sederhana */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq cyan">
                <FlaskConical size={20} />
              </div>
              <h3 className="info-card-title">Diagram Sel Elektrolisis Sederhana</h3>
            </div>

            {/* Skema Visual Lengkap SVG Sesuai Gambar 4 */}
            <div style={{ display: 'flex', justifyContent: 'center', padding: '0.5rem 0' }}>
              <svg width="340" height="260" viewBox="0 0 340 260" fill="none" style={{ maxWidth: '100%', height: 'auto' }}>
                {/* 1. Kotak DC Power Supply */}
                <rect x="95" y="15" width="150" height="42" rx="8" fill="#F1F5F9" stroke="#475569" strokeWidth="2" />
                <text x="170" y="32" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0F172A">Sumber Arus DC</text>
                <text x="170" y="45" textAnchor="middle" fontSize="9" fill="#64748B">(DC Power Supply)</text>

                {/* Tombol Kutub DC */}
                <circle cx="115" cy="36" r="8" fill="#0284C7" />
                <text x="115" y="40" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFFFF">-</text>
                <circle cx="225" cy="36" r="8" fill="#E11D48" />
                <text x="225" y="40" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFFFF">+</text>

                {/* 2. Kawat Luar & Panah Elektron */}
                <path d="M107 36H55V145" stroke="#334155" strokeWidth="2.5" fill="none" />
                <path d="M233 36H285V145" stroke="#334155" strokeWidth="2.5" fill="none" />

                {/* Aliran Elektron Kiri */}
                <text x="55" y="12" textAnchor="middle" fontSize="8" fill="#475569">Aliran elektron</text>
                <text x="55" y="22" textAnchor="middle" fontSize="8" fill="#64748B">(di rangkaian luar)</text>
                <path d="M95 30H45" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="3 3" />
                <polygon points="40,30 46,27 46,33" fill="#8B5CF6" />
                <circle cx="68" cy="30" r="7" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1" />
                <text x="68" y="33" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#5B21B6">e⁻</text>

                {/* Aliran Elektron Kanan */}
                <text x="285" y="12" textAnchor="middle" fontSize="8" fill="#475569">Aliran elektron</text>
                <text x="285" y="22" textAnchor="middle" fontSize="8" fill="#64748B">(di rangkaian luar)</text>
                <path d="M255 30H305" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="3 3" />
                <polygon points="310,30 304,27 304,33" fill="#8B5CF6" />
                <circle cx="280" cy="30" r="7" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1" />
                <text x="280" y="33" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#5B21B6">e⁻</text>

                {/* 3. Bejana / Wadah Gelas */}
                <path d="M60 115C60 110 65 110 70 110H270C275 110 280 110 280 115V220C280 232 270 242 258 242H82C70 242 60 232 60 220Z" fill="#F0F9FF" stroke="#38BDF8" strokeWidth="2" />

                {/* Cairan Elektrolit */}
                <path d="M62 135H278V220C278 230 270 240 258 240H82C70 240 62 230 62 220Z" fill="#BAE6FD" opacity="0.45" />

                {/* 4. Elektroda Katode (-) Kiri */}
                <rect x="75" y="125" width="18" height="90" rx="3" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
                {/* 5. Elektroda Anode (+) Kanan */}
                <rect x="247" y="125" width="18" height="90" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />

                {/* Label Katode Kiri */}
                <rect x="5" y="122" width="65" height="34" rx="6" fill="#F8FAFC" stroke="#0284C7" strokeWidth="1" />
                <text x="37" y="135" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0369A1">Katode (-)</text>
                <text x="37" y="148" textAnchor="middle" fontSize="8" fill="#64748B">(terjadi reduksi)</text>

                {/* Label Anode Kanan */}
                <rect x="270" y="122" width="65" height="34" rx="6" fill="#F8FAFC" stroke="#E11D48" strokeWidth="1" />
                <text x="302" y="135" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#BE123C">Anode (+)</text>
                <text x="302" y="148" textAnchor="middle" fontSize="8" fill="#64748B">(terjadi oksidasi)</text>

                {/* Kation M+ bergerak ke Katode */}
                <text x="135" y="140" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0369A1">Kation</text>
                <text x="135" y="150" textAnchor="middle" fontSize="7.5" fill="#0284C7">(bergerak ke katode)</text>
                <circle cx="145" cy="165" r="11" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
                <text x="145" y="169" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#FFFFFF">M⁺</text>
                <path d="M130 165H102" stroke="#0284C7" strokeWidth="2" />
                <polygon points="98,165 104,162 104,168" fill="#0284C7" />

                {/* Anion X- bergerak ke Anode */}
                <text x="205" y="185" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#BE123C">Anion</text>
                <text x="205" y="195" textAnchor="middle" fontSize="7.5" fill="#E11D48">(bergerak ke anode)</text>
                <circle cx="195" cy="172" r="11" fill="#F472B6" stroke="#DB2777" strokeWidth="1.5" />
                <text x="195" y="176" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#FFFFFF">X⁻</text>
                <path d="M210 172H238" stroke="#DB2777" strokeWidth="2" />
                <polygon points="242,172 236,169 236,175" fill="#DB2777" />

                {/* Label Bawah Wadah */}
                <text x="170" y="248" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0369A1">Larutan/lelehan elektrolit</text>
                <text x="170" y="257" textAnchor="middle" fontSize="7.5" fill="#64748B">(mengandung ion-ion)</text>
              </svg>
            </div>
          </div>

          {/* Card: Konsep Penting */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq cyan">
                <Lightbulb size={20} />
              </div>
              <h3 className="info-card-title">Konsep Penting</h3>
            </div>

            <div className="info-objective-list">
              <div className="info-objective-item">
                <CheckCircle2 size={18} className="info-objective-check" />
                <span>
                  Di <strong>katode (-)</strong> terjadi <strong>reduksi</strong>, yaitu penerimaan elektron.
                </span>
              </div>
              <div className="info-objective-item">
                <CheckCircle2 size={18} className="info-objective-check" />
                <span>
                  Di <strong>anode (+)</strong> terjadi <strong>oksidasi</strong>, yaitu pelepasan elektron.
                </span>
              </div>
              <div className="info-objective-item">
                <CheckCircle2 size={18} className="info-objective-check" />
                <span>
                  <strong>Ion-ion bergerak</strong> di dalam larutan (kation ke katode dan anion ke anode),
                  sedangkan <strong>elektron bergerak</strong> di rangkaian luar (melalui kabel).
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Card: Fungsi Tiap Komponen */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq cyan">
                <Settings size={20} />
              </div>
              <h3 className="info-card-title">Fungsi Tiap Komponen</h3>
            </div>

            <div className="components-spec-list">
              {/* 1. Sumber Arus DC */}
              <div className="component-item-row">
                <div className="component-item-icon-sq purple">
                  <Battery size={20} />
                </div>
                <div className="component-item-text">
                  <h5>Sumber arus DC</h5>
                  <p>
                    Memberikan beda potensial (tegangan) searah untuk memaksa terjadinya reaksi redoks yang tidak spontan.
                  </p>
                </div>
              </div>

              {/* 2. Anode (+) */}
              <div className="component-item-row">
                <div className="component-item-icon-sq red">
                  <Plus size={20} />
                </div>
                <div className="component-item-text">
                  <h5>Anode (+)</h5>
                  <p>
                    Elektroda tempat terjadinya oksidasi (menerima anion dari larutan).
                  </p>
                </div>
              </div>

              {/* 3. Katode (-) */}
              <div className="component-item-row">
                <div className="component-item-icon-sq blue">
                  <Minus size={20} />
                </div>
                <div className="component-item-text">
                  <h5>Katode (-)</h5>
                  <p>
                    Elektroda tempat terjadinya reduksi (menerima kation dari larutan).
                  </p>
                </div>
              </div>

              {/* 4. Larutan/lelehan Elektrolit */}
              <div className="component-item-row">
                <div className="component-item-icon-sq cyan">
                  <FlaskConical size={20} />
                </div>
                <div className="component-item-text">
                  <h5>Larutan/lelehan elektrolit</h5>
                  <p>
                    Medium yang menghantarkan arus listrik karena mengandung ion-ion bebas (kation dan anion) yang dapat bergerak.
                  </p>
                </div>
              </div>

              {/* 5. Kabel Penghantar */}
              <div className="component-item-row">
                <div className="component-item-icon-sq yellow">
                  <Cable size={20} />
                </div>
                <div className="component-item-text">
                  <h5>Kabel penghantar</h5>
                  <p>
                    Menghubungkan sumber arus DC dengan kedua elektroda dan menjadi jalur aliran elektron di rangkaian luar.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card: Catatan Mnemonik KRAO */}
          <div className="info-card" style={{ backgroundColor: '#FFFBEB', borderColor: '#FDE68A' }}>
            <div className="info-card-header">
              <div className="info-card-icon-sq amber">
                <Tag size={18} />
              </div>
              <h3 className="info-card-title" style={{ color: '#92400E' }}>Catatan</h3>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{
                backgroundColor: '#1E1B4B',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '1.05rem',
                padding: '0.4rem 1rem',
                borderRadius: '10px',
                letterSpacing: '0.05em',
              }}>
                KRAO
              </div>
              <div style={{ fontSize: '0.875rem', color: '#78350F', lineHeight: 1.45, flex: 1 }}>
                Ingat urutan pada sel elektrolisis:<br />
                <strong>KRAO = Katode (Reduksi), Anode (Oksidasi).</strong>
              </div>
            </div>
          </div>

          {/* Card: Contoh Praktis */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq cyan">
                <FlaskConical size={20} />
              </div>
              <h3 className="info-card-title">Contoh Praktis</h3>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <strong style={{ fontSize: '0.875rem', color: '#1E1B4B' }}>
                  Elektrolisis larutan CuSO<sub>4</sub> (dengan elektroda inert)
                </strong>

                <div style={{ fontSize: '0.8125rem', color: '#334155', lineHeight: 1.45 }}>
                  <p style={{ margin: '0 0 0.35rem 0' }}>
                    &bull; <strong>Di katode (-):</strong> Cu<sup>2+</sup> + 2e<sup>-</sup> &rarr; Cu(s)<br />
                    <span style={{ color: '#64748B' }}>
                      Ion Cu<sup>2+</sup> mengalami reduksi menjadi logam Cu (terbentuk endapan tembaga di katode).
                    </span>
                  </p>
                  <p style={{ margin: 0 }}>
                    &bull; <strong>Di anode (+):</strong> 2H<sub>2</sub>O(l) &rarr; O<sub>2</sub>(g) + 4H<sup>+</sup> + 4e<sup>-</sup><br />
                    <span style={{ color: '#64748B' }}>
                      Air teroksidasi menghasilkan gas O<sub>2</sub> (gelembung di anode).
                    </span>
                  </p>
                </div>
              </div>

              {/* Mini Graphic Beaker CuSO4 */}
              <div aria-hidden="true" style={{ flexShrink: 0 }}>
                <svg width="70" height="85" viewBox="0 0 70 85" fill="none">
                  <rect x="5" y="15" width="60" height="65" rx="6" fill="#DBEAFE" stroke="#38BDF8" strokeWidth="1.5" />
                  <rect x="8" y="28" width="54" height="50" rx="4" fill="#93C5FD" opacity="0.6" />
                  {/* Katode Tembaga Orange */}
                  <rect x="18" y="8" width="6" height="65" rx="1.5" fill="#F97316" />
                  {/* Anode Gelembung */}
                  <rect x="46" y="8" width="6" height="65" rx="1.5" fill="#94A3B8" />
                  <circle cx="49" cy="45" r="2.5" fill="#FFFFFF" />
                  <circle cx="50" cy="58" r="1.5" fill="#FFFFFF" />
                  <circle cx="47" cy="68" r="2" fill="#FFFFFF" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Navigasi Bawah */}
      <div className="info-footer-nav">
        <button
          type="button"
          className="info-nav-btn secondary"
          onClick={onPrev}
        >
          <ArrowLeft size={16} />
          <span>Kembali ke 1.2</span>
        </button>

        <div className="info-page-indicator" title="Halaman 4">
          4
        </div>

        <button
          type="button"
          className="info-nav-btn primary"
          onClick={onNext}
        >
          <span>Lanjut ke 1.4 Hukum Faraday</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

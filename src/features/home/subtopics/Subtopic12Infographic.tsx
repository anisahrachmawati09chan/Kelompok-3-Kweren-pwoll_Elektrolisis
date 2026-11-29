import React from 'react';
import {
  FlaskConical,
  Scale,
  Target,
  BookOpen,
  BarChart2,
  Zap,
  MinusCircle,
  PlusCircle,
  ArrowLeftRight,
  Box,
  Lightbulb,
  Settings,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

interface Subtopic12InfographicProps {
  onPrev: () => void;
  onNext: () => void;
}

export const Subtopic12Infographic: React.FC<Subtopic12InfographicProps> = ({ onPrev, onNext }) => {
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
              <Scale size={28} />
            </div>
            <div>
              <h1 className="info-main-title">1.2 Volta vs Elektrolisis</h1>
              <p className="info-main-subtitle">Komparasi Spontanitas &amp; Kutub</p>
            </div>
          </div>

          {/* Ilustrasi Sel Komparasi SVG */}
          <div className="info-header-illustration" aria-hidden="true">
            <svg width="150" height="85" viewBox="0 0 150 85" fill="none">
              {/* Bejana Elektrolisis */}
              <rect x="35" y="32" width="80" height="46" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              {/* Batang Elektroda */}
              <rect x="48" y="24" width="8" height="42" rx="2" fill="#818CF8" />
              <rect x="94" y="24" width="8" height="42" rx="2" fill="#F472B6" />
              {/* Kutub - and + */}
              <circle cx="52" cy="45" r="5" fill="#3B82F6" />
              <text x="52" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">-</text>
              <circle cx="98" cy="45" r="5" fill="#EF4444" />
              <text x="98" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">+</text>
              {/* Sumber Listrik Atas */}
              <path d="M52 24V14H98V24" stroke="#475569" strokeWidth="2" />
              <rect x="68" y="8" width="14" height="12" rx="2" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1.5" />
              <path d="M75 10L72 15H78L75 20" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className="info-purple-divider" />
      </div>

      {/* 2. Tujuan Pembelajaran Card */}
      <div className="info-objective-card">
        <div className="info-objective-icon-sq orange">
          <Target size={26} />
        </div>
        <div className="info-objective-body">
          <h2 className="info-objective-title">Tujuan Pembelajaran</h2>
          <p className="info-card-p" style={{ fontSize: '0.925rem', color: '#334155' }}>
            Peserta didik dapat membandingkan sel Volta dan sel elektrolisis berdasarkan spontanitas reaksi,
            sumber energi, dan polaritas elektroda (kutub).
          </p>
        </div>
      </div>

      {/* 3. Pengertian Singkat Card */}
      <div className="info-card">
        <div className="info-card-header">
          <div className="info-card-icon-sq purple">
            <BookOpen size={20} />
          </div>
          <h3 className="info-card-title">Pengertian Singkat</h3>
        </div>
        <p className="info-card-p">
          <strong>Sel Volta</strong> adalah sel elektrokimia yang menghasilkan energi listrik dari reaksi redoks spontan,
          sedangkan <strong>sel elektrolisis</strong> adalah sel elektrokimia yang menjalankan reaksi redoks tidak spontan
          dengan bantuan sumber arus searah (DC) dari luar.
        </p>
      </div>

      {/* 4. Tabel Perbandingan Sel Volta dan Sel Elektrolisis */}
      <div className="info-card" style={{ padding: '1rem' }}>
        <div className="info-card-header" style={{ padding: '0.25rem 0.5rem 0.5rem' }}>
          <div className="info-card-icon-sq purple">
            <BarChart2 size={20} />
          </div>
          <h3 className="info-card-title">Perbandingan Sel Volta dan Sel Elektrolisis</h3>
        </div>

        <div className="volta-table-container">
          <table className="volta-table">
            <thead>
              <tr>
                <th style={{ width: '28%' }}>Aspek</th>
                <th className="th-volta" style={{ width: '36%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Zap size={16} />
                    <span>Sel Volta</span>
                  </div>
                </th>
                <th className="th-elektro" style={{ width: '36%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Zap size={16} />
                    <span>Sel Elektrolisis</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="td-aspect">
                  <FlaskConical size={16} color="#7c3aed" />
                  <span>Sifat reaksi</span>
                </td>
                <td>Spontan (berlangsung sendiri).</td>
                <td>Tidak spontan (memerlukan energi dari luar).</td>
              </tr>
              <tr>
                <td className="td-aspect">
                  <Zap size={16} color="#d97706" />
                  <span>Sumber energi</span>
                </td>
                <td>Mengubah energi kimia menjadi energi listrik.</td>
                <td>Memerlukan sumber arus searah (DC) dari luar.</td>
              </tr>
              <tr>
                <td className="td-aspect">
                  <MinusCircle size={16} color="#2563eb" />
                  <span>Anode</span>
                </td>
                <td>Bermuatan <strong>negatif</strong> (tempat oksidasi).</td>
                <td>Bermuatan <strong>positif</strong> (tempat oksidasi).</td>
              </tr>
              <tr>
                <td className="td-aspect">
                  <PlusCircle size={16} color="#dc2626" />
                  <span>Katode</span>
                </td>
                <td>Bermuatan <strong>positif</strong> (tempat reduksi).</td>
                <td>Bermuatan <strong>negatif</strong> (tempat reduksi).</td>
              </tr>
              <tr>
                <td className="td-aspect">
                  <ArrowLeftRight size={16} color="#0891b2" />
                  <span>Arah aliran elektron</span>
                </td>
                <td>Dari anode (-) ke katode (+) melalui rangkaian luar.</td>
                <td>Dari sumber DC (kutub -) ke katode dan dari anode ke kutub (+).</td>
              </tr>
              <tr>
                <td className="td-aspect">
                  <Box size={16} color="#16a34a" />
                  <span>Contoh</span>
                </td>
                <td>Baterai (misalnya sel Daniell, baterai kering/alkaline).</td>
                <td>Elektroplating (pelapisan logam, misalnya pelapisan krom pada besi).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Diagram Visual Sel Volta vs Sel Elektrolisis + Mnemonik Tengah */}
      <div className="comparison-diagrams-grid">
        {/* Diagram Sel Volta */}
        <div className="diagram-cell-card">
          <div className="diagram-header-badge volta">
            <Zap size={14} />
            <span>Sel Volta</span>
          </div>

          <div className="diagram-illustration-area" aria-hidden="true">
            <svg width="180" height="110" viewBox="0 0 180 110" fill="none">
              {/* Beaker Zn */}
              <rect x="15" y="45" width="45" height="50" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
              <rect x="25" y="30" width="10" height="55" fill="#64748B" rx="1" />
              <text x="30" y="24" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#334155">Anode (-)</text>
              <text x="30" y="75" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">Zn</text>

              {/* Jembatan Garam */}
              <path d="M48 50V38H92V50" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />

              {/* Beaker Cu */}
              <rect x="80" y="45" width="45" height="50" rx="4" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="2" />
              <rect x="105" y="30" width="10" height="55" fill="#F97316" rx="1" />
              <text x="110" y="24" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#C2410C">Katode (+)</text>
              <text x="110" y="75" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">Cu</text>

              {/* Kawat & Bohlam Menyala */}
              <path d="M30 30V15H65M110 30V15H75" stroke="#334155" strokeWidth="2" />
              <circle cx="70" cy="15" r="7" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1.5" />
              {/* Sinar Lampu */}
              <path d="M70 4V7M62 7L64 9M78 7L76 9" stroke="#EAB308" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="diagram-caption-box">
            Reaksi spontan menghasilkan energi listrik.
          </div>
        </div>

        {/* Mnemonic Center Box */}
        <div className="mnemonic-center-box">
          <Lightbulb size={28} className="mnemonic-lightbulb" />
          <strong>Ingat:</strong>
          <div className="mnemonic-big">
            KRAO =<br />
            Katode Reduksi,<br />
            Anode Oksidasi.
          </div>
        </div>

        {/* Diagram Sel Elektrolisis */}
        <div className="diagram-cell-card">
          <div className="diagram-header-badge elektro">
            <Zap size={14} />
            <span>Sel Elektrolisis</span>
          </div>

          <div className="diagram-illustration-area" aria-hidden="true">
            <svg width="180" height="110" viewBox="0 0 180 110" fill="none">
              {/* Wadah Tunggal */}
              <rect x="30" y="40" width="100" height="58" rx="6" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
              {/* Cairan Elektrolit */}
              <rect x="32" y="52" width="96" height="44" rx="4" fill="#BAE6FD" opacity="0.6" />

              {/* Anode (+) */}
              <rect x="48" y="28" width="10" height="58" fill="#F43F5E" rx="1" />
              <text x="53" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#BE123C">Anode (+)</text>

              {/* Katode (-) */}
              <rect x="102" y="28" width="10" height="58" fill="#3B82F6" rx="1" />
              <text x="107" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1D4ED8">Katode (-)</text>

              {/* Sumber Arus DC */}
              <rect x="68" y="4" width="24" height="15" rx="3" fill="#1E293B" />
              <text x="80" y="15" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#FFFFFF">+ DC -</text>
              <path d="M53 28V12H68M107 28V12H92" stroke="#334155" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="diagram-caption-box">
            Reaksi tidak spontan berlangsung dengan energi listrik dari luar.
          </div>
        </div>
      </div>

      {/* 6. Contoh Penerapan Card */}
      <div className="info-card">
        <div className="info-card-header">
          <div className="info-card-icon-sq purple">
            <Settings size={20} />
          </div>
          <h3 className="info-card-title">Contoh Penerapan</h3>
        </div>

        <div className="application-two-grid">
          {/* Penerapan Sel Volta */}
          <div className="application-subcard">
            <div className="life-example-icon-box">
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                <rect x="9" y="8" width="16" height="22" rx="4" fill="#3B82F6" stroke="#1E40AF" strokeWidth="1.5" />
                <rect x="14" y="4" width="6" height="4" rx="1.5" fill="#94A3B8" />
                <path d="M17 12V20M13 16H21" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="life-example-body">
              <h5>Sel Volta:</h5>
              <p>
                Baterai (misalnya baterai kering/alkaline) yang menghasilkan arus listrik dari reaksi kimia spontan.
              </p>
            </div>
          </div>

          {/* Penerapan Sel Elektrolisis */}
          <div className="application-subcard">
            <div className="life-example-icon-box">
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                <polygon points="17,5 29,12 29,26 17,33 5,26 5,12" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
                <circle cx="17" cy="19" r="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
                <path d="M12 9L14 12M22 9L20 12" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="life-example-body">
              <h5>Sel Elektrolisis:</h5>
              <p>
                Elektroplating (pelapisan logam), misalnya pelapisan krom pada besi agar tahan karat dan tampak mengilap.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 7. Navigasi Bawah */}
      <div className="info-footer-nav">
        <button
          type="button"
          className="info-nav-btn secondary"
          onClick={onPrev}
        >
          <ArrowLeft size={16} />
          <span>Kembali ke 1.1</span>
        </button>

        <button
          type="button"
          className="info-nav-btn primary"
          onClick={onNext}
        >
          <span>Halaman 3</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

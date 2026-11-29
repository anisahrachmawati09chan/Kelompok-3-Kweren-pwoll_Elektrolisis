import React from 'react';
import {
  FlaskConical,
  Zap,
  Target,
  CheckCircle2,
  BookOpen,
  ArrowUp,
  ArrowDown,
  GitFork,
  Link,
  Leaf,
  Edit3,
  ArrowRight,
} from 'lucide-react';

interface Subtopic11InfographicProps {
  onNext: () => void;
}

export const Subtopic11Infographic: React.FC<Subtopic11InfographicProps> = ({ onNext }) => {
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
              <Zap size={28} />
            </div>
            <div>
              <h1 className="info-main-title">1.1 Reaksi Redoks</h1>
              <p className="info-main-subtitle">Pelepasan &amp; Penerimaan Elektron</p>
            </div>
          </div>

          {/* Ilustrasi Beaker Transfer Elektron SVG */}
          <div className="info-header-illustration" aria-hidden="true">
            <svg width="150" height="85" viewBox="0 0 150 85" fill="none">
              {/* Beaker Kiri (Ungu) */}
              <path d="M22 28L32 68C32.5 70 34.5 72 37 72H53C55.5 72 57.5 70 58 68L68 28H22Z" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="2.5" />
              <path d="M28 48L32 68C32.5 70 34.5 72 37 72H53C55.5 72 57.5 70 58 68L62 48C56 50 40 46 28 48Z" fill="#A855F7" opacity="0.75" />
              <circle cx="40" cy="58" r="2" fill="#FFFFFF" />
              <circle cx="48" cy="64" r="1.5" fill="#FFFFFF" />

              {/* Beaker Kanan (Biru) */}
              <path d="M82 28L92 68C92.5 70 94.5 72 97 72H113C115.5 72 117.5 70 118 68L128 28H82Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
              <path d="M88 48L92 68C92.5 70 94.5 72 97 72H113C115.5 72 117.5 70 118 68L122 48C116 50 100 46 88 48Z" fill="#38BDF8" opacity="0.75" />
              <circle cx="100" cy="58" r="2" fill="#FFFFFF" />
              <circle cx="108" cy="63" r="1.5" fill="#FFFFFF" />

              {/* Lengkungan Transfer Elektron Kuning */}
              <path d="M48 24C58 10 92 10 102 24" stroke="#FBBF24" strokeWidth="3" strokeDasharray="3 3" />
              <path d="M98 25L103 24L102 19" fill="#FBBF24" />

              {/* Badge Elektron e- */}
              <circle cx="75" cy="14" r="12" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="75" y="18" textAnchor="middle" fill="#78350F" fontSize="10" fontWeight="bold" fontFamily="sans-serif">e⁻</text>

              {/* Sparkles */}
              <path d="M108 8L110 5L112 8L115 10L112 12L110 15L108 12L105 10L108 8Z" fill="#F59E0B" />
            </svg>
          </div>
        </div>

        <div className="info-purple-divider" />
      </div>

      {/* 2. Tujuan Pembelajaran Card */}
      <div className="info-objective-card">
        <div className="info-objective-icon-sq purple">
          <Target size={26} />
        </div>
        <div className="info-objective-body">
          <h2 className="info-objective-title">Tujuan Pembelajaran</h2>
          <div className="info-objective-list">
            <div className="info-objective-item">
              <CheckCircle2 size={18} className="info-objective-check" />
              <span>Menjelaskan pengertian oksidasi dan reduksi.</span>
            </div>
            <div className="info-objective-item">
              <CheckCircle2 size={18} className="info-objective-check" />
              <span>Mengidentifikasi terjadinya transfer elektron dalam reaksi.</span>
            </div>
            <div className="info-objective-item">
              <CheckCircle2 size={18} className="info-objective-check" />
              <span>Menentukan bilangan oksidasi sederhana pada suatu zat.</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Dua Kolom Utama */}
      <div className="info-two-col">
        {/* Kolom Kiri */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Card: Konsep Inti */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq purple">
                <BookOpen size={20} />
              </div>
              <h3 className="info-card-title">Konsep Inti</h3>
            </div>

            <p className="info-card-p">
              <span className="highlight-yellow">Reaksi redoks</span> adalah reaksi kimia yang melibatkan transfer elektron,
              yaitu pelepasan dan penerimaan elektron antara dua zat.
            </p>

            <div className="info-subconcept-box orange">
              <div className="subconcept-icon-wrap">
                <ArrowUp size={18} />
              </div>
              <div className="subconcept-text">
                <strong>Oksidasi =</strong> pelepasan elektron (kehilangan elektron).
              </div>
            </div>

            <div className="info-subconcept-box cyan">
              <div className="subconcept-icon-wrap">
                <ArrowDown size={18} />
              </div>
              <div className="subconcept-text">
                <strong>Reduksi =</strong> penerimaan elektron (penambahan elektron).
              </div>
            </div>
          </div>

          {/* Card: Ciri-ciri Reaksi Redoks */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq purple">
                <GitFork size={20} />
              </div>
              <h3 className="info-card-title">Ciri-ciri Reaksi Redoks</h3>
            </div>

            <div className="info-bullet-list">
              <div className="info-bullet-item">
                <span className="info-bullet-dot" />
                <span>
                  Terjadi <strong>transfer elektron</strong> (ada zat yang melepaskan dan ada yang menerima elektron).
                </span>
              </div>
              <div className="info-bullet-item">
                <span className="info-bullet-dot" />
                <span>
                  Terjadi <strong>perubahan bilangan oksidasi</strong> pada atom-atom yang terlibat dalam reaksi.
                </span>
              </div>
              <div className="info-bullet-item">
                <span className="info-bullet-dot" />
                <span>
                  <strong>Oksidasi dan reduksi selalu terjadi bersamaan</strong> dalam satu reaksi (tidak dapat berdiri sendiri).
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Card: Contoh Reaksi Redoks */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq amber">
                <FlaskConical size={20} />
              </div>
              <h3 className="info-card-title">Contoh Reaksi Redoks</h3>
            </div>

            {/* Oksidasi */}
            <div className="reaction-row-card blue-tint">
              <div className="reaction-label-area">
                <span className="reaction-label-bold">Oksidasi</span>
                <span className="reaction-label-sub">(pelepasan elektron)</span>
              </div>
              <div className="reaction-equation-pill">
                Zn &rarr; Zn<sup>2+</sup> + 2e<sup>-</sup>
              </div>
            </div>

            {/* Reduksi */}
            <div className="reaction-row-card blue-tint">
              <div className="reaction-label-area">
                <span className="reaction-label-bold">Reduksi</span>
                <span className="reaction-label-sub">(penerimaan elektron)</span>
              </div>
              <div className="reaction-equation-pill">
                Cu<sup>2+</sup> + 2e<sup>-</sup> &rarr; Cu
              </div>
            </div>

            {/* Reaksi Keseluruhan */}
            <div className="reaction-overall-box">
              <div className="reaction-overall-title">
                <Link size={16} />
                <span>Reaksi keseluruhan:</span>
              </div>
              <div className="reaction-overall-pill">
                Zn + Cu<sup>2+</sup> &rarr; Zn<sup>2+</sup> + Cu
              </div>
            </div>
          </div>

          {/* Card: Contoh dalam Kehidupan */}
          <div className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon-sq green">
                <Leaf size={20} />
              </div>
              <h3 className="info-card-title">Contoh dalam Kehidupan</h3>
            </div>

            {/* Korosi */}
            <div className="life-example-row">
              <div className="life-example-icon-box">
                {/* Paku Berkarat SVG */}
                <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                  <path d="M8 8L24 24" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
                  <path d="M5 11L11 5" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="16" cy="18" r="2" fill="#D97706" />
                  <circle cx="21" cy="21" r="1.5" fill="#D97706" />
                  <circle cx="12" cy="14" r="1.5" fill="#B45309" />
                </svg>
              </div>
              <div className="life-example-body">
                <h5>Korosi (Perkaratan)</h5>
                <p>
                  Besi bereaksi dengan oksigen di udara membentuk karat (Fe<sub>2</sub>O<sub>3</sub>).
                  Ini merupakan reaksi redoks.
                </p>
              </div>
            </div>

            {/* Baterai */}
            <div className="life-example-row">
              <div className="life-example-icon-box">
                {/* Baterai SVG */}
                <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                  <rect x="9" y="8" width="16" height="22" rx="4" fill="#3B82F6" stroke="#1E40AF" strokeWidth="1.5" />
                  <rect x="14" y="4" width="6" height="4" rx="1.5" fill="#94A3B8" />
                  <path d="M17 12V20M13 16H21" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M19 22L15 27" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="life-example-body">
                <h5>Baterai</h5>
                <p>
                  Menghasilkan energi listrik melalui reaksi redoks antara zat-zat di dalamnya
                  (misalnya pada baterai seng-karbon).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Latihan Singkat */}
      <div className="info-exercise-card">
        <div className="info-card-header">
          <div className="info-card-icon-sq purple">
            <Edit3 size={20} />
          </div>
          <h3 className="info-card-title">Latihan Singkat</h3>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">1</div>
          <p className="exercise-text">
            Jelaskan dengan kata-katamu sendiri, apa yang dimaksud dengan oksidasi dan reduksi!
          </p>
        </div>

        <div className="exercise-item-row">
          <div className="exercise-num-badge">2</div>
          <p className="exercise-text">
            Pada reaksi <strong>Zn + Cu<sup>2+</sup> &rarr; Zn<sup>2+</sup> + Cu</strong>, tentukan zat yang mengalami oksidasi dan zat yang mengalami reduksi!
          </p>
        </div>
      </div>

      {/* 5. Navigasi Halaman Selanjutnya */}
      <div className="info-footer-nav" style={{ justifyContent: 'flex-end' }}>
        <button
          type="button"
          className="info-nav-btn primary"
          onClick={onNext}
        >
          <span>Halaman 2</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

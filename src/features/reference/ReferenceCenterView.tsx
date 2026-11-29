import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Search,
  Calculator,
  Bookmark,
  Zap,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import './ReferenceCenterView.css';

interface ReferenceCenterViewProps {
  onOpenStudySheet?: (subtopicId: string) => void;
  onOpenVirtualLab?: () => void;
}

interface GlossaryItem {
  term: string;
  category: 'Konsep' | 'Elektroda' | 'Reaksi' | 'Hukum & Satuan';
  definition: string;
  example?: string;
  badge?: string;
}

const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Sel Elektrolisis',
    category: 'Konsep',
    definition: 'Sel elektrokimia yang menggunakan energi listrik arus searah (DC) dari luar untuk mendorong terjadinya reaksi redoks yang tidak berlangsung secara spontan (E°sel < 0).',
    example: 'Elektrolisis larutan NaCl, penyepuhan sendok besi dengan perak, pemurnian tembaga.',
    badge: 'Konsep Pokok',
  },
  {
    term: 'KRAO',
    category: 'Reaksi',
    definition: 'Jembatan keledai aturan reaksi elektroda pada SEMUA sel elektrokimia: Katode Reduksi, Anode Oksidasi.',
    example: 'Di katode selalu terjadi penangkapan elektron; di anode selalu terjadi pelepasan elektron.',
    badge: 'Aturan Emas',
  },
  {
    term: 'Katode (-)',
    category: 'Elektroda',
    definition: 'Elektroda bermuatan negatif pada sel elektrolisis (terhubung ke kutub negatif sumber DC), menjadi tempat reduksi bagi kation atau molekul air.',
    example: 'Cu²⁺ + 2e⁻ → Cu(s) pada katode membentuk endapan logam kemerahan.',
  },
  {
    term: 'Anode (+)',
    category: 'Elektroda',
    definition: 'Elektroda bermuatan positif pada sel elektrolisis (terhubung ke kutub positif sumber DC), menjadi tempat terjadinya oksidasi anion, pelarut air, atau elektroda itu sendiri.',
    example: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻ menghasilkan gelembung gas oksigen.',
  },
  {
    term: 'Elektroda Inert',
    category: 'Elektroda',
    definition: 'Elektroda tahan reaksi yang tidak ikut teroksidasi selama proses elektrolisis, hanya berfungsi sebagai konduktor penghantar elektron.',
    example: 'Karbon/Grafit (C), Platina (Pt), dan Emas (Au).',
    badge: 'Sering Diuji',
  },
  {
    term: 'Elektroda Aktif',
    category: 'Elektroda',
    definition: 'Elektroda logam non-inert (seperti Cu, Fe, Ni, Zn, Ag) yang ikut teroksidasi dan larut di anode menjadi kationnya.',
    example: 'Anoda tembaga larut menjadi Cu²⁺ + 2e⁻ pada pemurnian tembaga.',
  },
  {
    term: 'Elektroplating (Penyepuhan)',
    category: 'Konsep',
    definition: 'Teknik pelapisan permukaan benda logam dengan lapisan tipis logam mulia atau tahan korosi melalui prinsip elektrolisis.',
    example: 'Objek yang dilapisi dijadikan katode; logam pelapis dijadikan anode.',
  },
  {
    term: 'Tetapan Faraday (F)',
    category: 'Hukum & Satuan',
    definition: 'Konstanta muatan listrik yang dibawa oleh 1 mol elektron, bernilai setara 96.500 Coulomb per mol elektron (96.485,3 C/mol).',
    example: '1 Faraday = 1 mol elektron = 96.500 C.',
  },
  {
    term: 'Hukum Faraday I',
    category: 'Hukum & Satuan',
    definition: 'Massa zat yang dihasilkan pada elektroda selama elektrolisis berbanding lurus dengan jumlah muatan listrik (Q = I × t) yang dialirkan.',
    example: 'm = (Ar × I × t) / (n × 96.500) gram.',
    badge: 'Rumus Utama',
  },
  {
    term: 'Hukum Faraday II',
    category: 'Hukum & Satuan',
    definition: 'Jika beberapa sel elektrolisis dialiri muatan listrik yang sama (rangkaian seri), massa zat yang dihasilkan berbanding lurus dengan massa ekuivalennya (e = Ar/n).',
    example: 'm₁ / e₁ = m₂ / e₂ pada sel seri AgNO₃ dan CuSO₄.',
  },
  {
    term: 'Overpotensial (Tegangan Lebih)',
    category: 'Konsep',
    definition: 'Potensial listrik tambahan yang diperlukan di atas nilai termodinamika standar untuk mengatasi hambatan kinetik pembentukan gas (misal O₂ atau Cl₂) pada elektroda.',
    example: 'Oksidasi Cl⁻ menjadi Cl₂ lebih mudah terjadi daripada oksidasi H₂O karena overpotensial gas O₂ tinggi.',
  },
  {
    term: 'Lumpur Anoda (Anode Slime)',
    category: 'Konsep',
    definition: 'Endapan sisa pengotor berupa logam mulia (Au, Ag, Pt) yang mengendap di dasar wadah saat pemurnian tembaga mentah (anoda tembaga kotor).',
    example: 'Emas dan perak tidak teroksidasi pada potensial Cu sehingga jatuh sebagai lumpur berharga.',
  },
];

export const ReferenceCenterView: React.FC<ReferenceCenterViewProps> = ({
  onOpenStudySheet,
  onOpenVirtualLab,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'glosarium' | 'rangkuman' | 'rumus' | 'pustaka'>('glosarium');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  // Kalkulator Cepat Faraday
  const [calcAr, setCalcAr] = useState<number>(63.5); // Cu default
  const [calcN, setCalcN] = useState<number>(2); // Cu²⁺ -> 2
  const [calcCurrent, setCalcCurrent] = useState<number>(2); // Ampere
  const [calcTimeMin, setCalcTimeMin] = useState<number>(10); // Menit

  const calculatedMass = useMemo(() => {
    const timeSec = calcTimeMin * 60;
    const totalQ = calcCurrent * timeSec;
    const molElectrons = totalQ / 96500;
    const molSubstance = molElectrons / calcN;
    const massGram = molSubstance * calcAr;
    return {
      mass: massGram.toFixed(4),
      coulomb: totalQ.toLocaleString('id-ID'),
      faraday: molElectrons.toFixed(4),
    };
  }, [calcAr, calcN, calcCurrent, calcTimeMin]);

  // Filter Glosarium
  const filteredGlossary = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return GLOSSARY_ITEMS.filter((item) => {
      const matchCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchSearch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        (item.example && item.example.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="reference-center-view">
      {/* ── HEADER BANNER ── */}
      <div className="ref-hero-banner">
        <div className="ref-hero-content">
          <div className="ref-pill-badge">
            <Sparkles size={14} />
            <span>Pusat Sumber Belajar Kimia SMA Fase F</span>
          </div>
          <h1 className="ref-hero-title">Pusat Referensi Elektrokimia</h1>
          <p className="ref-hero-desc">
            Kompilasi glosarium istilah sel elektrolisis, ringkasan aturan reaksi elektroda, kumpulan formula Hukum Faraday, serta daftar pustaka Kurikulum Merdeka.
          </p>
        </div>

        {/* Quick actions CTA */}
        <div className="ref-hero-actions">
          {onOpenStudySheet && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenStudySheet('1.1')}
            >
              <BookOpen size={16} />
              <span>Buka Modul 1</span>
            </button>
          )}
          {onOpenVirtualLab && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onOpenVirtualLab}
            >
              <Zap size={16} />
              <span>Buka Lab Virtual</span>
            </button>
          )}
        </div>
      </div>

      {/* ── NAVIGASI SUBTAB ── */}
      <div className="ref-tab-nav">
        <button
          type="button"
          className={`ref-tab-btn ${activeSubTab === 'glosarium' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('glosarium')}
        >
          <Search size={16} />
          <span>Glosarium Istilah ({GLOSSARY_ITEMS.length})</span>
        </button>
        <button
          type="button"
          className={`ref-tab-btn ${activeSubTab === 'rangkuman' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('rangkuman')}
        >
          <BookOpen size={16} />
          <span>Rangkuman Materi</span>
        </button>
        <button
          type="button"
          className={`ref-tab-btn ${activeSubTab === 'rumus' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('rumus')}
        >
          <Calculator size={16} />
          <span>Kumpulan Rumus & Kalkulator</span>
        </button>
        <button
          type="button"
          className={`ref-tab-btn ${activeSubTab === 'pustaka' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('pustaka')}
        >
          <Bookmark size={16} />
          <span>Daftar Pustaka & Kurikulum</span>
        </button>
      </div>

      {/* ── SUBTAB 1: GLOSARIUM ── */}
      {activeSubTab === 'glosarium' && (
        <div className="ref-panel-body">
          {/* Baris Pencarian & Kategori */}
          <div className="glossary-controls-row">
            <div className="glossary-search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Cari konsep (contoh: katode, inert, faraday, elektroplating)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Bersihkan pencarian"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="glossary-cat-pills">
              {['Semua', 'Konsep', 'Elektroda', 'Reaksi', 'Hukum & Satuan'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cat-pill-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Glosarium */}
          <div className="glossary-cards-grid">
            {filteredGlossary.map((item, idx) => (
              <div key={idx} className="glossary-card">
                <div className="glossary-card-header">
                  <h3 className="glossary-term">{item.term}</h3>
                  <div className="glossary-tags">
                    <span className="glossary-cat-tag">{item.category}</span>
                    {item.badge && <span className="glossary-badge-tag">{item.badge}</span>}
                  </div>
                </div>
                <p className="glossary-def">{item.definition}</p>
                {item.example && (
                  <div className="glossary-example-box">
                    <strong>Contoh / Konteks:</strong> {item.example}
                  </div>
                )}
              </div>
            ))}

            {filteredGlossary.length === 0 && (
              <div className="glossary-empty">
                <p>Tidak ditemukan istilah dengan kata kunci "{searchQuery}".</p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Semua');
                  }}
                >
                  <RotateCcw size={14} />
                  <span>Reset Filter</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── SUBTAB 2: RANGKUMAN MATERI ── */}
      {activeSubTab === 'rangkuman' && (
        <div className="ref-panel-body">
          <div className="summary-cards-container">
            {/* Kartu 1: Aturan Prioritas Katode */}
            <div className="summary-block-card">
              <div className="summary-card-top">
                <div className="summary-icon-box katode-color">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="summary-block-title">Aturan Reaksi Reduksi di Katode (-)</h3>
                  <p className="summary-block-sub">Kation tertarik ke kutub negatif untuk menangkap elektron</p>
                </div>
              </div>
              <div className="summary-content-prose">
                <div className="rule-box">
                  <strong>1. Dalam Bentuk Larutan (Mengandung H₂O):</strong>
                  <ul>
                    <li>
                      <strong>Kation Golongan IA, IIA, Al³⁺, Mn²⁺:</strong> Memiliki E° lebih negatif daripada air, sehingga <strong>H₂O yang tereduksi</strong> menghasilkan gas hidrogen dan suasana basa:
                      <div className="formula-inline">2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)</div>
                    </li>
                    <li>
                      <strong>Ion H⁺ (dari asam):</strong> Tereduksi langsung menjadi gas hidrogen:
                      <div className="formula-inline">2H⁺(aq) + 2e⁻ → H₂(g)</div>
                    </li>
                    <li>
                      <strong>Kation Lain (Cu²⁺, Ag⁺, Ni²⁺, Fe²⁺/Fe³⁺, dll):</strong> Tereduksi langsung membentuk endapan logam murni di katode:
                      <div className="formula-inline">Mⁿ⁺(aq) + ne⁻ → M(s)</div>
                    </li>
                  </ul>
                </div>

                <div className="rule-box" style={{ marginTop: '12px' }}>
                  <strong>2. Dalam Bentuk Lelehan / Leburan (Tanpa Air):</strong>
                  <p>Karena tidak ada air, semua kation (termasuk Na⁺, K⁺, Ca²⁺, Al³⁺) akan tereduksi langsung menghasilkan logam cair/padat.</p>
                  <div className="formula-inline">Na⁺(l) + e⁻ → Na(l)</div>
                </div>
              </div>
            </div>

            {/* Kartu 2: Aturan Prioritas Anode */}
            <div className="summary-block-card">
              <div className="summary-card-top">
                <div className="summary-icon-box anode-color">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="summary-block-title">Aturan Reaksi Oksidasi di Anode (+)</h3>
                  <p className="summary-block-sub">Anion atau elektroda melepaskan elektron ke kutub positif</p>
                </div>
              </div>
              <div className="summary-content-prose">
                <div className="rule-box">
                  <strong>1. Periksa Jenis Elektroda Terlebih Dahulu:</strong>
                  <ul>
                    <li>
                      <strong>Jika Elektroda Aktif (Bukan Pt, C, Au):</strong> Elektroda itu sendiri yang teroksidasi dan larut:
                      <div className="formula-inline">M(s) → Mⁿ⁺(aq) + ne⁻</div>
                    </li>
                    <li>
                      <strong>Jika Elektroda Inert (Pt, C, Au):</strong> Elektroda tidak bereaksi, periksa jenis anion dalam larutan:
                      <ul>
                        <li>
                          <strong>Sisa Asam Oksi (SO₄²⁻, NO₃⁻, PO₄³⁻, ClO₄⁻):</strong> Anion tidak teroksidasi (biloks sudah maks), <strong>H₂O yang teroksidasi</strong>:
                          <div className="formula-inline">2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻</div>
                        </li>
                        <li>
                          <strong>Ion Halida (Cl⁻, Br⁻, I⁻):</strong> Teroksidasi menjadi molekul halogen:
                          <div className="formula-inline">2X⁻(aq) → X₂(g/l/s) + 2e⁻</div>
                        </li>
                        <li>
                          <strong>Ion Hidroksida (OH⁻ dari basa):</strong> Teroksidasi menjadi gas oksigen dan air:
                          <div className="formula-inline">4OH⁻(aq) → O₂(g) + 2H₂O(l) + 4e⁻</div>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Kartu 3: Perbandingan Sel Volta vs Elektrolisis */}
            <div className="summary-block-card">
              <div className="summary-card-top">
                <div className="summary-icon-box volta-color">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h3 className="summary-block-title">Tabel Komparasi Sel Volta vs Sel Elektrolisis</h3>
                  <p className="summary-block-sub">Pembeda utama prinsip spontanitas dan polaritas kutub</p>
                </div>
              </div>
              <div className="comparison-table-wrapper">
                <table className="summary-table">
                  <thead>
                    <tr>
                      <th>Aspek Pembeda</th>
                      <th>Sel Volta (Galvani)</th>
                      <th>Sel Elektrolisis</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Perubahan Energi</strong></td>
                      <td>Energi Kimia → Energi Listrik</td>
                      <td>Energi Listrik → Energi Kimia</td>
                    </tr>
                    <tr>
                      <td><strong>Spontanitas Reaksi</strong></td>
                      <td>Spontan (E°sel &gt; 0)</td>
                      <td>Tidak Spontan (butuh arus DC luar)</td>
                    </tr>
                    <tr>
                      <td><strong>Kutub Katode</strong></td>
                      <td>Positif (+) — tempat reduksi</td>
                      <td>Negatif (-) — tempat reduksi</td>
                    </tr>
                    <tr>
                      <td><strong>Kutub Anode</strong></td>
                      <td>Negatif (-) — tempat oksidasi</td>
                      <td>Positif (+) — tempat oksidasi</td>
                    </tr>
                    <tr>
                      <td><strong>Arah Aliran Elektron</strong></td>
                      <td>Dari Anode (-) ke Katode (+)</td>
                      <td>Dari Anode (+) melalui sumber DC ke Katode (-)</td>
                    </tr>
                    <tr>
                      <td><strong>Contoh Nyata</strong></td>
                      <td>Baterai HP, Aki Mobil, Sel Daniell</td>
                      <td>Penyepuhan perak, pemurnian tembaga, pabrik Al</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SUBTAB 3: KUMPULAN RUMUS & KALKULATOR ── */}
      {activeSubTab === 'rumus' && (
        <div className="ref-panel-body">
          <div className="formula-grid-layout">
            {/* Sisi Kiri: Koleksi Rumus */}
            <div className="formula-cards-column">
              <div className="formula-doc-card">
                <div className="formula-doc-header">
                  <span className="formula-tag">Hukum Faraday I</span>
                  <h3>Massa Zat Endapan Elektrolisis</h3>
                </div>
                <div className="formula-math-display">
                  m = (Ar × I × t) / (n × 96.500) = e × F
                </div>
                <div className="formula-legend">
                  <p><strong>Keterangan:</strong></p>
                  <ul>
                    <li><code>m</code> = Massa zat yang diendapkan (gram)</li>
                    <li><code>A_r</code> = Massa atom relatif zat (g/mol)</li>
                    <li><code>I</code> = Kuat arus listrik (Ampere)</li>
                    <li><code>t</code> = Waktu pengaliran arus listrik (sekon / detik)</li>
                    <li><code>n</code> = Jumlah elektron yang ditransfer dalam setengah reaksi</li>
                    <li><code>e</code> = Massa ekuivalen = <code>A_r / n</code></li>
                    <li><code>F</code> = Jumlah Faraday = <code>Q / 96.500</code> = <code>(I × t) / 96.500</code></li>
                  </ul>
                </div>
              </div>

              <div className="formula-doc-card">
                <div className="formula-doc-header">
                  <span className="formula-tag">Hukum Faraday II</span>
                  <h3>Elektrolisis Rangkaian Seri (Muatan Sama)</h3>
                </div>
                <div className="formula-math-display">
                  m₁ / e₁ = m₂ / e₂ &nbsp;⟺&nbsp; (m₁ · n₁) / Ar₁ = (m₂ · n₂) / Ar₂
                </div>
                <div className="formula-legend">
                  <p>
                    Jika dua atau lebih sel elektrolisis dihubungkan secara seri, maka muatan listrik (Q) dan jumlah mol elektron yang melewati setiap sel bernilai sama persis.
                  </p>
                </div>
              </div>

              <div className="formula-doc-card">
                <div className="formula-doc-header">
                  <span className="formula-tag">Stoikiometri Gas</span>
                  <h3>Volume Gas Hasil Elektrolisis (Kondisi STP)</h3>
                </div>
                <div className="formula-math-display">
                  V (STP) = n(gas) × 22,4 Liter
                </div>
                <div className="formula-legend">
                  <p>
                    Contoh: 1 mol O₂ (membutuhkan 4 mol e⁻) menghasilkan 22,4 L O₂ (STP). Sedangkan 1 mol H₂ (membutuhkan 2 mol e⁻) menghasilkan 22,4 L H₂ (STP).
                  </p>
                </div>
              </div>
            </div>

            {/* Sisi Kanan: Kalkulator Interaktif Faraday */}
            <div className="formula-calc-column">
              <div className="interactive-calc-card">
                <div className="calc-header">
                  <div className="calc-icon">
                    <Calculator size={20} />
                  </div>
                  <div>
                    <h3 className="calc-title">Kalkulator Cepat Faraday</h3>
                    <p className="calc-sub">Hitung prediksi massa endapan elektrolisis secara langsung</p>
                  </div>
                </div>

                {/* Preset Logam Cepat */}
                <div className="calc-presets">
                  <span className="preset-label">Preset Logam:</span>
                  <button
                    type="button"
                    className={`preset-btn ${calcAr === 63.5 && calcN === 2 ? 'active' : ''}`}
                    onClick={() => { setCalcAr(63.5); setCalcN(2); }}
                  >
                    Cu (Ar=63.5, n=2)
                  </button>
                  <button
                    type="button"
                    className={`preset-btn ${calcAr === 108 && calcN === 1 ? 'active' : ''}`}
                    onClick={() => { setCalcAr(108); setCalcN(1); }}
                  >
                    Ag (Ar=108, n=1)
                  </button>
                  <button
                    type="button"
                    className={`preset-btn ${calcAr === 58.7 && calcN === 2 ? 'active' : ''}`}
                    onClick={() => { setCalcAr(58.7); setCalcN(2); }}
                  >
                    Ni (Ar=58.7, n=2)
                  </button>
                  <button
                    type="button"
                    className={`preset-btn ${calcAr === 197 && calcN === 3 ? 'active' : ''}`}
                    onClick={() => { setCalcAr(197); setCalcN(3); }}
                  >
                    Au (Ar=197, n=3)
                  </button>
                </div>

                <div className="calc-inputs-grid">
                  <div className="calc-field">
                    <label>Massa Atom Relatif (Ar, g/mol):</label>
                    <input
                      type="number"
                      step="0.1"
                      value={calcAr}
                      onChange={(e) => setCalcAr(parseFloat(e.target.value) || 1)}
                    />
                  </div>

                  <div className="calc-field">
                    <label>Valensi / Muatan Kation (n):</label>
                    <input
                      type="number"
                      min="1"
                      max="4"
                      value={calcN}
                      onChange={(e) => setCalcN(parseInt(e.target.value, 10) || 1)}
                    />
                  </div>

                  <div className="calc-field">
                    <label>Kuat Arus Listrik (Ampere):</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0.1"
                      value={calcCurrent}
                      onChange={(e) => setCalcCurrent(parseFloat(e.target.value) || 0.1)}
                    />
                  </div>

                  <div className="calc-field">
                    <label>Durasi Waktu (Menit):</label>
                    <input
                      type="number"
                      min="1"
                      value={calcTimeMin}
                      onChange={(e) => setCalcTimeMin(parseFloat(e.target.value) || 1)}
                    />
                  </div>
                </div>

                {/* Hasil Kalkulasi */}
                <div className="calc-result-box">
                  <span className="res-label">Massa Endapan Logam:</span>
                  <div className="res-main-value">
                    <span>{calculatedMass.mass}</span>
                    <span className="res-unit">gram</span>
                  </div>

                  <div className="res-details-row">
                    <div>
                      <span className="detail-sublabel">Total Muatan (Q):</span>
                      <strong>{calculatedMass.coulomb} Coulomb</strong>
                    </div>
                    <div>
                      <span className="detail-sublabel">Jumlah Faraday:</span>
                      <strong>{calculatedMass.faraday} F (mol e⁻)</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SUBTAB 4: DAFTAR PUSTAKA ── */}
      {activeSubTab === 'pustaka' && (
        <div className="ref-panel-body">
          <div className="biblio-container">
            <div className="biblio-section-card">
              <h3 className="biblio-sec-title">Daftar Pustaka & Rujukan Ilmiah</h3>
              <ul className="biblio-list">
                <li>
                  <div className="biblio-item">
                    <BookOpen size={18} className="biblio-icon" />
                    <div>
                      <strong>Silberberg, M. S., &amp; Amateis, P. (2015).</strong>
                      <p><em>Chemistry: The Molecular Nature of Matter and Change</em> (7th ed.). New York: McGraw-Hill Education.</p>
                      <span className="biblio-note">Rujukan utama bab Elektrokimia, Potensial Standar, dan Sel Elektrolisis Industri.</span>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="biblio-item">
                    <BookOpen size={18} className="biblio-icon" />
                    <div>
                      <strong>Chang, R., &amp; Goldsby, K. A. (2016).</strong>
                      <p><em>General Chemistry: The Essential Concepts</em> (7th ed.). New York: McGraw-Hill.</p>
                      <span className="biblio-note">Konsep dasar deret volta, reaksi redoks tidak spontan, dan hukum Faraday.</span>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="biblio-item">
                    <BookOpen size={18} className="biblio-icon" />
                    <div>
                      <strong>Petrucci, R. H., Herring, F. G., Madura, J. D., &amp; Bissonnette, C. (2017).</strong>
                      <p><em>General Chemistry: Principles and Modern Applications</em> (11th ed.). Toronto: Pearson.</p>
                      <span className="biblio-note">Mekanisme perpindahan muatan listrik larutan dan overpotensial elektroda.</span>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="biblio-item">
                    <BookOpen size={18} className="biblio-icon" />
                    <div>
                      <strong>Kemendikbudristek RI. (2022).</strong>
                      <p><em>Capaian Pembelajaran Mata Pelajaran Kimia Fase F (Kelas XI dan XII SMA/MA)</em>. Jakarta: Badan Standar, Kurikulum, dan Asesmen Pendidikan.</p>
                      <span className="biblio-note">Standar kompetensi lulusan Kurikulum Merdeka untuk materi Sel Elektrokimia.</span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            {/* Standar CP & Dimensi Profil Pelajar Pancasila */}
            <div className="biblio-section-card" style={{ marginTop: '16px' }}>
              <h3 className="biblio-sec-title">Kesesuaian Kurikulum Merdeka</h3>
              <div className="curriculum-grid">
                <div className="curriculum-item">
                  <span className="curr-badge">Elemen Pemahaman</span>
                  <p>Menganalisis proses elektrokimia (sel Volta dan sel elektrolisis) serta penerapannya dalam kehidupan sehari-hari dan industri modern.</p>
                </div>
                <div className="curriculum-item">
                  <span className="curr-badge">Elemen Keterampilan</span>
                  <p>Melakukan pengamatan virtual, menafsirkan data hasil percobaan elektrolisis, dan memecahkan persoalan stoikiometri larutan menggunakan Hukum Faraday.</p>
                </div>
                <div className="curriculum-item">
                  <span className="curr-badge">Profil Pelajar Pancasila</span>
                  <p>Bernalar Kritis (menganalisis perbedaan spontanitas reaksi dan mengevaluasi data) dan Mandiri (belajar berbasis simulasi interaktif).</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

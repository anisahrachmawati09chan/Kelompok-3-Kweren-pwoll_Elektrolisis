import React, { useState } from 'react';
import {
  Clock,
  Award,
  CheckCircle2,
  RotateCcw,
  BookOpen,
  ArrowRight,
  TrendingUp,
  FileText,
  User,
  Zap,
  Printer,
} from 'lucide-react';
import type { UserProfile, StudentRecord } from '../../utils/studentRecords';
import { studentRecordStore } from '../../utils/studentRecords';
import type { QuizQuestion } from '../../data/questionsData';
import './LearningHistoryView.css';

interface LearningHistoryViewProps {
  userProfile: UserProfile;
  questions: QuizQuestion[];
  onOpenStudySheet: (subtopicId: string) => void;
  onOpenVirtualLab?: () => void;
}

export const LearningHistoryView: React.FC<LearningHistoryViewProps> = ({
  userProfile,
  questions,
  onOpenStudySheet,
  onOpenVirtualLab,
}) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'evaluasi' | 'kompetensi'>('timeline');

  // Ambil record siswa terkini
  const studentRec: StudentRecord | undefined =
    userProfile.role === 'student'
      ? studentRecordStore.getStudentRecord(userProfile.name)
      : undefined;

  const currentScore = studentRec?.score ?? 0;
  const maxScore = questions.length;
  const percentage = maxScore > 0 ? Math.round((currentScore / maxScore) * 100) : 0;
  const isPassedKKM = percentage >= 75;

  // Timeline item generator
  const timelineEvents = [
    {
      id: 'e1',
      title: 'Pengerjaan Evaluasi Formatif 1.5',
      desc: `Mengerjakan ${questions.length} butir soal pilihan ganda, PG kompleks, dan menjodohkan dengan capaian ${currentScore}/${maxScore} (${percentage}%).`,
      time: studentRec?.loginTime || 'Hari ini',
      type: 'quiz',
      status: studentRec?.status || 'Sedang Belajar',
      badge: isPassedKKM ? 'Tuntas KKM' : 'Perlu Pengayaan',
    },
    {
      id: 'e1b',
      title: 'Eksplorasi Modul 1.4: Hukum Faraday 1 dan 2',
      desc: 'Mempelajari rumus kuantitatif massa zat (w = e·i·t / 96.500), sel dirangkai seri (Faraday II), serta perhitungan volume gas STP/RTP.',
      time: 'Tercatat',
      type: 'study',
      status: 'Selesai Dipelajari',
      badge: 'Modul Aktif',
    },
    {
      id: 'e2',
      title: 'Eksplorasi Modul 1.3: Komponen Sel Elektrolisis',
      desc: 'Mempelajari simulasi video partikel, fungsi elektrode katode (-), anode (+), dan larutan elektrolit.',
      time: 'Tercatat',
      type: 'study',
      status: 'Selesai Dipelajari',
      badge: 'Modul Aktif',
    },
    {
      id: 'e3',
      title: 'Eksplorasi Modul 1.2: Komparasi Volta vs Elektrolisis',
      desc: 'Menganalisis perbedaan spontanitas reaksi, arah aliran elektron kawat luar, dan polaritas kutub elektroda.',
      time: 'Tercatat',
      type: 'study',
      status: 'Selesai Dipelajari',
      badge: 'Modul Aktif',
    },
    {
      id: 'e4',
      title: 'Eksplorasi Modul 1.1: Konsep Reaksi Redoks',
      desc: 'Memahami prinsip pelepasan elektron (oksidasi) dan penangkapan elektron (reduksi) serta contoh korosi dan baterai.',
      time: 'Tercatat',
      type: 'study',
      status: 'Selesai Dipelajari',
      badge: 'Modul Aktif',
    },
    {
      id: 'e5',
      title: 'Sesi Masuk Akun & Autentikasi',
      desc: `Masuk sebagai ${userProfile.name} (${userProfile.role === 'student' ? userProfile.className : 'Guru'}) pada sistem ChemVerse.`,
      time: studentRec?.loginTime || 'Terbaru',
      type: 'login',
      status: 'Aktif',
      badge: 'Sesi Belajar',
    },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="learning-history-view">
      {/* ── HEADER BANNER ── */}
      <div className="history-hero-banner">
        <div className="history-hero-content">
          <div className="history-hero-pill">
            <Clock size={14} />
            <span>Portofolio & Rekam Jejak Digital</span>
          </div>
          <h1 className="history-hero-title">Riwayat & Progres Belajar</h1>
          <p className="history-hero-desc">
            Pantau perkembangan belajar mandiri, capaian nilai evaluasi formatif kuis, riwayat aktivitas laboratorium virtual, dan status ketuntasan Kurikulum Merdeka.
          </p>
        </div>

        <div className="history-hero-actions">
          <button
            type="button"
            className="btn btn-secondary btn-print-no"
            onClick={handlePrint}
            title="Cetak atau simpan rapor progres belajar"
          >
            <Printer size={16} />
            <span>Cetak Rapor Progres</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onOpenStudySheet('1.6')}
          >
            <RotateCcw size={16} />
            <span>Kerjakan Kuis 1.6</span>
          </button>
        </div>
      </div>

      {/* ── 4 STAT CARDS ROW ── */}
      <div className="history-stats-grid">
        {/* Card 1: Nilai & Skor */}
        <div className="history-stat-card card-score">
          <div className="stat-card-header">
            <span className="stat-card-label">Nilai Evaluasi Formatif</span>
            <div className="stat-icon-circle icon-gold">
              <Award size={18} />
            </div>
          </div>
          <div className="stat-card-main">
            <span className="stat-big-number">{percentage}</span>
            <span className="stat-suffix">/ 100</span>
          </div>
          <div className="stat-card-footer">
            <span className={`kkm-pill ${isPassedKKM ? 'passed' : 'review'}`}>
              {isPassedKKM ? '✓ Tuntas KKM (≥75)' : 'Perlu Remedial / Latihan'}
            </span>
            <span className="stat-subdetail">
              Skor: {currentScore} dari {maxScore} soal
            </span>
          </div>
        </div>

        {/* Card 2: Progres Modul */}
        <div className="history-stat-card card-progress">
          <div className="stat-card-header">
            <span className="stat-card-label">Ketuntasan Modul 1</span>
            <div className="stat-icon-circle icon-indigo">
              <BookOpen size={18} />
            </div>
          </div>
          <div className="stat-card-main">
            <span className="stat-big-number">100%</span>
            <span className="stat-suffix">Selesai</span>
          </div>
          <div className="stat-card-footer">
            <span className="kkm-pill passed">4 / 4 Subtopik Siap</span>
            <span className="stat-subdetail">Fase F Kurikulum Merdeka</span>
          </div>
        </div>

        {/* Card 3: Lab Virtual */}
        <div className="history-stat-card card-lab">
          <div className="stat-card-header">
            <span className="stat-card-label">Simulasi Partikel DC</span>
            <div className="stat-icon-circle icon-cyan">
              <Zap size={18} />
            </div>
          </div>
          <div className="stat-card-main">
            <span className="stat-big-number">Aktif</span>
          </div>
          <div className="stat-card-footer">
            <button
              type="button"
              className="text-link-btn"
              onClick={onOpenVirtualLab}
            >
              <span>Buka Lab Virtual Interaktif →</span>
            </button>
          </div>
        </div>

        {/* Card 4: Siswa & Kelas */}
        <div className="history-stat-card card-profile">
          <div className="stat-card-header">
            <span className="stat-card-label">Identitas Pembelajar</span>
            <div className="stat-icon-circle icon-emerald">
              <User size={18} />
            </div>
          </div>
          <div className="stat-profile-info">
            <strong className="profile-name-text">{userProfile.name}</strong>
            <span className="profile-class-text">
              {userProfile.role === 'student' ? userProfile.className : 'Guru Pembimbing'}
            </span>
          </div>
          <div className="stat-card-footer">
            <span className="login-time-text">
              Login: {studentRec?.loginTime || 'Hari ini'}
            </span>
          </div>
        </div>
      </div>

      {/* ── TAB NAVIGASI DALAM RIWAYAT ── */}
      <div className="history-subnav">
        <button
          type="button"
          className={`history-subnav-btn ${activeTab === 'timeline' ? 'active' : ''}`}
          onClick={() => setActiveTab('timeline')}
        >
          <Clock size={16} />
          <span>Timeline Aktivitas Pembelajaran</span>
        </button>
        <button
          type="button"
          className={`history-subnav-btn ${activeTab === 'evaluasi' ? 'active' : ''}`}
          onClick={() => setActiveTab('evaluasi')}
        >
          <FileText size={16} />
          <span>Rincian Butir Soal Evaluasi ({questions.length} Soal)</span>
        </button>
        <button
          type="button"
          className={`history-subnav-btn ${activeTab === 'kompetensi' ? 'active' : ''}`}
          onClick={() => setActiveTab('kompetensi')}
        >
          <TrendingUp size={16} />
          <span>Pemetaan Kompetensi & Level Kognitif</span>
        </button>
      </div>

      {/* ── PANEL 1: TIMELINE AKTIVITAS ── */}
      {activeTab === 'timeline' && (
        <div className="history-panel-card">
          <div className="timeline-container">
            {timelineEvents.map((ev, idx) => (
              <div key={ev.id} className="timeline-item">
                <div className="timeline-marker-col">
                  <div className={`timeline-dot type-${ev.type}`}>
                    {idx + 1}
                  </div>
                  {idx !== timelineEvents.length - 1 && <div className="timeline-connector" />}
                </div>
                <div className="timeline-card">
                  <div className="timeline-card-header">
                    <h3 className="timeline-title">{ev.title}</h3>
                    <div className="timeline-badges">
                      <span className="timeline-badge-pill">{ev.badge}</span>
                      <span className="timeline-time">{ev.time}</span>
                    </div>
                  </div>
                  <p className="timeline-desc">{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── PANEL 2: RINCIAN BUTIR SOAL EVALUASI ── */}
      {activeTab === 'evaluasi' && (
        <div className="history-panel-card">
          <div className="table-responsive-wrapper">
            <table className="history-questions-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>No.</th>
                  <th>Topik Soal & Kompetensi</th>
                  <th style={{ width: '160px' }}>Tipe Soal</th>
                  <th style={{ width: '130px' }}>Level Kognitif</th>
                  <th style={{ width: '130px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((q, idx) => {
                  let typeLabel = 'Pilihan Ganda';
                  let typeClass = 'badge-mc';
                  if (q.type === 'true_false_table') {
                    typeLabel = 'Tabel Benar-Salah';
                    typeClass = 'badge-tf';
                  } else if (q.type === 'multiple_select') {
                    typeLabel = 'Pilihan Ganda Kompleks';
                    typeClass = 'badge-ms';
                  } else if (q.type === 'matching') {
                    typeLabel = 'Menjodohkan';
                    typeClass = 'badge-match';
                  }

                  const isC5 = q.id === 'pdf3' || q.topic.includes('(C5)');
                  const isC4 = q.topic.includes('(C4)') || q.type !== 'multiple_choice';
                  const cognitiveLevel = isC5 ? 'C5 (Evaluasi)' : isC4 ? 'C4 (Analisis)' : 'C3-C4';

                  return (
                    <tr key={q.id}>
                      <td style={{ fontWeight: 800, color: '#4f46e5' }}>#{idx + 1}</td>
                      <td>
                        <div style={{ fontWeight: 700, color: '#1e293b' }}>{q.title || `Soal ${idx + 1}`}</div>
                        <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px' }}>{q.topic}</div>
                      </td>
                      <td>
                        <span className={`q-type-badge ${typeClass}`}>
                          {typeLabel}
                        </span>
                      </td>
                      <td>
                        <span className="cognitive-badge">{cognitiveLevel}</span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          type="button"
                          className="btn-table-action"
                          onClick={() => onOpenStudySheet('1.6')}
                          title="Buka Lembar Soal"
                        >
                          <span>Buka</span>
                          <ArrowRight size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── PANEL 3: PEMETAAN KOMPETENSI ── */}
      {activeTab === 'kompetensi' && (
        <div className="history-panel-card">
          <div className="competency-grid">
            <div className="competency-card">
              <div className="comp-header">
                <span className="comp-tag">C3 • Menerapkan</span>
                <h4>Penentuan Produk Katode & Anode</h4>
              </div>
              <p>Menerapkan aturan KRAO dan seleksi potensial elektroda standar dalam menentukan zat hasil elektrolisis larutan dan lelehan.</p>
              <div className="comp-status passed">
                <CheckCircle2 size={16} />
                <span>Kompetensi Terpenuhi</span>
              </div>
            </div>

            <div className="competency-card">
              <div className="comp-header">
                <span className="comp-tag">C4 • Menganalisis</span>
                <h4>Analisis Pengaruh Elektroda & Hukum Faraday</h4>
              </div>
              <p>Menganalisis perbedaan elektroda inert versus elektroda aktif serta menghitung hubungan matematis massa zat dengan muatan listrik.</p>
              <div className="comp-status passed">
                <CheckCircle2 size={16} />
                <span>Kompetensi Terpenuhi</span>
              </div>
            </div>

            <div className="competency-card">
              <div className="comp-header">
                <span className="comp-tag">C5 • Mengevaluasi</span>
                <h4>Evaluasi Pernyataan Aliran Elektron & Industri</h4>
              </div>
              <p>Mengevaluasi kebenaran konsep pergerakan muatan dalam larutan serta menganalisis kesalahan prosedur penyepuhan logam (elektroplating).</p>
              <div className="comp-status passed">
                <CheckCircle2 size={16} />
                <span>Kompetensi Terpenuhi</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

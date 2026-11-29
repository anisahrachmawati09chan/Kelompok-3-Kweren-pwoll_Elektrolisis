import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Award,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { QuizQuestion } from '../../data/questionsData';
import { DEFAULT_QUESTIONS } from '../../data/questionsData';
import { Subtopic11Infographic } from './subtopics/Subtopic11Infographic';
import { Subtopic12Infographic } from './subtopics/Subtopic12Infographic';
import { Subtopic13Infographic } from './subtopics/Subtopic13Infographic';

interface LabSheetModalProps {
  initialSubtopicId?: string;
  onClose: () => void;
  questions?: QuizQuestion[];
  onScoreUpdate?: (score: number, maxScore: number) => void;
  studentId?: string; // ID unik siswa untuk menyimpan draft per akun
}

/**
 * LabSheetModal: Lembar Belajar Laboratorium Mandiri Modul 1.
 * Menampilkan:
 * 1. Teori Redoks & Komponen Sel Elektrolisis
 * 2. Cek Pemahaman Dinamis yang terhubung dengan Bank Soal Guru
 * 3. Skor otomatis yang langsung tersinkronisasi ke Dashboard Guru
 */
export const LabSheetModal: React.FC<LabSheetModalProps> = ({
  initialSubtopicId = '1.1',
  onClose,
  questions = DEFAULT_QUESTIONS,
  onScoreUpdate,
  studentId = 'guest',
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialSubtopicId);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Key untuk draft per siswa, agar tidak bercampur antar akun
  const DRAFT_KEY = `chemverse_quiz_draft_${studentId}`;

  // Muat draft jawaban dari localStorage saat modal dibuka
  const loadDraft = useCallback(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          mc: parsed.mc as Record<string, string> || {},
          tf: parsed.tf as Record<string, Record<number, 'benar' | 'salah' | null>> || {},
        };
      }
    } catch { /* abaikan error parse */ }
    return { mc: {}, tf: {} };
  }, [DRAFT_KEY]);

  const draft = loadDraft();

  // State jawaban pilihan ganda dinamis (qId -> 'A' | 'B' | dll)
  const [mcAnswers, setMcAnswers] = useState<Record<string, string>>(draft.mc);

  // State jawaban tabel benar-salah dinamis (qId -> { num: 'benar' | 'salah' })
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<number, 'benar' | 'salah' | null>>>(draft.tf);

  // Simpan draft ke localStorage setiap kali jawaban berubah
  const saveDraft = useCallback(
    (mc: Record<string, string>, tf: Record<string, Record<number, 'benar' | 'salah' | null>>) => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ mc, tf }));
      } catch { /* abaikan error storage */ }
    },
    [DRAFT_KEY]
  );

  // Fokus ke dialog saat terbuka (aksesibilitas) & tangkap tombol Escape
  useEffect(() => {
    const el = dialogRef.current;
    if (el) el.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
      // Focus trap: jaga fokus di dalam dialog
      if (e.key === 'Tab' && el) {
        const focusable = el.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Handler memilih opsi pilihan ganda
  const handleSelectMCOption = (questionId: string, optKey: string) => {
    const updated = { ...mcAnswers, [questionId]: optKey };
    setMcAnswers(updated);
    saveDraft(updated, tfAnswers);
    calcAndNotifyScore(updated, tfAnswers);
  };

  // Handler memilih benar/salah pada tabel
  const handleSelectTF = (questionId: string, statementNum: number, value: 'benar' | 'salah') => {
    const prevQ = tfAnswers[questionId] || {};
    const updatedQ = { ...prevQ, [statementNum]: value };
    const updatedAll = { ...tfAnswers, [questionId]: updatedQ };
    setTfAnswers(updatedAll);
    saveDraft(mcAnswers, updatedAll);
    calcAndNotifyScore(mcAnswers, updatedAll);
  };

  // Hitung skor total dan simpan ke rekam nilai siswa
  const calcAndNotifyScore = (
    currentMC: Record<string, string>,
    currentTF: Record<string, Record<number, 'benar' | 'salah' | null>>
  ) => {
    let score = 0;
    questions.forEach((q) => {
      if (q.type === 'multiple_choice') {
        const chosenKey = currentMC[q.id];
        const correctOpt = q.options.find((opt) => opt.isCorrect)?.key;
        if (chosenKey && chosenKey === correctOpt) {
          score += 1;
        }
      } else if (q.type === 'true_false_table') {
        const answersForQ = currentTF[q.id] || {};
        const allCorrect = q.statements.every((st) => answersForQ[st.num] === st.correct);
        if (allCorrect) {
          score += 1;
        }
      }
    });

    if (onScoreUpdate) {
      onScoreUpdate(score, questions.length);
    }
  };

  const handleResetQuiz = () => {
    setMcAnswers({});
    setTfAnswers({});
    // Hapus juga draft yang tersimpan agar skor tidak tercampur
    try { localStorage.removeItem(DRAFT_KEY); } catch { /* abaikan */ }
    if (onScoreUpdate) {
      onScoreUpdate(0, questions.length);
    }
  };

  // Hitung jumlah jawaban benar saat ini untuk tampilan
  let currentScore = 0;
  questions.forEach((q) => {
    if (q.type === 'multiple_choice') {
      const chosenKey = mcAnswers[q.id];
      const correctOpt = q.options.find((opt) => opt.isCorrect)?.key;
      if (chosenKey && chosenKey === correctOpt) currentScore += 1;
    } else if (q.type === 'true_false_table') {
      const answersForQ = tfAnswers[q.id] || {};
      const allCorrect = q.statements.every((st) => answersForQ[st.num] === st.correct);
      if (allCorrect) currentScore += 1;
    }
  });

  const tabs = [
    { id: '1.1', label: '1.1 Reaksi Redoks' },
    { id: '1.2', label: '1.2 Volta vs Elektrolisis' },
    { id: '1.3', label: '1.3 Komponen Sel' },
    { id: '1.4', label: `1.4 Cek Pemahaman (${questions.length} Soal)` },
  ];

  return (
    <div className="lab-modal-backdrop" role="dialog" aria-modal="true" aria-label="Lembar Belajar Dasar Elektrokimia" ref={dialogRef} tabIndex={-1}>
      <div className="lab-modal-window">
        {/* Header Lembar Kerja */}
        <div className="lab-modal-header">
          <div className="modal-title-group">
            <div className="modal-badge-row">
              <span className="badge badge-primary">LEMBAR KERJA SISWA</span>
              <span className="badge badge-success">MODUL 1 AKTIF</span>
            </div>
            <h2 className="modal-main-title">Dasar Elektrokimia: Sel Elektrolisis</h2>
            <p className="modal-subtitle">Kimia SMA Kelas 12 • Fase F Kurikulum Merdeka</p>
          </div>

          <button
            type="button"
            className="btn-modal-close"
            onClick={onClose}
            aria-label="Tutup lembar belajar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigasi Subtopik */}
        <div className="modal-tab-bar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`modal-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Konten Lembar Laboratorium */}
        <div className="lab-modal-scrollable-content">
          {/* BAGIAN 1.1: REAKSI REDOKS (SESUAI GAMBAR 2) */}
          {activeTab === '1.1' && (
            <Subtopic11Infographic onNext={() => setActiveTab('1.2')} />
          )}

          {/* BAGIAN 1.2: VOLTA VS ELEKTROLISIS (SESUAI GAMBAR 3) */}
          {activeTab === '1.2' && (
            <Subtopic12Infographic
              onPrev={() => setActiveTab('1.1')}
              onNext={() => setActiveTab('1.3')}
            />
          )}

          {/* BAGIAN 1.3: KOMPONEN UTAMA SEL ELEKTROLISIS (SESUAI GAMBAR 4) */}
          {activeTab === '1.3' && (
            <Subtopic13Infographic
              onPrev={() => setActiveTab('1.2')}
              onNext={() => setActiveTab('1.4')}
            />
          )}

          {/* BAGIAN 1.4: CEK PEMAHAMAN DINAMIS (TERHUBUNG KE BANK SOAL GURU) */}
          {activeTab === '1.4' && (
            <div className="lab-sheet-view">
              <div className="sheet-section-title">
                <span className="part-number">Bagian 1.4</span>
                <h3>Cek Pemahaman & Latihan Konsep Elektrolisis</h3>
              </div>

              {/* Header Skor & Evaluasi */}
              <div className="quiz-section-header">
                <div>
                  <strong>Bank Latihan Formatif Elektrokimia</strong>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Kerjakan {questions.length} soal berikut. Nilai Anda langsung tercatat di panel guru.
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span className="quiz-score-pill">
                    <Award size={16} />
                    <span>
                      Skor: {currentScore} / {questions.length} Soal Selesai
                    </span>
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleResetQuiz}
                    title="Ulangi Pengerjaan Soal"
                  >
                    <RotateCcw size={14} />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {/* RENDER DINAMIS SEMUA SOAL DARI BANK SOAL */}
              {questions.map((q, idx) => {
                if (q.type === 'multiple_choice') {
                  const chosenKey = mcAnswers[q.id];
                  const correctOpt = q.options.find((opt) => opt.isCorrect)?.key;
                  const isAnswered = Boolean(chosenKey);
                  const isCorrect = chosenKey === correctOpt;

                  return (
                    <div key={q.id} className="quiz-question-box">
                      <div className="q-header-row">
                        <span className="q-number-pill">{q.title || `Soal ${idx + 1}`}</span>
                        <span className="q-topic-tag">{q.topic}</span>
                      </div>

                      <div className="q-prompt-text">{q.questionText}</div>

                      <div className="q-options-list">
                        {q.options.map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            className={`q-option-item ${
                              chosenKey === opt.key
                                ? opt.isCorrect
                                  ? 'selected-correct'
                                  : 'selected-wrong'
                                : ''
                            }`}
                            onClick={() => handleSelectMCOption(q.id, opt.key)}
                          >
                            <span className="option-badge-key">{opt.key}</span>
                            <span>{opt.text}</span>
                          </button>
                        ))}
                      </div>

                      {/* Panel Pembahasan Otomatis */}
                      {isAnswered && (
                        <div
                          className={`q-explanation-panel ${
                            isCorrect ? 'feedback-correct' : 'feedback-incorrect'
                          }`}
                        >
                          <div className="explanation-header">
                            {isCorrect ? (
                              <>
                                <CheckCircle2 size={18} />
                                <span>Jawaban Anda Benar ({correctOpt})!</span>
                              </>
                            ) : (
                              <>
                                <AlertTriangle size={18} />
                                <span>Jawaban Belum Tepat. Kunci yang benar adalah {correctOpt}.</span>
                              </>
                            )}
                          </div>
                          <div className="explanation-steps">
                            <strong>Pembahasan Soal:</strong>
                            <p style={{ margin: '0.4rem 0', lineHeight: 1.5 }}>{q.explanation}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                // Jika Tipe Tabel Benar-Salah (Soal 4)
                if (q.type === 'true_false_table') {
                  const answersForQ = tfAnswers[q.id] || {};
                  const correctCount = q.statements.filter((st) => answersForQ[st.num] === st.correct).length;
                  const isAllCorrect = correctCount === q.statements.length;

                  return (
                    <div key={q.id} className="quiz-question-box">
                      <div className="q-header-row">
                        <span className="q-number-pill">{q.title || `Soal ${idx + 1}`}</span>
                        <span className="q-topic-tag">{q.topic}</span>
                      </div>

                      <div className="q-prompt-text">{q.questionText}</div>

                      <div className="tf-table-wrapper">
                        <table className="tf-interactive-table">
                          <thead>
                            <tr>
                              <th style={{ width: '45px' }}>No.</th>
                              <th>Pernyataan</th>
                              <th className="tf-actions-col">Pilihan Anda</th>
                            </tr>
                          </thead>
                          <tbody>
                            {q.statements.map((item) => {
                              const currentVal = answersForQ[item.num];
                              const isAnsweredRow = currentVal !== undefined && currentVal !== null;
                              const isCorrectRow = currentVal === item.correct;

                              return (
                                <tr key={item.num}>
                                  <td style={{ fontWeight: 700, color: 'var(--text-muted)' }}>
                                    {item.num}.
                                  </td>
                                  <td className="tf-statement-col">
                                    <div>{item.text}</div>
                                    {isAnsweredRow && (
                                      <div
                                        className={`tf-row-feedback ${
                                          isCorrectRow ? 'correct-text' : 'wrong-text'
                                        }`}
                                      >
                                        {isCorrectRow ? (
                                          <CheckCircle2 size={13} />
                                        ) : (
                                          <AlertTriangle size={13} />
                                        )}
                                        <span>{item.reason}</span>
                                      </div>
                                    )}
                                  </td>
                                  <td className="tf-actions-col">
                                    <div className="tf-btn-group">
                                      <button
                                        type="button"
                                        className={`tf-toggle-btn ${
                                          currentVal === 'benar' ? 'active-true' : ''
                                        }`}
                                        onClick={() => handleSelectTF(q.id, item.num, 'benar')}
                                      >
                                        Benar
                                      </button>
                                      <button
                                        type="button"
                                        className={`tf-toggle-btn ${
                                          currentVal === 'salah' ? 'active-false' : ''
                                        }`}
                                        onClick={() => handleSelectTF(q.id, item.num, 'salah')}
                                      >
                                        Salah
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.25rem',
                          fontSize: '0.85rem',
                        }}
                      >
                        <span style={{ color: 'var(--text-secondary)' }}>
                          Pernyataan Benar: <strong>{correctCount} dari {q.statements.length}</strong>
                        </span>
                        {isAllCorrect && (
                          <span
                            style={{
                              color: 'var(--status-success-text)',
                              fontWeight: 700,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                            }}
                          >
                            <CheckCircle2 size={16} />
                            <span>Sempurna! Seluruh pernyataan telah dianalisis dengan tepat.</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                }

                return null;
              })}

              {/* Box Selesai & Motivasi Belajar */}
              <div className="modal-finish-box">
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary-100)',
                    color: 'var(--primary-700)',
                    marginBottom: '0.75rem',
                  }}
                >
                  <Sparkles size={24} />
                </div>
                <h4>
                  {currentScore === questions.length
                    ? `Luar Biasa! Seluruh ${questions.length} Soal Berhasil Dituntaskan!`
                    : `Skor Anda: ${currentScore} dari ${questions.length} Soal`}
                </h4>
                <p>
                  Hasil latihan Anda otomatis terekam dan dapat dipantau oleh guru di Panel Guru ChemVerse.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-lg"
                    onClick={onClose}
                  >
                    <CheckCircle2 size={18} />
                    <span>Kembali ke Beranda ChemVerse</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-lg"
                    onClick={handleResetQuiz}
                  >
                    <RotateCcw size={16} />
                    <span>Ulangi Seluruh Soal</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

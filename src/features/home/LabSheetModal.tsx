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
import type { MultipleSelectQuestion, MatchingQuestion } from '../../data/questionsData';
import { Subtopic11Infographic } from './subtopics/Subtopic11Infographic';
import { Subtopic12Infographic } from './subtopics/Subtopic12Infographic';
import { Subtopic13Infographic } from './subtopics/Subtopic13Infographic';
import { Subtopic14Infographic } from './subtopics/Subtopic14Infographic';
import { Subtopic15Infographic } from './subtopics/Subtopic15Infographic';

interface LabSheetModalProps {
  initialSubtopicId?: string;
  onClose: () => void;
  questions?: QuizQuestion[];
  onScoreUpdate?: (
    score: number,
    maxScore: number,
    wrongCount?: number,
    wrongQuestions?: string[]
  ) => void;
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
          mc: (parsed.mc as Record<string, string>) || {},
          tf: (parsed.tf as Record<string, Record<number, 'benar' | 'salah' | null>>) || {},
          ms: (parsed.ms as Record<string, string[]>) || {},
          match: (parsed.match as Record<string, Record<number, string>>) || {},
          submitted: Boolean(parsed.submitted),
        };
      }
    } catch { /* abaikan error parse */ }
    return { mc: {}, tf: {}, ms: {}, match: {}, submitted: false };
  }, [DRAFT_KEY]);

  const draft = loadDraft();

  // State jawaban pilihan ganda dinamis (qId -> 'A' | 'B' | dll)
  const [mcAnswers, setMcAnswers] = useState<Record<string, string>>(draft.mc);

  // State jawaban tabel benar-salah dinamis (qId -> { num: 'benar' | 'salah' })
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<number, 'benar' | 'salah' | null>>>(draft.tf);

  // State jawaban pilihan ganda kompleks / multiple select (qId -> Set of chosen keys)
  const [msAnswers, setMsAnswers] = useState<Record<string, string[]>>(draft.ms || {});

  // State jawaban menjodohkan / matching (qId -> { num: chosenKey })
  const [matchAnswers, setMatchAnswers] = useState<Record<string, Record<number, string>>>(draft.match || {});

  // Pembahasan, skor, dan kesalahan hanya dibuka setelah semua soal dikumpulkan di akhir
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(draft.submitted);
  const [submitWarning, setSubmitWarning] = useState<string | null>(null);

  // Simpan draft ke localStorage setiap kali jawaban berubah
  const saveDraft = useCallback(
    (
      mc: Record<string, string>,
      tf: Record<string, Record<number, 'benar' | 'salah' | null>>,
      ms: Record<string, string[]>,
      match: Record<string, Record<number, string>>,
      submitted: boolean = false,
    ) => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ mc, tf, ms, match, submitted }));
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
    if (isQuizSubmitted) return;
    const updated = { ...mcAnswers, [questionId]: optKey };
    setMcAnswers(updated);
    setSubmitWarning(null);
    saveDraft(updated, tfAnswers, msAnswers, matchAnswers, false);
  };

  // Handler memilih benar/salah pada tabel
  const handleSelectTF = (questionId: string, statementNum: number, value: 'benar' | 'salah') => {
    if (isQuizSubmitted) return;
    const prevQ = tfAnswers[questionId] || {};
    const updatedQ = { ...prevQ, [statementNum]: value };
    const updatedAll = { ...tfAnswers, [questionId]: updatedQ };
    setTfAnswers(updatedAll);
    setSubmitWarning(null);
    saveDraft(mcAnswers, updatedAll, msAnswers, matchAnswers, false);
  };

  // Handler toggle pilihan ganda kompleks (multiple select)
  const handleToggleMSOption = (questionId: string, optKey: string) => {
    if (isQuizSubmitted) return;
    const prev = msAnswers[questionId] || [];
    const isSelected = prev.includes(optKey);
    const updated = isSelected ? prev.filter((k) => k !== optKey) : [...prev, optKey];
    const updatedAll = { ...msAnswers, [questionId]: updated };
    setMsAnswers(updatedAll);
    setSubmitWarning(null);
    saveDraft(mcAnswers, tfAnswers, updatedAll, matchAnswers, false);
  };

  // Handler pilih pasangan menjodohkan
  const handleSelectMatch = (questionId: string, pairNum: number, chosenKey: string) => {
    if (isQuizSubmitted) return;
    const prevQ = matchAnswers[questionId] || {};
    const updatedQ = { ...prevQ, [pairNum]: chosenKey };
    const updatedAll = { ...matchAnswers, [questionId]: updatedQ };
    setMatchAnswers(updatedAll);
    setSubmitWarning(null);
    saveDraft(mcAnswers, tfAnswers, msAnswers, updatedAll, false);
  };

  // Cek apakah satu soal sudah dijawab lengkap
  const isQuestionComplete = (q: QuizQuestion): boolean => {
    if (q.type === 'multiple_choice') {
      return Boolean(mcAnswers[q.id]);
    }
    if (q.type === 'true_false_table') {
      const ans = tfAnswers[q.id] || {};
      return q.statements.every((st) => ans[st.num] === 'benar' || ans[st.num] === 'salah');
    }
    if (q.type === 'multiple_select') {
      const msQ = q as MultipleSelectQuestion;
      return (msAnswers[q.id] || []).length >= msQ.requiredCount;
    }
    if (q.type === 'matching') {
      const mQ = q as MatchingQuestion;
      const ans = matchAnswers[q.id] || {};
      return mQ.pairs.every((p) => Boolean(ans[p.num]));
    }
    return false;
  };

  // Hitung skor, jumlah kesalahan, dan daftar soal yang salah
  const evaluateQuiz = () => {
    let score = 0;
    const wrongQuestions: string[] = [];

    questions.forEach((q, idx) => {
      let isCorrect = false;
      if (q.type === 'multiple_choice') {
        const chosenKey = mcAnswers[q.id];
        const correctOpt = q.options.find((opt) => opt.isCorrect)?.key;
        isCorrect = Boolean(chosenKey && chosenKey === correctOpt);
      } else if (q.type === 'true_false_table') {
        const answersForQ = tfAnswers[q.id] || {};
        isCorrect = q.statements.every((st) => answersForQ[st.num] === st.correct);
      } else if (q.type === 'multiple_select') {
        const msQ = q as MultipleSelectQuestion;
        const chosen = msAnswers[q.id] || [];
        const correctKeys = msQ.options.filter((o) => o.isCorrect).map((o) => o.key).sort();
        const chosenSorted = [...chosen].sort();
        isCorrect =
          correctKeys.length === chosenSorted.length &&
          correctKeys.every((k, i) => k === chosenSorted[i]);
      } else if (q.type === 'matching') {
        const mQ = q as MatchingQuestion;
        const ans = matchAnswers[q.id] || {};
        isCorrect = mQ.pairs.every((p) => ans[p.num] === p.correctKey);
      }

      if (isCorrect) {
        score += 1;
      } else {
        wrongQuestions.push(q.title || `Soal ${idx + 1}`);
      }
    });

    return {
      score,
      wrongCount: questions.length - score,
      wrongQuestions,
    };
  };

  // Handler submit seluruh soal di akhir untuk membuka pembahasan dan mengirim skor + kesalahan ke guru
  const handleSubmitQuiz = () => {
    const incompleteTitles = questions
      .map((q, idx) => (isQuestionComplete(q) ? null : q.title || `Soal ${idx + 1}`))
      .filter((title): title is string => Boolean(title));

    if (incompleteTitles.length > 0) {
      setSubmitWarning(
        `Kerjakan seluruh soal terlebih dahulu sebelum melihat pembahasan. Soal belum lengkap: ${incompleteTitles.join(', ')}.`
      );
      return;
    }

    setSubmitWarning(null);
    setIsQuizSubmitted(true);
    saveDraft(mcAnswers, tfAnswers, msAnswers, matchAnswers, true);

    const { score, wrongCount, wrongQuestions } = evaluateQuiz();
    if (onScoreUpdate) {
      onScoreUpdate(score, questions.length, wrongCount, wrongQuestions);
    }
  };

  const handleResetQuiz = () => {
    setMcAnswers({});
    setTfAnswers({});
    setMsAnswers({});
    setMatchAnswers({});
    setIsQuizSubmitted(false);
    setSubmitWarning(null);
    // Hapus juga draft yang tersimpan agar skor tidak tercampur
    try { localStorage.removeItem(DRAFT_KEY); } catch { /* abaikan */ }
  };

  const answeredQuestionsCount = questions.filter((q) => isQuestionComplete(q)).length;
  const { score: currentScore, wrongCount, wrongQuestions } = evaluateQuiz();

  const tabs = [
    { id: '1.1', label: '1.1 Reaksi Redoks' },
    { id: '1.2', label: '1.2 Volta vs Elektrolisis' },
    { id: '1.3', label: '1.3 Komponen Sel' },
    { id: '1.4', label: '1.4 Hukum Faraday 1 dan 2' },
    { id: '1.5', label: '1.5 Penggunaan Sel Elektrolisis dalam Industri' },
    { id: '1.6', label: `1.6 Cek Pemahaman (${questions.length} Soal)` },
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

          {/* BAGIAN 1.4: HUKUM FARADAY 1 DAN 2 */}
          {activeTab === '1.4' && (
            <Subtopic14Infographic
              onPrev={() => setActiveTab('1.3')}
              onNext={() => setActiveTab('1.5')}
            />
          )}

          {/* BAGIAN 1.5: PENGGUNAAN SEL ELEKTROLISIS DALAM INDUSTRI */}
          {activeTab === '1.5' && (
            <Subtopic15Infographic
              onPrev={() => setActiveTab('1.4')}
              onNext={() => setActiveTab('1.6')}
            />
          )}

          {/* BAGIAN 1.6: CEK PEMAHAMAN DINAMIS (TERHUBUNG KE BANK SOAL GURU) */}
          {activeTab === '1.6' && (
            <div className="lab-sheet-view">
              <div className="sheet-section-title">
                <span className="part-number">Bagian 1.6</span>
                <h3>Cek Pemahaman & Latihan Konsep Elektrolisis</h3>
              </div>

              {/* Header Skor & Evaluasi */}
              <div className="quiz-section-header">
                <div>
                  <strong>Bank Latihan Formatif Elektrokimia</strong>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {isQuizSubmitted
                      ? `Pembahasan dibuka! Skor & jumlah kesalahan Anda telah tercatat di Dashboard Guru.`
                      : `Kerjakan seluruh ${questions.length} soal terlebih dahulu, lalu tekan "Selesai & Lihat Pembahasan" di bagian akhir.`}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span className="quiz-score-pill">
                    <Award size={16} />
                    <span>
                      {isQuizSubmitted
                        ? `Skor: ${currentScore} / ${questions.length} (Salah: ${wrongCount})`
                        : `Terjawab: ${answeredQuestionsCount} / ${questions.length} Soal`}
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

              {/* Ringkasan Hasil & Kesalahan di Atas (muncul setelah submit) */}
              {isQuizSubmitted && (
                <div
                  className={`q-explanation-panel ${
                    wrongCount === 0 ? 'feedback-correct' : 'feedback-incorrect'
                  }`}
                  style={{ marginBottom: '1.25rem' }}
                >
                  <div className="explanation-header">
                    {wrongCount === 0 ? (
                      <>
                        <CheckCircle2 size={18} />
                        <span>Sempurna! Semua {questions.length} soal benar (0 kesalahan).</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={18} />
                        <span>
                          Skor Anda: {currentScore} / {questions.length} • Jumlah Kesalahan: {wrongCount} Soal
                        </span>
                      </>
                    )}
                  </div>
                  <div className="explanation-steps">
                    {wrongQuestions.length > 0 ? (
                      <p style={{ margin: '0.25rem 0 0' }}>
                        <strong>Soal dengan kesalahan:</strong> {wrongQuestions.join(', ')}. Simak pembahasan lengkap di setiap nomor di bawah ini.
                      </p>
                    ) : (
                      <p style={{ margin: '0.25rem 0 0' }}>
                        Seluruh soal berhasil Anda jawab dengan tepat. Nilai dan rekap sudah masuk ke Dashboard Guru.
                      </p>
                    )}
                  </div>
                </div>
              )}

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
                        {q.options.map((opt) => {
                          const isSelected = chosenKey === opt.key;
                          let optionClass = '';
                          if (isQuizSubmitted) {
                            if (isSelected && opt.isCorrect) optionClass = 'selected-correct';
                            else if (isSelected && !opt.isCorrect) optionClass = 'selected-wrong';
                          } else if (isSelected) {
                            optionClass = 'selected-pending';
                          }

                          return (
                            <button
                              key={opt.key}
                              type="button"
                              disabled={isQuizSubmitted}
                              className={`q-option-item ${optionClass}`}
                              onClick={() => handleSelectMCOption(q.id, opt.key)}
                            >
                              <span className="option-badge-key">{opt.key}</span>
                              <span>{opt.text}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Panel Pembahasan hanya tampil di akhir setelah semua soal dikumpulkan */}
                      {isQuizSubmitted && isAnswered && (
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
                                    {isQuizSubmitted && isAnsweredRow && (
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
                                        disabled={isQuizSubmitted}
                                        className={`tf-toggle-btn ${
                                          currentVal === 'benar'
                                            ? isQuizSubmitted
                                              ? 'active-true'
                                              : 'active-pending'
                                            : ''
                                        }`}
                                        onClick={() => handleSelectTF(q.id, item.num, 'benar')}
                                      >
                                        Benar
                                      </button>
                                      <button
                                        type="button"
                                        disabled={isQuizSubmitted}
                                        className={`tf-toggle-btn ${
                                          currentVal === 'salah'
                                            ? isQuizSubmitted
                                              ? 'active-false'
                                              : 'active-pending'
                                            : ''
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

                      {isQuizSubmitted && (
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
                      )}
                    </div>
                  );
                }

                // Jika Tipe Pilihan Ganda Kompleks (multiple_select)
                if (q.type === 'multiple_select') {
                  const msQ = q as MultipleSelectQuestion;
                  const chosenKeys = msAnswers[q.id] || [];
                  const correctKeys = msQ.options.filter((opt) => opt.isCorrect).map((opt) => opt.key);
                  const isSubmitted = chosenKeys.length >= msQ.requiredCount;
                  const isAllCorrect =
                    chosenKeys.length === correctKeys.length &&
                    correctKeys.every((k) => chosenKeys.includes(k));

                  return (
                    <div key={q.id} className="quiz-question-box">
                      <div className="q-header-row">
                        <span className="q-number-pill">{q.title || `Soal ${idx + 1}`}</span>
                        <span className="q-topic-tag">{q.topic}</span>
                        <span style={{ marginLeft: 'auto', fontSize: '0.75rem', padding: '3px 9px', borderRadius: '12px', background: '#ede9fe', color: '#6d28d9', fontWeight: 700 }}>
                          Pilihan Ganda Kompleks ({chosenKeys.length}/{msQ.requiredCount} Dipilih)
                        </span>
                      </div>

                      <div className="q-prompt-text" style={{ whiteSpace: 'pre-line' }}>{q.questionText}</div>

                      <div className="q-options-list">
                        {msQ.options.map((opt) => {
                          const isSelected = chosenKeys.includes(opt.key);
                          const isCorrectOption = opt.isCorrect;

                          let statusClass = '';
                          if (isQuizSubmitted && isSubmitted) {
                            if (isSelected && isCorrectOption) statusClass = 'selected-correct';
                            else if (isSelected && !isCorrectOption) statusClass = 'selected-wrong';
                            else if (!isSelected && isCorrectOption) statusClass = 'highlight-missed-correct';
                          } else if (isSelected) {
                            statusClass = 'selected-pending';
                          }

                          return (
                            <button
                              key={opt.key}
                              type="button"
                              disabled={isQuizSubmitted}
                              className={`q-option-item ${statusClass}`}
                              onClick={() => handleToggleMSOption(q.id, opt.key)}
                              style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}
                            >
                              <div
                                style={{
                                  width: '20px',
                                  height: '20px',
                                  borderRadius: '5px',
                                  border: isSelected ? '2px solid #6366f1' : '2px solid #cbd5e1',
                                  backgroundColor: isSelected ? '#6366f1' : '#fff',
                                  color: '#fff',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '0.75rem',
                                  fontWeight: 800,
                                  flexShrink: 0,
                                  marginTop: '2px',
                                }}
                              >
                                {isSelected ? '✓' : ''}
                              </div>
                              <span className="option-badge-key">{opt.key}</span>
                              <span style={{ textAlign: 'left', flex: 1 }}>{opt.text}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Info & Feedback hanya tampil di akhir setelah submit */}
                      {isQuizSubmitted && isSubmitted && (
                        <div
                          className={`q-explanation-panel ${
                            isAllCorrect ? 'feedback-correct' : 'feedback-incorrect'
                          }`}
                        >
                          <div className="explanation-header">
                            {isAllCorrect ? (
                              <>
                                <CheckCircle2 size={18} />
                                <span>Jawaban Anda Tepat ({correctKeys.join(', ')})!</span>
                              </>
                            ) : (
                              <>
                                <AlertTriangle size={18} />
                                <span>Kunci jawaban yang benar: {correctKeys.join(', ')}.</span>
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

                // Jika Tipe Menjodohkan (matching)
                if (q.type === 'matching') {
                  const mQ = q as MatchingQuestion;
                  const currentPairs = matchAnswers[q.id] || {};
                  const answeredCount = Object.keys(currentPairs).length;
                  const isAllAnswered = answeredCount === mQ.pairs.length;
                  const isAllCorrect =
                    isAllAnswered && mQ.pairs.every((p) => currentPairs[p.num] === p.correctKey);

                  return (
                    <div key={q.id} className="quiz-question-box">
                      <div className="q-header-row">
                        <span className="q-number-pill">{q.title || `Soal ${idx + 1}`}</span>
                        <span className="q-topic-tag">{q.topic}</span>
                        <span style={{ marginLeft: 'auto', fontSize: '0.75rem', padding: '3px 9px', borderRadius: '12px', background: '#dcfce7', color: '#15803d', fontWeight: 700 }}>
                          Menjodohkan ({answeredCount}/{mQ.pairs.length} Terpasang)
                        </span>
                      </div>

                      <div className="q-prompt-text">{q.questionText}</div>

                      {/* Tabel Referensi Kolom B (Pilihan Analisis) */}
                      <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px', margin: '12px 0' }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                          Pilihan Jawaban (Kolom B):
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                          {mQ.rightOptions.map((opt) => (
                            <div key={opt.key} style={{ display: 'flex', gap: '8px', fontSize: '0.84rem', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '6px 10px' }}>
                              <strong style={{ color: '#4f46e5' }}>{opt.key}.</strong>
                              <span style={{ color: '#334155' }}>{opt.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Daftar Baris Pasangan (Kolom A -> Pilih Jawaban B) */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                        {mQ.pairs.map((pair) => {
                          const chosenKey = currentPairs[pair.num];
                          const isPairAnswered = Boolean(chosenKey);
                          const isPairCorrect = chosenKey === pair.correctKey;

                          return (
                            <div
                              key={pair.num}
                              style={{
                                background: '#fff',
                                border: '1.5px solid #e2e8f0',
                                borderRadius: '10px',
                                padding: '12px 14px',
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '12px',
                              }}
                            >
                              <div style={{ display: 'flex', gap: '10px', flex: '1 1 280px', alignItems: 'flex-start' }}>
                                <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#ede9fe', color: '#6d28d9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', flexShrink: 0 }}>
                                  {pair.num}
                                </span>
                                <div>
                                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1e293b' }}>
                                    {pair.leftText}
                                  </div>
                                  {isQuizSubmitted && isPairAnswered && isAllAnswered && (
                                    <div style={{ fontSize: '0.78rem', marginTop: '4px', color: isPairCorrect ? '#16a34a' : '#dc2626', fontWeight: 600 }}>
                                      {isPairCorrect ? `✓ Pasangan tepat (${pair.correctKey})` : `✗ Belum tepat. Kunci: ${pair.correctKey}`}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Pilihan Tombol Opsi Kolom B (A, B, C, D) */}
                              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.78rem', color: '#64748b', marginRight: '4px' }}>Pasangkan:</span>
                                {mQ.rightOptions.map((opt) => {
                                  const isSelected = chosenKey === opt.key;
                                  return (
                                    <button
                                      key={opt.key}
                                      type="button"
                                      disabled={isQuizSubmitted}
                                      onClick={() => handleSelectMatch(q.id, pair.num, opt.key)}
                                      style={{
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '8px',
                                        border: isSelected ? '2px solid #4f46e5' : '1px solid #cbd5e1',
                                        background: isSelected ? '#4f46e5' : '#fff',
                                        color: isSelected ? '#fff' : '#334155',
                                        fontWeight: 700,
                                        fontSize: '0.82rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.15s ease',
                                      }}
                                      title={`${opt.key}: ${opt.text}`}
                                    >
                                      {opt.key}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Feedback Menjodohkan hanya tampil di akhir setelah submit */}
                      {isQuizSubmitted && isAllAnswered && (
                        <div
                          className={`q-explanation-panel ${
                            isAllCorrect ? 'feedback-correct' : 'feedback-incorrect'
                          }`}
                          style={{ marginTop: '14px' }}
                        >
                          <div className="explanation-header">
                            {isAllCorrect ? (
                              <>
                                <CheckCircle2 size={18} />
                                <span>Seluruh pasangan Anda BENAR!</span>
                              </>
                            ) : (
                              <>
                                <AlertTriangle size={18} />
                                <span>
                                  Kunci Pasangan: {mQ.pairs.map((p) => `${p.num}–${p.correctKey}`).join(', ')}
                                </span>
                              </>
                            )}
                          </div>
                          <div className="explanation-steps">
                            <strong>Pembahasan Menjodohkan:</strong>
                            <p style={{ margin: '0.4rem 0', lineHeight: 1.5 }}>{q.explanation}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return null;
              })}

              {/* Box Submit di Akhir / Ringkasan Skor & Kesalahan */}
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

                {!isQuizSubmitted ? (
                  <>
                    <h4>
                      {answeredQuestionsCount === questions.length
                        ? `Seluruh ${questions.length} Soal Sudah Terjawab!`
                        : `Progress Pengerjaan: ${answeredQuestionsCount} dari ${questions.length} Soal`}
                    </h4>
                    <p>
                      Kerjakan semua soal terlebih dahulu, lalu tekan tombol di bawah untuk melihat pembahasan lengkap sekaligus mengirim skor dan rekap kesalahan Anda ke Dashboard Guru.
                    </p>
                    {submitWarning && (
                      <div
                        role="alert"
                        style={{
                          margin: '0 auto 1rem',
                          maxWidth: '560px',
                          padding: '0.7rem 1rem',
                          borderRadius: '10px',
                          backgroundColor: '#fef2f2',
                          border: '1px solid #fecaca',
                          color: '#b91c1c',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                        }}
                      >
                        {submitWarning}
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-lg"
                        onClick={handleSubmitQuiz}
                      >
                        <CheckCircle2 size={18} />
                        <span>Selesai &amp; Lihat Pembahasan</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-lg"
                        onClick={handleResetQuiz}
                      >
                        <RotateCcw size={16} />
                        <span>Reset Jawaban</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h4>
                      {wrongCount === 0
                        ? `Luar Biasa! Semua ${questions.length} Soal Benar (0 Kesalahan)!`
                        : `Skor Akhir: ${currentScore} / ${questions.length} • Kesalahan: ${wrongCount} Soal`}
                    </h4>
                    <p>
                      {wrongQuestions.length > 0
                        ? `Soal dengan kesalahan: ${wrongQuestions.join(', ')}. Hasil skor dan kesalahan ini sudah tersinkronisasi ke Dashboard Guru.`
                        : 'Hasil latihan Anda otomatis terekam dan dapat dipantau oleh guru di Panel Guru ChemVerse.'}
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
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

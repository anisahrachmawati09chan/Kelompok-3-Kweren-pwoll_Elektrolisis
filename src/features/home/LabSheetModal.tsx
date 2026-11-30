import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Award,
  RotateCcw,
  Zap,
  Lightbulb,
  Calculator,
  Check,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ReactionEquation } from '../../components/chemistry/ReactionEquation';
import { MathFraction } from '../../components/chemistry/MathFraction';
import { ElectrolysisSimulator } from '../simulation/ElectrolysisSimulator';
import { CHAPTERS_DATA } from '../../data/courseData';
import {
  DEFAULT_QUESTIONS,
  type QuizQuestion,
  type MultipleSelectQuestion,
  type MatchingQuestion,
} from '../../data/questionsData';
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
 * LabSheetModal: Tampilan Belajar Layar Penuh (Full Screen) untuk SEMUA Modul Belajar
 * Mencakup:
 * - Modul 1: Dasar Elektrokimia (Redoks, Volta vs Elektrolisis, Komponen, Cek Pemahaman, Simulasi)
 * - Modul 2: Cara Kerja Sel Elektrolisis (Sumber DC, Muatan Elektroda, Aliran Elektron, Simulasi Rangkaian)
 * - Modul 3: Prediksi Reaksi & Produk (Lelehan, Larutan Inert & Aktif, Simulasi Produk)
 * - Modul 4: Hukum Faraday & Stoikiometri (Faraday I & II, Contoh Soal, Kalkulator Interaktif)
 * - Modul 5: Penerapan Industri (Penyepuhan, Pemurnian Tembaga, Industri Klor-Alkali, Evaluasi)
 */
export const LabSheetModal: React.FC<LabSheetModalProps> = ({
  initialSubtopicId = '1.1',
  onClose,
  questions = DEFAULT_QUESTIONS,
  onScoreUpdate,
  studentId = 'guest',
}) => {
  // Hitung chapter awal dari initialSubtopicId (misal "2.1" -> 2)
  const getChapterIdFromSubtopic = (id: string): number => {
    const num = parseInt(id.split('.')[0], 10);
    return isNaN(num) || num < 1 || num > 5 ? 1 : num;
  };

  const [activeChapterId, setActiveChapterId] = useState<number>(() =>
    getChapterIdFromSubtopic(initialSubtopicId)
  );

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
          ms: parsed.ms as Record<string, string[]> || {},
          match: parsed.match as Record<string, Record<number, string>> || {},
        };
      }
    } catch { /* abaikan error parse */ }
    return { mc: {}, tf: {}, ms: {}, match: {} };
  }, [DRAFT_KEY]);

  const draft = loadDraft();

  // Handler pergantian bab modul
  const handleSwitchChapter = (chapterId: number) => {
    setActiveChapterId(chapterId);
    const chapter = CHAPTERS_DATA.find((c) => c.id === chapterId);
    if (chapter && chapter.subtopics.length > 0) {
      setActiveTab(chapter.subtopics[0].id);
    }
  };

  // State jawaban pilihan ganda dinamis (qId -> 'A' | 'B' | dll)
  const [mcAnswers, setMcAnswers] = useState<Record<string, string>>(draft.mc);

  // State jawaban tabel benar-salah dinamis (qId -> { num: 'benar' | 'salah' })
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<number, 'benar' | 'salah' | null>>>(draft.tf);

  // State jawaban pilihan ganda kompleks / multiple select (qId -> Set of chosen keys)
  const [msAnswers, setMsAnswers] = useState<Record<string, string[]>>(draft.ms || {});

  // State jawaban menjodohkan / matching (qId -> { num: chosenKey })
  const [matchAnswers, setMatchAnswers] = useState<Record<string, Record<number, string>>>(draft.match || {});

  // Simpan draft ke localStorage setiap kali jawaban berubah
  const saveDraft = useCallback(
    (
      mc: Record<string, string>,
      tf: Record<string, Record<number, 'benar' | 'salah' | null>>,
      ms: Record<string, string[]>,
      match: Record<string, Record<number, string>>,
    ) => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ mc, tf, ms, match }));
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

  // Kalkulator Interaktif Faraday (Modul 4)
  const [calcCurrent, setCalcCurrent] = useState<number>(2);
  const [calcTimeMin, setCalcTimeMin] = useState<number>(30);
  const [calcMetal, setCalcMetal] = useState<'Cu' | 'Ag' | 'Ni' | 'Fe' | 'Au'>('Cu');

  const metalData = {
    Cu: { name: 'Tembaga (Cu²⁺)', ar: 63.5, z: 2 },
    Ag: { name: 'Perak (Ag⁺)', ar: 108, z: 1 },
    Ni: { name: 'Nikel (Ni²⁺)', ar: 58.7, z: 2 },
    Fe: { name: 'Besi (Fe²⁺)', ar: 56, z: 2 },
    Au: { name: 'Emas (Au³⁺)', ar: 197, z: 3 },
  };

  const calcQ = calcCurrent * (calcTimeMin * 60);
  const calcMolE = calcQ / 96500;
  const currentMetalInfo = metalData[calcMetal];
  const calcMass = (currentMetalInfo.ar * calcQ) / (currentMetalInfo.z * 96500);

  // Handler kuis
  const handleSelectMCOption = (questionId: string, optKey: string) => {
    const updated = { ...mcAnswers, [questionId]: optKey };
    setMcAnswers(updated);
    saveDraft(updated, tfAnswers, msAnswers, matchAnswers);
    calcAndNotifyScore(updated, tfAnswers, msAnswers, matchAnswers);
  };

  const handleSelectTF = (questionId: string, statementNum: number, value: 'benar' | 'salah') => {
    const prevQ = tfAnswers[questionId] || {};
    const updatedQ = { ...prevQ, [statementNum]: value };
    const updatedAll = { ...tfAnswers, [questionId]: updatedQ };
    setTfAnswers(updatedAll);
    saveDraft(mcAnswers, updatedAll, msAnswers, matchAnswers);
    calcAndNotifyScore(mcAnswers, updatedAll, msAnswers, matchAnswers);
  };

  // Handler toggle pilihan ganda kompleks (multiple select)
  const handleToggleMSOption = (questionId: string, optKey: string) => {
    const prev = msAnswers[questionId] || [];
    const isSelected = prev.includes(optKey);
    const updated = isSelected ? prev.filter((k) => k !== optKey) : [...prev, optKey];
    const updatedAll = { ...msAnswers, [questionId]: updated };
    setMsAnswers(updatedAll);
    saveDraft(mcAnswers, tfAnswers, updatedAll, matchAnswers);
    calcAndNotifyScore(mcAnswers, tfAnswers, updatedAll, matchAnswers);
  };

  // Handler pilih pasangan menjodohkan
  const handleSelectMatch = (questionId: string, pairNum: number, chosenKey: string) => {
    const prevQ = matchAnswers[questionId] || {};
    const updatedQ = { ...prevQ, [pairNum]: chosenKey };
    const updatedAll = { ...matchAnswers, [questionId]: updatedQ };
    setMatchAnswers(updatedAll);
    saveDraft(mcAnswers, tfAnswers, msAnswers, updatedAll);
    calcAndNotifyScore(mcAnswers, tfAnswers, msAnswers, updatedAll);
  };

  const calcAndNotifyScore = (
    currentMC: Record<string, string>,
    currentTF: Record<string, Record<number, 'benar' | 'salah' | null>>,
    currentMS: Record<string, string[]>,
    currentMatch: Record<string, Record<number, string>>,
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
      } else if (q.type === 'multiple_select') {
        const msQ = q as MultipleSelectQuestion;
        const chosen = currentMS[q.id] || [];
        const correctKeys = msQ.options.filter((o) => o.isCorrect).map((o) => o.key).sort();
        const chosenSorted = [...chosen].sort();
        if (correctKeys.length === chosenSorted.length && correctKeys.every((k, i) => k === chosenSorted[i])) {
          score += 1;
        }
      } else if (q.type === 'matching') {
        const mQ = q as MatchingQuestion;
        const ans = currentMatch[q.id] || {};
        const allPairsCorrect = mQ.pairs.every((p) => ans[p.num] === p.correctKey);
        if (allPairsCorrect) {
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
    setMsAnswers({});
    setMatchAnswers({});
    // Hapus juga draft yang tersimpan agar skor tidak tercampur
    try { localStorage.removeItem(DRAFT_KEY); } catch { /* abaikan */ }
    if (onScoreUpdate) {
      onScoreUpdate(0, questions.length);
    }
  };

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
    } else if (q.type === 'multiple_select') {
      const msQ = q as MultipleSelectQuestion;
      const chosen = msAnswers[q.id] || [];
      const correctKeys = msQ.options.filter((o) => o.isCorrect).map((o) => o.key).sort();
      const chosenSorted = [...chosen].sort();
      if (correctKeys.length === chosenSorted.length && correctKeys.every((k, i) => k === chosenSorted[i])) {
        currentScore += 1;
      }
    } else if (q.type === 'matching') {
      const mQ = q as MatchingQuestion;
      const ans = matchAnswers[q.id] || {};
      const allPairsCorrect = mQ.pairs.every((p) => ans[p.num] === p.correctKey);
      if (allPairsCorrect) {
        currentScore += 1;
      }
    }
  });

  const currentChapter = CHAPTERS_DATA.find((c) => c.id === activeChapterId) || CHAPTERS_DATA[0];

  return (
    <div className="lab-modal-backdrop" role="dialog" aria-modal="true" aria-label="Lembar Belajar Dasar Elektrokimia" ref={dialogRef} tabIndex={-1}>
      <div className="lab-modal-window">
        {/* ========================================================
            HEADER MODUL LAYAR PENUH
        ======================================================== */}
        <div className="lab-modal-header">
          <div className="modal-title-group">
            <div className="modal-badge-row">
              <span className="badge badge-primary">LEMBAR KERJA SISWA</span>
              <span className="badge badge-success">MODUL {activeChapterId} AKTIF</span>
              <span className="badge badge-info">FASE F KIMIA SMA</span>
            </div>
            <h2 className="modal-main-title">
              Bab {activeChapterId}: {currentChapter.title}
            </h2>
            <p className="modal-subtitle">
              {currentChapter.tagline} • Kurikulum Merdeka Fase F
            </p>
          </div>

          <div className="modal-header-actions">
            {/* Quick Switcher Semua 5 Modul Belajar */}
            <div className="modal-chapter-selector-pills">
              {CHAPTERS_DATA.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`chapter-pill-btn ${activeChapterId === ch.id ? 'active' : ''}`}
                  onClick={() => handleSwitchChapter(ch.id)}
                  title={`Buka Bab ${ch.chapterNumber}: ${ch.title}`}
                >
                  Modul {ch.chapterNumber}
                </button>
              ))}
            </div>

            {/* Tombol Tutup Layar Penuh */}
            <button
              type="button"
              className="btn-modal-close-fullscreen"
              onClick={onClose}
              title="Tutup Tampilan Layar Penuh (Esc)"
            >
              <X size={18} />
              <span>Tutup Modul</span>
            </button>
          </div>
        </div>

        {/* ========================================================
            TAB NAVIGASI SUBTOPIK MODUL YANG AKTIF
        ======================================================== */}
        <div className="modal-tab-bar">
          {currentChapter.subtopics.map((sub) => {
            const isQuiz = sub.type === 'quiz';
            const isSim = sub.type === 'simulator';
            let label = sub.title;
            if (isQuiz && sub.id === '1.4') label += ` (${questions.length} Soal)`;
            if (isSim) label += ' ⚡';

            return (
              <button
                key={sub.id}
                type="button"
                className={`modal-tab-btn ${activeTab === sub.id ? 'active' : ''}`}
                onClick={() => setActiveTab(sub.id)}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* ========================================================
            KONTEN SCROLLABLE LAYAR PENUH
        ======================================================== */}
        <div className="lab-modal-scrollable-content">
          {/* ======================================================
              MODUL 1: DASAR ELEKTROKIMIA
          ====================================================== */}
          {activeChapterId === 1 && (
            <>
              {/* 1.1: Reaksi Redoks (Infografis) */}
              {activeTab === '1.1' && (
                <Subtopic11Infographic onNext={() => setActiveTab('1.2')} />
              )}

              {/* 1.2: Volta vs Elektrolisis (Infografis) */}
              {activeTab === '1.2' && (
                <Subtopic12Infographic
                  onPrev={() => setActiveTab('1.1')}
                  onNext={() => setActiveTab('1.3')}
                />
              )}

              {/* 1.3: Komponen Utama Sel Elektrolisis (Infografis) */}
              {activeTab === '1.3' && (
                <Subtopic13Infographic
                  onPrev={() => setActiveTab('1.2')}
                  onNext={() => setActiveTab('1.4')}
                />
              )}

              {/* 1.4: Cek Pemahaman Dinamis */}
              {activeTab === '1.4' && (
                <div className="lab-sheet-view">
                  <div className="sheet-section-title">
                    <span className="part-number">Bagian 1.4</span>
                    <h3>Cek Pemahaman & Latihan Konsep Elektrolisis</h3>
                  </div>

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
                        <span>Skor: {currentScore} / {questions.length} Soal Selesai</span>
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        onClick={handleResetQuiz}
                        title="Kosongkan jawaban untuk mengulang"
                      >
                        <RotateCcw size={14} />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  <div className="quiz-questions-list">
                    {questions.map((q, idx) => {
                      if (q.type === 'multiple_choice') {
                        const chosenKey = mcAnswers[q.id];
                        const correctKey = q.options.find((o) => o.isCorrect)?.key;
                        const isAnswered = !!chosenKey;
                        const isCorrect = chosenKey === correctKey;

                        return (
                          <div
                            key={q.id}
                            className={`quiz-card ${isAnswered ? (isCorrect ? 'is-correct' : 'is-wrong') : ''}`}
                          >
                            <div className="quiz-card-header">
                              <span className="q-badge">Soal {idx + 1}</span>
                              <span className="q-subtopic-tag">{q.topic || 'Elektrolisis'}</span>
                            </div>
                            <div className="q-text-body">
                              <p>{q.questionText}</p>
                            </div>

                            <div className="q-options-grid">
                              {q.options.map((opt) => {
                                const isSelected = chosenKey === opt.key;
                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    className={`q-opt-btn ${isSelected ? 'selected' : ''}`}
                                    onClick={() => handleSelectMCOption(q.id, opt.key)}
                                  >
                                    <span className="opt-key">{opt.key}</span>
                                    <span className="opt-text">{opt.text}</span>
                                    {isSelected && (
                                      <span className="opt-check">
                                        <Check size={16} />
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            {isAnswered && (
                              <div className={`q-explanation-box ${isCorrect ? 'exp-correct' : 'exp-wrong'}`}>
                                <div className="exp-icon">
                                  {isCorrect ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
                                </div>
                                <div className="exp-text">
                                  <strong>{isCorrect ? 'Jawaban Benar!' : 'Belum Tepat!'}</strong>
                                  <p>{q.explanation}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      }

                      if (q.type === 'true_false_table') {
                        const answers = tfAnswers[q.id] || {};
                        const allFilled = q.statements.every((st) => answers[st.num] !== undefined && answers[st.num] !== null);
                        const isAllCorrect = q.statements.every((st) => answers[st.num] === st.correct);

                        return (
                          <div
                            key={q.id}
                            className={`quiz-card ${allFilled ? (isAllCorrect ? 'is-correct' : 'is-wrong') : ''}`}
                          >
                            <div className="quiz-card-header">
                              <span className="q-badge">Soal {idx + 1}</span>
                              <span className="q-subtopic-tag">{q.topic || 'Tabel Benar/Salah'}</span>
                            </div>
                            <div className="q-text-body">
                              <p>{q.questionText}</p>
                            </div>

                            <div className="table-responsive-container">
                              <table className="tf-quiz-table">
                                <thead>
                                  <tr>
                                    <th style={{ width: '40px' }}>No</th>
                                    <th>Pernyataan Ilmiah</th>
                                    <th style={{ width: '170px', textAlign: 'center' }}>Pilihan Siswa</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {q.statements.map((st) => {
                                    const val = answers[st.num];
                                    return (
                                      <tr key={st.num}>
                                        <td><strong>{st.num}</strong></td>
                                        <td>{st.text}</td>
                                        <td style={{ textAlign: 'center' }}>
                                          <div className="tf-btn-group">
                                            <button
                                              type="button"
                                              className={`tf-choice-btn ${val === 'benar' ? 'active-true' : ''}`}
                                              onClick={() => handleSelectTF(q.id, st.num, 'benar')}
                                            >
                                              Benar
                                            </button>
                                            <button
                                              type="button"
                                              className={`tf-choice-btn ${val === 'salah' ? 'active-false' : ''}`}
                                              onClick={() => handleSelectTF(q.id, st.num, 'salah')}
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

                            {allFilled && (
                              <div className={`q-explanation-box ${isAllCorrect ? 'exp-correct' : 'exp-wrong'}`}>
                                <div className="exp-icon">
                                  {isAllCorrect ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
                                </div>
                                <div className="exp-text">
                                  <strong>{isAllCorrect ? 'Tepat Sekali!' : 'Perlu Koreksi!'}</strong>
                                  <p>{q.statements.map((s) => `[${s.num}] ${s.reason}`).join(' ')}</p>
                                </div>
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
                          if (isSubmitted) {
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

                      {/* Info & Feedback */}
                      {isSubmitted && (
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
                                  {isPairAnswered && isAllAnswered && (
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

                      {/* Feedback Menjodohkan */}
                      {isAllAnswered && (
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
                  </div>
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

                  <div className="modal-step-nav-split" style={{ marginTop: '2rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('1.3')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 1.3: Komponen Sel</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('1.5')}
                    >
                      <span>Lanjut ke 1.5: Simulasi Sel Elektrolisis ⚡</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* 1.5: Simulasi Interaktif Sel Elektrolisis */}
              {activeTab === '1.5' && (
                <div className="lab-sheet-view" style={{ maxWidth: '1140px', margin: '0 auto', width: '100%' }}>
                  <div className="sheet-section-title">
                    <span className="part-number" style={{ background: '#0284c7', color: 'white' }}>Bagian 1.5</span>
                    <h3>Simulasi Interaktif: Sel Elektrolisis Dinamis</h3>
                  </div>

                  <ElectrolysisSimulator />

                  <div className="modal-step-nav-split" style={{ marginTop: '2.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('1.4')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 1.4: Cek Pemahaman</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleSwitchChapter(2)}
                    >
                      <span>Lanjut Belajar Bab 2: Cara Kerja Sel</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ======================================================
              MODUL 2: CARA KERJA SEL ELEKTROLISIS
          ====================================================== */}
          {activeChapterId === 2 && (
            <div className="lab-sheet-view">
              <div className="sheet-section-title">
                <span className="part-number">Bab 2</span>
                <h3>{currentChapter.subtopics.find((s) => s.id === activeTab)?.title || 'Cara Kerja Sel Elektrolisis'}</h3>
              </div>

              {/* 2.1: Sumber Arus DC */}
              {activeTab === '2.1' && (
                <>
                  <p className="sheet-intro-p">
                    Sel elektrolisis membutuhkan suplai energi listrik dari sumber arus searah (Direct Current / DC)
                    seperti baterai atau adaptor lab agar reaksi transfer elektron dapat dipaksa berlangsung.
                  </p>

                  <div className="component-cards-stack">
                    <div className="component-spec-card">
                      <div className="spec-index">⚡</div>
                      <div className="spec-details">
                        <h4>Kutub Negatif Sumber Listrik</h4>
                        <p>
                          Menyuplai aliran elektron melimpah ke elektroda katode. Elektron didorong keluar melalui kabel kawat sirkuit luar menuju katode.
                        </p>
                      </div>
                    </div>

                    <div className="component-spec-card anode-accent">
                      <div className="spec-index anode-idx">⊕</div>
                      <div className="spec-details">
                        <h4>Kutub Positif Sumber Listrik</h4>
                        <p>
                          Berfungsi menyerap atau menarik elektron dari anoda kembali menuju sumber arus, menjaga sirkuit tetap tertutup dan berkesinambungan.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lab-tip-box" style={{ marginTop: '1.5rem' }}>
                    <AlertTriangle size={18} className="text-amber" />
                    <div>
                      <strong>Mengapa Arus Bolak-Balik (AC) Tidak Dapat Digunakan?</strong>
                      <br />
                      Pada arus AC (misal colokan listrik PLN biasa), kutub positif dan negatif berganti polaritas puluhan kali per detik (50 Hz). Akibatnya, reaksi reduksi dan oksidasi tidak stabil dan saling meniadakan.
                    </div>
                  </div>

                  <div className="modal-step-nav">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('2.2')}
                    >
                      <span>Lanjut ke 2.2: Katode, Anode & Muatan Ion</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 2.2: Katode, Anode, Kation & Anion */}
              {activeTab === '2.2' && (
                <>
                  <p className="sheet-intro-p">
                    Di dalam bejana elektrolit, ion-ion bermuatan bebas bergerak dan tertarik menuju elektroda dengan muatan yang berlawanan.
                  </p>

                  <div className="duo-concept-grid">
                    <div className="duo-concept-card reduction-card">
                      <div className="duo-badge badge-katode">KATODE (−) vs KATION (+)</div>
                      <h4>Kation Tertarik ke Katode</h4>
                      <p>
                        Ion bermuatan positif (<strong>kation</strong> seperti Cu²⁺, Na⁺, Ag⁺, H⁺) bergerak mendekati katode bermuatan negatif untuk menerima elektron (mengalami reduksi).
                      </p>
                    </div>

                    <div className="duo-concept-card oxidation-card">
                      <div className="duo-badge badge-anode">ANODE (+) vs ANION (−)</div>
                      <h4>Anion Tertarik ke Anode</h4>
                      <p>
                        Ion bermuatan negatif (<strong>anion</strong> seperti Cl⁻, SO₄²⁻, OH⁻) bergerak mendekati anode bermuatan positif untuk menyerahkan elektron (mengalami oksidasi).
                      </p>
                    </div>
                  </div>

                  <div className="modal-step-nav-split">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('2.1')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 2.1</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('2.3')}
                    >
                      <span>Lanjut ke 2.3: Aliran Elektron & Migrasi Ion</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 2.3: Aliran Elektron & Migrasi Ion */}
              {activeTab === '2.3' && (
                <>
                  <p className="sheet-intro-p">
                    Salah satu miskonsepsi paling sering terjadi pada siswa SMA adalah mengira bahwa elektron bebas ikut berenang di dalam cairan larutan.
                  </p>

                  <div className="table-responsive-container">
                    <table className="comparison-lab-table">
                      <thead>
                        <tr>
                          <th>Jalur Sirkuit</th>
                          <th>Media Konduksi</th>
                          <th>Partikel Penghantar Muatan</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Sirkuit Luar (Kawat Kabel)</strong></td>
                          <td>Logam Tembaga Konduktor</td>
                          <td className="highlight-cell katode-col"><strong>Elektron (e⁻)</strong> mengalir dari anode ke baterai lalu ke katode</td>
                        </tr>
                        <tr>
                          <td><strong>Sirkuit Dalam (Bejana Sel)</strong></td>
                          <td>Larutan / Lelehan Elektrolit</td>
                          <td className="highlight-cell anode-col"><strong>Ion Bebas (Kation &amp; Anion)</strong> bermigrasi menuju elektroda</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="mnemonic-callout">
                    <div className="mnemonic-title">
                      <Lightbulb size={18} />
                      <strong>Fakta Kunci Penting:</strong>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>
                      Tidak ada elektron bebas di dalam air/larutan! Transfer muatan di permukaan elektroda terjadi melalui serah-terima elektron langsung antara ion dengan permukaan logam elektroda.
                    </p>
                  </div>

                  <div className="modal-step-nav-split">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('2.2')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 2.2</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('2.4')}
                    >
                      <span>Lanjut ke 2.4: Simulasi Rangkaian ⚡</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 2.4: Simulasi Rangkaian */}
              {activeTab === '2.4' && (
                <div style={{ maxWidth: '1140px', margin: '0 auto', width: '100%' }}>
                  <ElectrolysisSimulator />

                  <div className="modal-step-nav-split" style={{ marginTop: '2.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('2.3')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 2.3</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleSwitchChapter(3)}
                    >
                      <span>Lanjut ke Modul 3: Prediksi Reaksi & Produk</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================================================
              MODUL 3: PREDIKSI REAKSI & PRODUK ELEKTROLISIS
          ====================================================== */}
          {activeChapterId === 3 && (
            <div className="lab-sheet-view">
              <div className="sheet-section-title">
                <span className="part-number">Bab 3</span>
                <h3>{currentChapter.subtopics.find((s) => s.id === activeTab)?.title || 'Prediksi Reaksi & Produk'}</h3>
              </div>

              {/* 3.1: Elektrolisis Lelehan */}
              {activeTab === '3.1' && (
                <>
                  <p className="sheet-intro-p">
                    Pada elektrolisis <strong>lelehan garam murni</strong> (misalnya lelehan NaCl cair), sistem tidak mengandung molekul air (H₂O).
                    Akibatnya, kation garam langsung tereduksi di katoda, dan anion langsung teroksidasi di anoda.
                  </p>

                  <div className="duo-concept-grid">
                    <div className="duo-concept-card reduction-card">
                      <div className="duo-badge badge-katode">REDUKSI LELEHAN NaCl</div>
                      <h4>Reaksi di Katode (−)</h4>
                      <div className="formula-highlight-area">
                        <span className="formula-label">Pembentukan Logam Natrium Cair:</span>
                        <ReactionEquation
                          type="reduction"
                          reactants="Na+(l) + e-"
                          products="Na(l)"
                          conditionNote="Logam Na murni"
                        />
                      </div>
                    </div>

                    <div className="duo-concept-card oxidation-card">
                      <div className="duo-badge badge-anode">OKSIDASI LELEHAN NaCl</div>
                      <h4>Reaksi di Anode (+)</h4>
                      <div className="formula-highlight-area">
                        <span className="formula-label">Pembentukan Gas Klorin:</span>
                        <ReactionEquation
                          type="oxidation"
                          reactants="2Cl-(l)"
                          products="Cl2(g) + 2e-"
                          conditionNote="Gas Cl₂ hijau kekuningan"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="modal-step-nav">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('3.2')}
                    >
                      <span>Lanjut ke 3.2: Larutan Berair & Prioritas Reaksi</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 3.2: Larutan Berair & Elektroda Inert */}
              {activeTab === '3.2' && (
                <>
                  <p className="sheet-intro-p">
                    Jika elektrolit dilarutkan dalam air, molekul air (H₂O) berkompetisi dengan ion-ion garam untuk mengalami reduksi atau oksidasi:
                  </p>

                  <div className="duo-concept-grid">
                    <div className="duo-concept-card reduction-card">
                      <div className="duo-badge badge-katode">PRIORITAS KATODE (REDUKSI)</div>
                      <ol style={{ paddingLeft: '1.25rem', margin: '0.5rem 0', lineHeight: '1.7', fontSize: '0.9rem' }}>
                        <li><strong>Kation Logam Golongan IA, IIA, Al³⁺, Mn²⁺:</strong> Air (H₂O) yang tereduksi menghasilkan gas H₂ dan ion OH⁻:
                          <br /><em>2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)</em>
                        </li>
                        <li><strong>Ion H⁺ dari Asam:</strong> Tereduksi menghasilkan gas H₂.</li>
                        <li><strong>Kation Logam Lain (Cu²⁺, Ag⁺, Ni²⁺, Fe²⁺):</strong> Ion logam langsung tereduksi mengendap di katode.</li>
                      </ol>
                    </div>

                    <div className="duo-concept-card oxidation-card">
                      <div className="duo-badge badge-anode">PRIORITAS ANODE (OKSIDASI) INERT (Pt/C/Au)</div>
                      <ol style={{ paddingLeft: '1.25rem', margin: '0.5rem 0', lineHeight: '1.7', fontSize: '0.9rem' }}>
                        <li><strong>Ion Halida (Cl⁻, Br⁻, I⁻):</strong> Teroksidasi menjadi gas halogen (Cl₂, Br₂, I₂).</li>
                        <li><strong>Ion OH⁻ dari Basa:</strong> Teroksidasi menjadi gas O₂ dan air.</li>
                        <li><strong>Sisa Asam Oksi (SO₄²⁻, NO₃⁻, PO₄³⁻):</strong> Air (H₂O) yang teroksidasi menghasilkan gas O₂ dan H⁺:
                          <br /><em>2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻</em>
                        </li>
                      </ol>
                    </div>
                  </div>

                  <div className="modal-step-nav-split">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('3.1')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 3.1</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('3.3')}
                    >
                      <span>Lanjut ke 3.3: Elektroda Aktif (Cu/Ag/Ni)</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 3.3: Elektroda Aktif */}
              {activeTab === '3.3' && (
                <>
                  <p className="sheet-intro-p">
                    Jika anoda menggunakan <strong>elektroda aktif</strong> (bukan Pt, C, atau Au — misalnya tembaga Cu, perak Ag, atau nikel Ni),
                    maka batang anoda itu sendiri yang akan larut teroksidasi:
                  </p>

                  <div className="mnemonic-callout">
                    <div className="mnemonic-title">
                      <Zap size={18} />
                      <strong>Reaksi Anoda Aktif (Cu):</strong>
                    </div>
                    <p style={{ margin: '0.35rem 0 0 0', fontSize: '0.95rem' }}>
                      <em>Cu(s) → Cu²⁺(aq) + 2e⁻</em> (Batang tembaga anoda larut dan menipis).
                    </p>
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', color: '#475569' }}>
                      Prinsip ini menjadi pondasi teknologi penyepuhan perhiasan dan pemurnian logam tembaga murni 99,99%!
                    </p>
                  </div>

                  <div className="modal-step-nav-split">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('3.2')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 3.2</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('3.4')}
                    >
                      <span>Lanjut ke 3.4: Simulasi Produk Elektrolisis ⚡</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 3.4: Simulasi Produk */}
              {activeTab === '3.4' && (
                <div style={{ maxWidth: '1140px', margin: '0 auto', width: '100%' }}>
                  <ElectrolysisSimulator />

                  <div className="modal-step-nav-split" style={{ marginTop: '2.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('3.3')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 3.3</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleSwitchChapter(4)}
                    >
                      <span>Lanjut ke Modul 4: Hukum Faraday & Stoikiometri</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================================================
              MODUL 4: HUKUM FARADAY & STOIKIOMETRI
          ====================================================== */}
          {activeChapterId === 4 && (
            <div className="lab-sheet-view">
              <div className="sheet-section-title">
                <span className="part-number">Bab 4</span>
                <h3>{currentChapter.subtopics.find((s) => s.id === activeTab)?.title || 'Hukum Faraday & Perhitungan'}</h3>
              </div>

              {/* 4.1: Hukum Faraday I */}
              {activeTab === '4.1' && (
                <>
                  <p className="sheet-intro-p">
                    Michael Faraday menemukan bahwa jumlah zat yang bereaksi di permukaan elektroda berbanding lurus
                    dengan kuantitas muatan listrik (Coulomb) yang dialirkan ke dalam sel.
                  </p>

                  <div className="duo-concept-grid">
                    <div className="duo-concept-card reduction-card">
                      <div className="duo-badge badge-katode">RUMUS KUANTITAS LISTRIK (Q)</div>
                      <h4>Q = I × t</h4>
                      <p>
                        <strong>I:</strong> Kuat arus listrik (Ampere)<br />
                        <strong>t:</strong> Waktu elektrolisis (sekon / detik)<br />
                        <strong>Q:</strong> Muatan listrik (Coulomb / C)
                      </p>
                    </div>

                    <div className="duo-concept-card oxidation-card">
                      <div className="duo-badge badge-anode">RUMUS MASSA ENDAPAN (m)</div>
                      <div className="math-equation-row" style={{ fontSize: '1.25rem', margin: '0.5rem 0 0.75rem 0' }}>
                        <span>m =</span>
                        <MathFraction num="Ar × I × t" den="z × 96.500" />
                      </div>
                      <p>
                        <strong>Ar:</strong> Massa atom relatif logam (g/mol)<br />
                        <strong>z:</strong> Jumlah elektron terlibat (valensi ion)<br />
                        <strong>F:</strong> 1 Faraday = 96.500 Coulomb / mol elektron
                      </p>
                    </div>
                  </div>

                  <div className="modal-step-nav">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('4.2')}
                    >
                      <span>Lanjut ke 4.2: Hukum Faraday II (Rangkaian Seri)</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 4.2: Hukum Faraday II */}
              {activeTab === '4.2' && (
                <>
                  <p className="sheet-intro-p">
                    Jika beberapa sel elektrolisis dirangkai secara seri dengan sumber arus yang sama,
                    massa zat yang dihasilkan pada masing-masing elektroda berbanding lurus dengan massa ekivalennya (e = Ar / z).
                  </p>

                  <div className="mnemonic-callout">
                    <div className="mnemonic-title">
                      <Calculator size={18} />
                      <strong>Persamaan Hukum Faraday II:</strong>
                    </div>
                    <div className="math-equation-row" style={{ margin: '0.75rem 0', fontSize: '1.2rem' }}>
                      <MathFraction num="m₁" den="m₂" />
                      <span>=</span>
                      <MathFraction num="e₁" den="e₂" />
                      <span>=</span>
                      <MathFraction
                        num={<MathFraction num="Ar₁" den="z₁" />}
                        den={<MathFraction num="Ar₂" den="z₂" />}
                      />
                    </div>
                    <div className="math-equation-row" style={{ fontSize: '0.95rem', color: '#475569', marginTop: '0.5rem' }}>
                      <span>Contoh perbandingan massa:</span>
                      <MathFraction num="m(Ag)" den="m(Cu)" />
                      <span>=</span>
                      <MathFraction
                        num={<MathFraction num="108" den="1" />}
                        den={<MathFraction num="63,5" den="2" />}
                      />
                    </div>
                  </div>

                  <div className="modal-step-nav-split">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('4.1')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 4.1</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('4.3')}
                    >
                      <span>Lanjut ke 4.3: Contoh Soal & Langkah Kerja</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 4.3: Contoh Soal */}
              {activeTab === '4.3' && (
                <>
                  <div className="component-cards-stack">
                    <div className="component-spec-card">
                      <div className="spec-index">1</div>
                      <div className="spec-details">
                        <h4>Contoh Soal 1: Pengendapan Tembaga (Cu)</h4>
                        <p>
                          Arus listrik sebesar <strong>2 Ampere</strong> dialirkan ke dalam larutan CuSO₄ selama <strong>30 menit</strong>.
                          Hitung massa tembaga yang mengendap di katode! (Ar Cu = 63,5 g/mol; z = 2).
                        </p>
                        <div style={{ background: '#f8fafc', padding: '0.85rem 1.15rem', borderRadius: '12px', marginTop: '0.6rem', border: '1px solid #e2e8f0', fontSize: '0.9rem' }}>
                          <div><strong>Langkah 1:</strong> t = 30 × 60 s = 1.800 s.</div>
                          <div style={{ marginTop: '0.35rem' }}><strong>Langkah 2:</strong> Q = I × t = 2 A × 1.800 s = 3.600 C.</div>
                          <div className="math-equation-row" style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>
                            <strong>Langkah 3:</strong>
                            <span style={{ marginLeft: '0.25rem' }}>m =</span>
                            <MathFraction num="63,5 × 3.600" den="2 × 96.500" />
                            <span>=</span>
                            <MathFraction num="228.600" den="193.000" />
                            <span>= <strong>1,185 gram Cu</strong></span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="component-spec-card">
                      <div className="spec-index">2</div>
                      <div className="spec-details">
                        <h4>Contoh Soal 2: Volume Gas Oksigen (O₂) pada STP</h4>
                        <p>
                          Arus 5 A dialirkan selama 1930 detik ke larutan Na₂SO₄. Hitung volume gas O₂ yang terbentuk di anode pada keadaan STP!
                        </p>
                        <div style={{ background: '#f8fafc', padding: '0.85rem 1.15rem', borderRadius: '12px', marginTop: '0.6rem', border: '1px solid #e2e8f0', fontSize: '0.9rem' }}>
                          <div><strong>Reaksi Anode:</strong> 2H₂O → O₂ + 4H⁺ + 4e⁻ (z = 4 mol e⁻ per 1 mol O₂).</div>
                          <div className="math-equation-row" style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>
                            <strong>Mol e⁻:</strong>
                            <MathFraction num="5 × 1.930" den="96.500" />
                            <span>=</span>
                            <MathFraction num="9.650" den="96.500" />
                            <span>= 0,1 mol e⁻</span>
                          </div>
                          <div className="math-equation-row" style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>
                            <strong>Mol O₂:</strong>
                            <MathFraction num="0,1" den="4" />
                            <span>= 0,025 mol</span>
                          </div>
                          <div style={{ marginTop: '0.35rem' }}>
                            <strong>Volume STP:</strong> 0,025 × 22,4 L = <strong>0,56 Liter gas O₂</strong>.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="modal-step-nav-split">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('4.2')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 4.2</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('4.4')}
                    >
                      <span>Lanjut ke 4.4: Kalkulator Interaktif Faraday ⚡</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 4.4: Kalkulator Interaktif Faraday */}
              {activeTab === '4.4' && (
                <>
                  <p className="sheet-intro-p">
                    Gunakan kalkulator laboratorium berikut untuk menghitung secara langsung muatan listrik, mol elektron,
                    dan massa endapan logam yang dihasilkan berdasarkan variabel arus dan waktu:
                  </p>

                  <div style={{ background: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '20px', padding: '1.75rem', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
                      <div>
                        <label style={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.4rem', color: '#1e293b' }}>
                          Jenis Logam yang Diendapkan:
                        </label>
                        <select
                          className="login-select"
                          value={calcMetal}
                          onChange={(e) => setCalcMetal(e.target.value as any)}
                        >
                          <option value="Cu">Tembaga (Cu²⁺) - Ar 63,5</option>
                          <option value="Ag">Perak (Ag⁺) - Ar 108</option>
                          <option value="Ni">Nikel (Ni²⁺) - Ar 58,7</option>
                          <option value="Fe">Besi (Fe²⁺) - Ar 56</option>
                          <option value="Au">Emas (Au³⁺) - Ar 197</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.4rem', color: '#1e293b' }}>
                          Kuat Arus Listrik (I): <strong>{calcCurrent} Ampere</strong>
                        </label>
                        <input
                          type="range"
                          min="0.5"
                          max="10"
                          step="0.5"
                          value={calcCurrent}
                          onChange={(e) => setCalcCurrent(parseFloat(e.target.value))}
                          style={{ width: '100%', accentColor: '#0284c7' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.4rem', color: '#1e293b' }}>
                          Waktu Elektrolisis: <strong>{calcTimeMin} Menit</strong> ({calcTimeMin * 60} detik)
                        </label>
                        <input
                          type="range"
                          min="5"
                          max="120"
                          step="5"
                          value={calcTimeMin}
                          onChange={(e) => setCalcTimeMin(parseInt(e.target.value, 10))}
                          style={{ width: '100%', accentColor: '#0284c7' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', background: '#f8fafc', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                      <div>
                        <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>MUATAN LISTRIK (Q)</span>
                        <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0284c7' }}>{calcQ.toLocaleString()} C</div>
                      </div>
                      <div>
                        <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>MOL ELEKTRON (n)</span>
                        <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#4338ca' }}>{calcMolE.toFixed(4)} mol</div>
                      </div>
                      <div>
                        <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>MASSA ENDAPAN LOGAM (m)</span>
                        <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#16a34a' }}>{calcMass.toFixed(3)} gram</div>
                      </div>
                    </div>
                  </div>

                  <div className="modal-step-nav-split">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('4.3')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 4.3</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleSwitchChapter(5)}
                    >
                      <span>Lanjut ke Modul 5: Penerapan Industri</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ======================================================
              MODUL 5: PENERAPAN INDUSTRI
          ====================================================== */}
          {activeChapterId === 5 && (
            <div className="lab-sheet-view">
              <div className="sheet-section-title">
                <span className="part-number">Bab 5</span>
                <h3>{currentChapter.subtopics.find((s) => s.id === activeTab)?.title || 'Penerapan Industri'}</h3>
              </div>

              {/* 5.1: Penyepuhan Logam */}
              {activeTab === '5.1' && (
                <>
                  <p className="sheet-intro-p">
                    Penyepuhan logam (<em>electroplating</em>) adalah proses melapisi permukaan logam dengan lapisan tipis logam lain
                    melalui elektrolisis untuk mencegah korosi (karat) atau mempercantik tampilan perhiasan.
                  </p>

                  <div className="component-cards-stack">
                    <div className="component-spec-card katode-accent">
                      <div className="spec-index katode-idx">K</div>
                      <div className="spec-details">
                        <h4>Katode (−): Benda yang Akan Disepuh</h4>
                        <p>
                          Sendok, cincin besi, atau pelek kendaraan dipasang pada kutub negatif (katoda) agar ion-ion logam pelapis mengendap rata di permukaannya.
                        </p>
                      </div>
                    </div>

                    <div className="component-spec-card anode-accent">
                      <div className="spec-index anode-idx">A</div>
                      <div className="spec-details">
                        <h4>Anode (+): Logam Pelapis Murni</h4>
                        <p>
                          Batang logam pelapis (seperti emas murni Au, perak murni Ag, atau tembaga murni Cu) dipasang pada kutub positif sehingga terus larut memasok ion ke larutan.
                        </p>
                      </div>
                    </div>

                    <div className="component-spec-card">
                      <div className="spec-index">E</div>
                      <div className="spec-details">
                        <h4>Elektrolit: Larutan Garam dari Logam Pelapis</h4>
                        <p>
                          Misalnya larutan AgNO₃ untuk penyepuhan perak, atau larutan CuSO₄ untuk penyepuhan tembaga.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="modal-step-nav">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('5.2')}
                    >
                      <span>Lanjut ke 5.2: Pemurnian Logam Tembaga</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 5.2: Pemurnian Tembaga */}
              {activeTab === '5.2' && (
                <>
                  <p className="sheet-intro-p">
                    Tembaga hasil penambangan mengandung pengotor (besi, seng, perak, emas).
                    Industri menggunakan elektrolisis untuk menghasilkan tembaga dengan kemurnian <strong>99,99%</strong> yang esensial untuk kabel listrik berdaya hantar tinggi.
                  </p>

                  <div className="duo-concept-grid">
                    <div className="duo-concept-card reduction-card">
                      <div className="duo-badge badge-katode">KATODE: LEMPENG CU MURNI</div>
                      <h4>Cu²⁺ Tereduksi Menjadi Logam Murni</h4>
                      <p>
                        Ion Cu²⁺ dari larutan secara eksklusif menempel pada lempeng katode tipis tembaga murni:
                        <br /><em>Cu²⁺(aq) + 2e⁻ → Cu(s)</em>
                      </p>
                    </div>

                    <div className="duo-concept-card oxidation-card">
                      <div className="duo-badge badge-anode">ANODE: TEMBAGA KASAR (BLISTER)</div>
                      <h4>Tembaga Kasar Larut</h4>
                      <p>
                        Batang tembaga kotor larut menjadi Cu²⁺. Logam mulia pengotor (Ag, Au) tidak teroksidasi dan jatuh ke dasar membentuk lumpur anoda berharga!
                      </p>
                    </div>
                  </div>

                  <div className="modal-step-nav-split">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('5.1')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 5.1</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('5.3')}
                    >
                      <span>Lanjut ke 5.3: Industri Klor-Alkali</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 5.3: Industri Klor-Alkali */}
              {activeTab === '5.3' && (
                <>
                  <p className="sheet-intro-p">
                    Proses Klor-Alkali adalah elektrolisis larutan air garam (NaCl pekat / brine) dalam skala industri besar yang secara simultan menghasilkan 3 komoditas kimia strategis dunia:
                  </p>

                  <div className="component-cards-stack">
                    <div className="component-spec-card">
                      <div className="spec-index">1</div>
                      <div className="spec-details">
                        <h4>Gas Klorin (Cl₂) — Dihasilkan di Anode (+)</h4>
                        <p>Digunakan untuk disinfektan air minum, pemutih tekstil, dan sintesis polimer plastik PVC.</p>
                      </div>
                    </div>

                    <div className="component-spec-card katode-accent">
                      <div className="spec-index katode-idx">2</div>
                      <div className="spec-details">
                        <h4>Gas Hidrogen (H₂) — Dihasilkan di Katode (−)</h4>
                        <p>Digunakan sebagai bahan bakar masa depan ramah lingkungan, hidrogenasi minyak nabati (margarin), dan sintesis amonia.</p>
                      </div>
                    </div>

                    <div className="component-spec-card anode-accent">
                      <div className="spec-index anode-idx">3</div>
                      <div className="spec-details">
                        <h4>Larutan Soda Api / Natrium Hidroksida (NaOH)</h4>
                        <p>Bahan baku penting industri sabun, deterjen, kertas karton, dan pengolahan bauksit aluminium.</p>
                      </div>
                    </div>
                  </div>

                  <div className="modal-step-nav-split">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('5.2')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 5.2</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('5.4')}
                    >
                      <span>Lanjut ke 5.4: Rangkuman & Evaluasi Akhir</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}

              {/* 5.4: Rangkuman & Evaluasi */}
              {activeTab === '5.4' && (
                <>
                  <div style={{ textAlign: 'center', background: '#ffffff', borderRadius: '24px', padding: '2.5rem 2rem', border: '1.5px solid #e2e8f0', boxShadow: '0 8px 30px rgba(0,0,0,0.05)' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '50%', background: '#e0f2fe', color: '#0284c7', marginBottom: '1rem' }}>
                      <Award size={30} />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1e293b', marginBottom: '0.5rem' }}>
                      Selamat! Anda Telah Menjelajahi Seluruh 5 Modul Elektrolisis
                    </h3>
                    <p style={{ maxWidth: '600px', margin: '0 auto 1.75rem auto', color: '#64748b', fontSize: '0.925rem', lineHeight: 1.6 }}>
                      Dari konsep dasar redoks hingga implementasi industri modern dan stoikiometri Faraday,
                      pemahaman elektrokimia Anda kini telah siap untuk ujian dan praktikum laboratorium.
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-lg"
                        onClick={() => {
                          handleSwitchChapter(1);
                          setActiveTab('1.5');
                        }}
                      >
                        <Zap size={18} />
                        <span>Buka Simulasi Interaktif Sel Elektrolisis ⚡</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-lg"
                        onClick={onClose}
                      >
                        <CheckCircle2 size={18} />
                        <span>Selesai &amp; Tutup Layar Penuh</span>
                      </button>
                    </div>
                  </div>
                  <div className="modal-step-nav" style={{ marginTop: '2rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setActiveTab('5.3')}
                    >
                      <ArrowLeft size={16} />
                      <span>Kembali ke 5.3</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

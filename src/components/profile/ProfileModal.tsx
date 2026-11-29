import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  X,
  User,
  Camera,
  Upload,
  Sparkles,
  Trophy,
  Check,
  AlertCircle,
  RefreshCw,
  Trash2,
  BookOpen,
} from 'lucide-react';
import type { UserProfile } from '../../utils/studentRecords';
import { studentRecordStore } from '../../utils/studentRecords';
import { AVATAR_PRESETS } from '../../utils/avatarPresets';
import './ProfileModal.css';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  initialTab?: 'edit' | 'avatar' | 'score';
  onOpenQuizSheet?: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateProfile,
  initialTab = 'edit',
  onOpenQuizSheet,
}) => {
  const [activeTab, setActiveTab] = useState<'edit' | 'avatar' | 'score'>(initialTab);

  // Form Edit Profil State
  const [fullName, setFullName] = useState<string>(userProfile.name);
  const [className, setClassName] = useState<string>(
    userProfile.role === 'student' ? userProfile.className : userProfile.title
  );

  // Avatar / Foto State
  const [selectedAvatar, setSelectedAvatar] = useState<string | undefined>(userProfile.avatar);
  const [avatarMethod, setAvatarMethod] = useState<'presets' | 'upload' | 'camera'>('presets');
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Camera State
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // File Upload Ref
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Alert/Feedback state
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Hentikan stream kamera saat unmount
  useEffect(() => {
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
      }
    };
  }, []);

  const stopCamera = useCallback(() => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setIsCameraActive(false);
    setCameraError(null);
  }, []);

  if (!isOpen) return null;

  // Inisial avatar fallback
  const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 0 || !parts[0]) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  // Ambil data skor pengerjaan siswa
  const studentRecord = studentRecordStore.getStudentRecord(userProfile.name);
  const currentScore = studentRecord ? studentRecord.score : 0;
  const maxScore = studentRecord ? studentRecord.maxScore : 4;
  const scorePercent = Math.round((currentScore / (maxScore || 1)) * 100);
  const isCompleted = studentRecord ? studentRecord.status === 'Selesai Latihan' : currentScore >= maxScore;

  // 1. Simpan Edit Info Profil
  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFeedbackMsg({ type: 'error', text: 'Nama lengkap tidak boleh kosong.' });
      return;
    }

    const updated: UserProfile =
      userProfile.role === 'student'
        ? {
            ...userProfile,
            name: fullName.trim(),
            className: className.trim() || 'Kelas 12 IPA 1',
            avatar: selectedAvatar,
          }
        : {
            ...userProfile,
            name: fullName.trim(),
            title: className.trim() || 'Guru Kimia',
            avatar: selectedAvatar,
          };

    // Sinkronkan ke rekam siswa lokal jika siswa
    if (userProfile.role === 'student') {
      studentRecordStore.updateProfileInfo(userProfile.name, {
        name: fullName.trim(),
        className: className.trim(),
      });
    }

    onUpdateProfile(updated);
    setFeedbackMsg({ type: 'success', text: 'Profil Anda berhasil disimpan!' });
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  // 2. Ambil Foto dari Kamera Langsung
  const startCamera = async () => {
    stopCamera();
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError('Kamera tidak didukung pada browser ini atau izin dibatasi.');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 400 }, height: { ideal: 400 }, facingMode: 'user' },
        audio: false,
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err) {
      console.warn('Gagal mengakses kamera:', err);
      setCameraError('Tidak dapat mengakses kamera. Pastikan izin kamera telah diberikan di browser.');
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    const size = Math.min(video.videoWidth || 300, video.videoHeight || 300);
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Crop tengah persegi
      const startX = ((video.videoWidth || size) - size) / 2;
      const startY = ((video.videoHeight || size) - size) / 2;
      ctx.drawImage(video, startX, startY, size, size, 0, 0, 256, 256);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      setPreviewImage(dataUrl);
      setSelectedAvatar(dataUrl);
      stopCamera();
    }
  };

  // 3. Unggah Berkas Foto dari Komputer/HP
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFeedbackMsg({ type: 'error', text: 'Harap pilih berkas gambar (JPG, PNG, WebP).' });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const rawUrl = event.target?.result as string;
      // Kompres ke ukuran avatar yang pas
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 256;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          setPreviewImage(dataUrl);
          setSelectedAvatar(dataUrl);
        }
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  };

  // 4. Terapkan Foto Terpilih
  const handleApplyAvatar = () => {
    const updated: UserProfile =
      userProfile.role === 'student'
        ? {
            ...userProfile,
            name: fullName.trim(),
            className: className.trim(),
            avatar: selectedAvatar,
          }
        : {
            ...userProfile,
            name: fullName.trim(),
            title: className.trim(),
            avatar: selectedAvatar,
          };

    onUpdateProfile(updated);
    setFeedbackMsg({ type: 'success', text: 'Foto profil berhasil diperbarui!' });
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  const handleRemoveAvatar = () => {
    setSelectedAvatar(undefined);
    setPreviewImage(null);
    const updated: UserProfile = {
      ...userProfile,
      avatar: undefined,
    };
    onUpdateProfile(updated);
    setFeedbackMsg({ type: 'success', text: 'Foto profil dihapus (menggunakan inisial).' });
  };

  return (
    <div className="profile-modal-backdrop" role="dialog" aria-modal="true">
      <div className="profile-modal-window">
        {/* Header Modal */}
        <div className="profile-modal-header">
          <div className="profile-header-user">
            <div className="profile-header-avatar">
              {selectedAvatar ? (
                <img src={selectedAvatar} alt="Foto Profil" className="avatar-img-circle" />
              ) : (
                <span>{getInitials(fullName || userProfile.name)}</span>
              )}
            </div>
            <div>
              <h2 className="profile-header-title">{fullName || userProfile.name}</h2>
              <span className="profile-header-sub">
                {userProfile.role === 'teacher' ? 'Akun Pendidik (Guru)' : className || 'Siswa Kelas 12 IPA'}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="btn-modal-close"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            aria-label="Tutup"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigasi */}
        <div className="profile-tab-bar">
          <button
            type="button"
            className={`profile-tab-btn ${activeTab === 'edit' ? 'active' : ''}`}
            onClick={() => setActiveTab('edit')}
          >
            <User size={16} />
            <span>Edit Profil</span>
          </button>

          <button
            type="button"
            className={`profile-tab-btn ${activeTab === 'avatar' ? 'active' : ''}`}
            onClick={() => setActiveTab('avatar')}
          >
            <Camera size={16} />
            <span>Ganti Foto &amp; Avatar</span>
          </button>

          <button
            type="button"
            className={`profile-tab-btn ${activeTab === 'score' ? 'active' : ''}`}
            onClick={() => setActiveTab('score')}
          >
            <Trophy size={16} />
            <span>Skor Pengerjaan Soal</span>
          </button>
        </div>

        {/* Notifikasi Umpan Balik */}
        {feedbackMsg && (
          <div className={`profile-feedback-box ${feedbackMsg.type}`}>
            {feedbackMsg.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
            <span>{feedbackMsg.text}</span>
          </div>
        )}

        {/* Konten Scrollable */}
        <div className="profile-modal-body">
          {/* TAB 1: EDIT PROFIL */}
          {activeTab === 'edit' && (
            <form onSubmit={handleSaveInfo} className="profile-form">
              <div className="form-group">
                <label className="form-label" htmlFor="edit-name">
                  Nama Lengkap Siswa / Pendidik
                </label>
                <input
                  id="edit-name"
                  type="text"
                  className="form-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Masukkan nama lengkap Anda..."
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="edit-class">
                  {userProfile.role === 'teacher' ? 'Gelar / Mata Pelajaran' : 'Kelas &amp; Jurusan'}
                </label>
                <input
                  id="edit-class"
                  type="text"
                  className="form-input"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="Contoh: Kelas 12 IPA 1 / Fase F"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Peran Akun</label>
                <div className="profile-role-pill">
                  {userProfile.role === 'teacher' ? 'Pendidik / Guru Kimia' : 'Siswa Pembelajar ChemVerse'}
                </div>
              </div>

              <div className="profile-actions-row">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setActiveTab('avatar')}
                >
                  <Camera size={16} />
                  <span>Ubah Foto Profil &rarr;</span>
                </button>

                <button type="submit" className="btn btn-primary">
                  <Check size={16} />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: GANTI FOTO PROFIL (AMBIL FOTO / KAMERA / AVATAR) */}
          {activeTab === 'avatar' && (
            <div className="avatar-selector-section">
              {/* Opsi 3 Metode Ganti Foto */}
              <div className="avatar-method-pills">
                <button
                  type="button"
                  className={`method-pill-btn ${avatarMethod === 'presets' ? 'active' : ''}`}
                  onClick={() => {
                    stopCamera();
                    setAvatarMethod('presets');
                  }}
                >
                  <Sparkles size={15} />
                  <span>Avatar Karakter</span>
                </button>

                <button
                  type="button"
                  className={`method-pill-btn ${avatarMethod === 'upload' ? 'active' : ''}`}
                  onClick={() => {
                    stopCamera();
                    setAvatarMethod('upload');
                  }}
                >
                  <Upload size={15} />
                  <span>Ambil Foto / Galeri</span>
                </button>

                <button
                  type="button"
                  className={`method-pill-btn ${avatarMethod === 'camera' ? 'active' : ''}`}
                  onClick={() => {
                    setAvatarMethod('camera');
                    startCamera();
                  }}
                >
                  <Camera size={15} />
                  <span>Kamera Langsung</span>
                </button>
              </div>

              {/* Sub-tampilan 1: Avatar Pilihan (Presets) */}
              {avatarMethod === 'presets' && (
                <div>
                  <p className="avatar-hint-text">
                    Pilih avatar karakter sains favorit untuk digunakan sebagai foto profil Anda:
                  </p>
                  <div className="avatar-presets-grid">
                    {AVATAR_PRESETS.map((p) => {
                      const isSelected = selectedAvatar === p.svgDataUrl;
                      return (
                        <div
                          key={p.id}
                          className={`avatar-preset-card ${isSelected ? 'selected' : ''}`}
                          onClick={() => {
                            setSelectedAvatar(p.svgDataUrl);
                            setPreviewImage(p.svgDataUrl);
                          }}
                          role="button"
                          tabIndex={0}
                          title={p.name}
                        >
                          <img src={p.svgDataUrl} alt={p.name} className="preset-img" />
                          <span className="preset-name">{p.name}</span>
                          {isSelected && (
                            <div className="preset-check-badge">
                              <Check size={12} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Sub-tampilan 2: Unggah Foto dari File / Galeri */}
              {avatarMethod === 'upload' && (
                <div className="avatar-upload-zone">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileUpload}
                  />

                  {previewImage ? (
                    <div className="upload-preview-area">
                      <img src={previewImage} alt="Pratinjau" className="upload-preview-img" />
                      <p className="upload-preview-title">Foto Berhasil Dimuat</p>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <RefreshCw size={14} />
                        <span>Pilih Foto Lain</span>
                      </button>
                    </div>
                  ) : (
                    <div
                      className="upload-drop-card"
                      onClick={() => fileInputRef.current?.click()}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="upload-icon-circle">
                        <Upload size={28} />
                      </div>
                      <h4>Pilih Berkas Foto</h4>
                      <p>Mendukung format JPG, PNG, atau WebP dari perangkat Anda.</p>
                      <button type="button" className="btn btn-primary btn-sm">
                        <span>Buka Galeri / Berkas</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Sub-tampilan 3: Kamera Langsung */}
              {avatarMethod === 'camera' && (
                <div className="camera-capture-zone">
                  {cameraError ? (
                    <div className="camera-error-box">
                      <AlertCircle size={24} color="#dc2626" />
                      <p>{cameraError}</p>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={startCamera}
                      >
                        <RefreshCw size={14} />
                        <span>Coba Akses Lagi</span>
                      </button>
                    </div>
                  ) : previewImage && !isCameraActive ? (
                    <div className="upload-preview-area">
                      <img src={previewImage} alt="Hasil Foto" className="upload-preview-img" />
                      <p className="upload-preview-title">Hasil Jepretan Kamera</p>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={startCamera}
                      >
                        <Camera size={14} />
                        <span>Jepret Ulang</span>
                      </button>
                    </div>
                  ) : (
                    <div className="camera-viewfinder-box">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="camera-video-stream"
                      />
                      <div className="camera-overlay-frame" />
                      <div className="camera-actions-bar">
                        <button
                          type="button"
                          className="btn-capture-round"
                          onClick={capturePhoto}
                          title="Jepret Foto"
                        >
                          <div className="capture-inner-circle" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tombol Simpan & Hapus Foto */}
              <div className="avatar-footer-actions">
                {userProfile.avatar && (
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={handleRemoveAvatar}
                  >
                    <Trash2 size={16} />
                    <span>Hapus Foto</span>
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleApplyAvatar}
                  disabled={!selectedAvatar}
                >
                  <Check size={16} />
                  <span>Pasang Foto Profil Ini</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: SKOR PENGERJAAN SOAL */}
          {activeTab === 'score' && (
            <div className="score-overview-section">
              {/* Kartu Skor Besar */}
              <div className="score-summary-banner">
                <div className="score-big-icon">
                  <Trophy size={36} color="#d97706" />
                </div>
                <div className="score-summary-text">
                  <h3>Skor Latihan Modul 1</h3>
                  <p>Evaluasi Pemahaman Reaksi Redoks &amp; Sel Elektrolisis</p>
                  <div className="score-number-pill">
                    <strong>{currentScore}</strong> / {maxScore} Soal Selesai ({scorePercent}%)
                  </div>
                </div>
              </div>

              {/* Status Evaluasi */}
              <div className="score-status-row">
                <div className="status-stat-card">
                  <span className="stat-label">Status Pengerjaan</span>
                  <span className={`stat-badge ${isCompleted ? 'success' : 'progress'}`}>
                    {isCompleted ? '✓ Tuntas Sempurna' : 'Sedang Belajar'}
                  </span>
                </div>

                <div className="status-stat-card">
                  <span className="stat-label">Poin Prestasi</span>
                  <span className="stat-val text-amber">+{currentScore * 25} XP</span>
                </div>

                <div className="status-stat-card">
                  <span className="stat-label">Waktu Login Terakhir</span>
                  <span className="stat-val">{studentRecord?.loginTime || 'Hari ini'}</span>
                </div>
              </div>

              {/* Progress Bar Visual */}
              <div className="score-progress-box">
                <div className="progress-labels-row">
                  <span>Progres Ketuntasan Modul</span>
                  <strong>{scorePercent}%</strong>
                </div>
                <div className="progress-track-bg">
                  <div
                    className={`progress-track-fill ${
                      scorePercent === 100 ? 'fill-green' : 'fill-purple'
                    }`}
                    style={{ width: `${scorePercent}%` }}
                  />
                </div>
              </div>

              {/* Tombol Buka Lembar Kuis */}
              {onOpenQuizSheet && (
                <div className="score-open-quiz-cta">
                  <p>
                    Ingin menuntaskan sisa soal atau mengulang kuis untuk meningkatkan pemahaman Anda?
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      onClose();
                      onOpenQuizSheet();
                    }}
                  >
                    <BookOpen size={16} />
                    <span>Buka Lembar Kuis (Cek Pemahaman) &rarr;</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

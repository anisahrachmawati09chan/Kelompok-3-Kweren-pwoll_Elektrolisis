import React, { useState } from 'react';
import {
  Search,
  Bell,
  ChevronDown,
  User,
  LogOut,
  BookOpen,
  MessageSquare,
  HelpCircle,
  Edit3,
  Camera,
  Trophy,
} from 'lucide-react';
import type { UserProfile } from '../../utils/studentRecords';
import { studentRecordStore } from '../../utils/studentRecords';
import { ProfileModal } from '../profile/ProfileModal';

interface TopNavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenStudySheet: () => void;
  userProfile: UserProfile;
  onLogout?: () => void;
  onOpenTeacherDashboard?: () => void;
  onOpenTeacher?: () => void;
  isTeacherActive?: boolean;
  onOpenHelp?: () => void;
  onUpdateProfile?: (updated: UserProfile) => void;
}

/**
 * TopNavbar bergaya pill rounded seperti gambar referensi (Image 1 & Image 2).
 * Menampilkan pencarian konsep kimia, shortcut Tanya Guru, Panel Guru, Bantuan, notifikasi, dan profil pengguna.
 */
export const TopNavbar: React.FC<TopNavbarProps> = ({
  searchQuery,
  onSearchChange,
  onOpenStudySheet,
  userProfile,
  onLogout,
  onOpenTeacherDashboard,
  onOpenTeacher,
  isTeacherActive = false,
  onOpenHelp,
  onUpdateProfile,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [profileModalTab, setProfileModalTab] = useState<'edit' | 'avatar' | 'score'>('edit');

  // Inisial avatar
  const getInitials = (fullName: string): string => {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 0 || !parts[0]) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const initials = getInitials(userProfile.name);
  const isTeacher = userProfile.role === 'teacher';
  const roleSubtitle = isTeacher ? userProfile.title : userProfile.className;

  // Skor Siswa untuk ditampilkan di dropdown
  const studentRecord = studentRecordStore.getStudentRecord(userProfile.name);
  const currentScore = studentRecord ? studentRecord.score : 0;
  const maxScore = studentRecord ? studentRecord.maxScore : 4;
  const scorePercent = Math.round((currentScore / (maxScore || 1)) * 100);
  const isCompleted = studentRecord ? studentRecord.status === 'Selesai Latihan' : currentScore >= maxScore;

  return (
    <>
      <header className="dashboard-topbar">
      {/* Search Bar Pill */}
      <div className="search-box-pill">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Cari konsep sel elektrolisis, rumus, elektroda..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Sisi Kanan: Tanya Guru, Panel Guru (Jika Guru), Bantuan, Notifikasi & Profil */}
      <div className="topbar-right">
        {/* Tombol Tanya Guru */}
        {onOpenTeacher && (
          <button
            type="button"
            className={`topbar-teacher-pill-btn ${isTeacherActive ? 'active' : ''}`}
            onClick={onOpenTeacher}
            title="Tanya dengan Guru & Ruang Diskusi Terbimbing"
          >
            <MessageSquare size={16} />
            <span>Tanya Guru</span>
            <span className="teacher-btn-dot" />
          </button>
        )}

        {/* Shortcut Dashboard Guru jika pengguna adalah Guru */}
        {isTeacher && onOpenTeacherDashboard && (
          <button
            type="button"
            className="btn btn-secondary btn-sm teacher-quick-pill"
            onClick={onOpenTeacherDashboard}
            title="Buka Dashboard Panel Guru"
          >
            <BookOpen size={15} />
            <span>Panel Guru</span>
          </button>
        )}

        {/* Tombol Pusat Bantuan & Tim Pendiri */}
        {onOpenHelp && (
          <button
            type="button"
            className="notification-pill-btn"
            title="Pusat Bantuan & Kontak Tim Pendiri"
            aria-label="Pusat Bantuan"
            onClick={onOpenHelp}
          >
            <HelpCircle size={18} />
          </button>
        )}

        {/* Tombol Notifikasi */}
        <button
          type="button"
          className="notification-pill-btn"
          title="Notifikasi Materi Baru: Modul 1 Aktif"
          aria-label="Notifikasi"
          onClick={onOpenStudySheet}
        >
          <Bell size={18} />
          <span className="notif-badge-dot" />
        </button>

        {/* Profil Pengguna yang Sedang Login */}
        <div style={{ position: 'relative' }}>
          <div
            className="user-profile-pill"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            title={`Profil: ${userProfile.name} (${roleSubtitle})`}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setIsDropdownOpen(!isDropdownOpen);
              }
            }}
          >
            <div
              className={`user-avatar-circle ${isTeacher ? 'teacher-avatar-circle' : ''}`}
            >
              {userProfile.avatar ? (
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="user-avatar-img"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>
            <div>
              <div className="user-name">{userProfile.name}</div>
              <span className="user-role-badge">{roleSubtitle}</span>
            </div>
            <ChevronDown size={14} className="user-dropdown-icon" />
          </div>

          {/* Dropdown Menu Profil Pengguna */}
          {isDropdownOpen && (
            <div className="profile-dropdown-menu">
              <div className="dropdown-user-info">
                <div
                  className={`dropdown-avatar ${isTeacher ? 'teacher-avatar-circle' : ''}`}
                >
                  {userProfile.avatar ? (
                    <img
                      src={userProfile.avatar}
                      alt={userProfile.name}
                      className="user-avatar-img"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span>{initials}</span>
                  )}
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <strong style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                    {userProfile.name}
                  </strong>
                  <span>{roleSubtitle}</span>
                </div>
              </div>

              {/* Ringkasan Skor Pengerjaan Soal (Bisa Diklik) */}
              {!isTeacher && (
                <div
                  className="dropdown-score-card"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setProfileModalTab('score');
                    setIsProfileModalOpen(true);
                  }}
                  role="button"
                  tabIndex={0}
                  title="Klik untuk melihat rincian skor pengerjaan soal"
                >
                  <div className="dropdown-score-left">
                    <Trophy size={18} color="#d97706" />
                    <div>
                      <span className="dropdown-score-title">
                        Skor: {currentScore} / {maxScore} Soal
                      </span>
                      <span className="dropdown-score-sub">{scorePercent}% Ketuntasan</span>
                    </div>
                  </div>
                  <span className="dropdown-score-badge">
                    {isCompleted ? '✓ Tuntas' : 'Belajar'}
                  </span>
                </div>
              )}

              <hr className="dropdown-divider" />

              {/* Tombol Edit Profil */}
              <button
                type="button"
                className="dropdown-menu-item"
                onClick={() => {
                  setIsDropdownOpen(false);
                  setProfileModalTab('edit');
                  setIsProfileModalOpen(true);
                }}
              >
                <Edit3 size={16} />
                <span>Edit Profil</span>
              </button>

              {/* Tombol Ganti Foto Profil */}
              <button
                type="button"
                className="dropdown-menu-item"
                onClick={() => {
                  setIsDropdownOpen(false);
                  setProfileModalTab('avatar');
                  setIsProfileModalOpen(true);
                }}
              >
                <Camera size={16} />
                <span>Ganti Foto Profil</span>
              </button>

              {/* Tombol Skor Pengerjaan Soal */}
              <button
                type="button"
                className="dropdown-menu-item"
                onClick={() => {
                  setIsDropdownOpen(false);
                  setProfileModalTab('score');
                  setIsProfileModalOpen(true);
                }}
              >
                <Trophy size={16} />
                <span>Skor Pengerjaan Soal</span>
              </button>

              <hr className="dropdown-divider" />

              {isTeacher && onOpenTeacherDashboard && (
                <button
                  type="button"
                  className="dropdown-menu-item"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    onOpenTeacherDashboard();
                  }}
                >
                  <BookOpen size={16} />
                  <span>Buka Dashboard Guru</span>
                </button>
              )}

              {onOpenTeacher && (
                <button
                  type="button"
                  className="dropdown-menu-item"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    onOpenTeacher();
                  }}
                >
                  <MessageSquare size={16} />
                  <span>Tanya Guru & Ruang Diskusi</span>
                </button>
              )}

              <button
                type="button"
                className="dropdown-menu-item"
                onClick={() => {
                  setIsDropdownOpen(false);
                  onOpenStudySheet();
                }}
              >
                <User size={16} />
                <span>Buka Lembar Kerja Belajar</span>
              </button>

              {onOpenHelp && (
                <button
                  type="button"
                  className="dropdown-menu-item"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    onOpenHelp();
                  }}
                >
                  <HelpCircle size={16} />
                  <span>Pusat Bantuan & Kontak Pendiri</span>
                </button>
              )}

              {onLogout && (
                <button
                  type="button"
                  className="dropdown-menu-item text-danger"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    onLogout();
                  }}
                >
                  <LogOut size={16} />
                  <span>Ganti Akun / Keluar</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>

    {/* Modal Lengkap: Edit Profil, Ganti Foto (Ambil Foto/Kamera/Avatar), & Skor Pengerjaan Soal */}
    {isProfileModalOpen && (
      <ProfileModal
        key={`${userProfile.name}-${userProfile.avatar || ''}-${profileModalTab}`}
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userProfile={userProfile}
        onUpdateProfile={(updated) => {
          onUpdateProfile?.(updated);
        }}
        initialTab={profileModalTab}
        onOpenQuizSheet={onOpenStudySheet}
      />
    )}
  </>
  );
};

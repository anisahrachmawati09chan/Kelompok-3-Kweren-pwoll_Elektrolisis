import React, { useState } from 'react';
import { ArrowRight, Sparkles, Atom, FlaskConical } from 'lucide-react';
import type { UserProfile } from '../../utils/studentRecords';
import { getInitials } from '../../utils/avatarPresets';

interface WelcomeBannerProps {
  userProfile?: UserProfile;
  studentName?: string;
  onStartLearning: () => void;
  onOpenVirtualLab?: () => void;
}

/**
 * WelcomeBanner: 2 banner atas:
 * 1. Banner Peach: Sambutan ramah disesuaikan dengan profil akun yang login
 *    (nama, foto/avatar atau inisial, dan kelas/jabatan), penjelasan konsep
 *    sel elektrolisis, serta tombol cepat ke Lab Virtual Interaktif.
 * 2. Banner Putih/Lavender: Ajakan belajar Modul 1 dengan link CTA dan perolehan poin XP.
 */
export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({
  userProfile,
  studentName = 'Siswa',
  onStartLearning,
  onOpenVirtualLab,
}) => {
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);

  const displayName = userProfile?.name || studentName;
  const trimmed = displayName.trim();
  const firstName = trimmed ? trimmed.split(/\s+/)[0] : 'Siswa';
  const isTeacher = userProfile?.role === 'teacher';
  const roleSubtitle = userProfile
    ? userProfile.role === 'teacher'
      ? userProfile.title
      : userProfile.className
    : '';
  const avatarUrl = userProfile?.avatar;
  const showAvatarImg = Boolean(avatarUrl && failedAvatarUrl !== avatarUrl);
  const initials = getInitials(displayName);

  return (
    <div className="banners-grid-row">
      {/* 1. Banner Peach (Sambutan Personal, Lab Virtual CTA & Profil Akun Login) */}
      <div className="banner-card greeting-banner">
        <div className="greeting-banner-content">
          <h2 className="greeting-heading">Selamat Belajar, {firstName}!</h2>
          <p className="greeting-text">
            Kuasai konsep <strong>Sel Elektrolisis SMA Kelas 12</strong>. Pelajari bagaimana arus listrik searah (DC)
            mengurai senyawa menjadi unsur melalui reaksi redoks tidak spontan!
          </p>

          <div className="greeting-action-row">
            {onOpenVirtualLab && (
              <button
                type="button"
                className="btn-lab-cta"
                onClick={onOpenVirtualLab}
                title="Buka Lab Virtual Interaktif untuk mempraktikkan reaksi elektrolisis"
              >
                <FlaskConical size={16} />
                <span>Buka Lab Virtual Interaktif</span>
              </button>
            )}
            <div className="greeting-pill-badge">
              <Sparkles size={14} />
              <span>Fase F Kurikulum Merdeka</span>
            </div>
          </div>
        </div>

        {/* Profil Akun yang Sedang Login (Foto/Avatar atau Inisial + Identitas Kelas/Peran) */}
        <div
          className="greeting-illustration-box"
          title={roleSubtitle ? `${displayName} (${roleSubtitle})` : displayName}
        >
          <div className="greeting-profile-showcase">
            <div className="greeting-avatar-ring">
              {showAvatarImg ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="greeting-avatar-img"
                  referrerPolicy="no-referrer"
                  onError={() => setFailedAvatarUrl(avatarUrl || null)}
                />
              ) : (
                <div
                  className={`greeting-avatar-fallback ${isTeacher ? 'teacher-avatar-circle' : ''}`}
                >
                  <span>{initials}</span>
                </div>
              )}
            </div>
            {roleSubtitle && (
              <span className="greeting-profile-badge">{roleSubtitle}</span>
            )}
          </div>
        </div>
      </div>

      {/* 2. Banner Promo Modul 1 (Putih/Lavender) */}
      <div className="banner-card target-banner">
        <div className="target-banner-content">
          <h3 className="target-title">Target Modul 1: Dasar Elektrokimia</h3>
          <p className="target-desc">
            Pelajari konsep pelepasan & penerimaan elektron, aturan KRAO (Katode Reduksi, Anode Oksidasi), dan komponen sel!
          </p>
          <div className="target-action-row">
            <span className="reward-coin-pill">
              <Sparkles size={12} />
              <span>+50 XP</span>
            </span>
            <button
              type="button"
              className="banner-link-btn"
              onClick={onStartLearning}
            >
              <span>Buka Lembar Modul</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Graphic Box */}
        <div className="target-banner-graphic" aria-hidden="true">
          <div style={{ textAlign: 'center' }}>
            <Atom size={44} className="icon-pulse" />
            <div style={{ fontSize: '0.65rem', fontWeight: 800, marginTop: '4px', letterSpacing: '0.05em' }}>
              MODUL 1
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

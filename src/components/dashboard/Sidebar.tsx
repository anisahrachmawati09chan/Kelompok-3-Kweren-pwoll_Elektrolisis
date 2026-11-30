import React from 'react';
import { Home, LayoutGrid, MessageSquare, Clock, HelpCircle, LogOut, FlaskConical, BookOpen, CheckSquare } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onLogout?: () => void;
  isTeacher?: boolean;
}

/**
 * Sidebar bergaya modern seperti gambar referensi:
 * - Warna dasar Deep Indigo
 * - Notch kurva aktif (curved seamless notch)
 * - Tombol gambar rumah (Home) untuk beranda utama
 * - Tab Dashboard Guru (jika yang login adalah Guru)
 * - Ikon navigasi bersih dan ramah bagi yang baru belajar React
 */
export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  onLogout,
  isTeacher = false,
}) => {
  const baseNavItems = [
    { id: 'home', label: 'Dashboard — Seluruh kegiatan pembelajaran elektrolisis.', icon: Home },
    { id: 'modules', label: 'Modul Belajar (Bab 1–5)', icon: BookOpen },
    { id: 'quiz', label: 'Bank Soal & Latihan Ujian', icon: CheckSquare },
    { id: 'reference', label: 'Pusat Referensi — Glosarium, rangkuman materi, kumpulan rumus, dan daftar pustaka.', icon: LayoutGrid },
    { id: 'discuss', label: 'Forum Diskusi — Diskusi dan tanya jawab pembelajaran.', icon: MessageSquare, hasDot: true },
    { id: 'history', label: 'Riwayat Belajar — Riwayat aktivitas, nilai evaluasi, dan progres belajar.', icon: Clock },
    { id: 'help', label: 'Pusat Bantuan & Tim Pendiri', icon: HelpCircle },
  ];

  const navItems = isTeacher
    ? [
        { id: 'teacher', label: 'Dashboard Guru', icon: BookOpen },
        ...baseNavItems,
      ]
    : baseNavItems;

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-top">
        {/* Logo ChemVerse */}
        <div className="sidebar-logo">
          <div className="logo-circle" title="ChemVerse Learning">
            <FlaskConical size={20} />
          </div>
          <span className="logo-label">CHEM</span>
        </div>

        {/* Menu Navigasi Vertikal */}
        <ul className="sidebar-nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <li
                key={item.id}
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <button
                  type="button"
                  className="sidebar-nav-btn"
                  onClick={() => onTabChange(item.id)}
                  title={item.label}
                  aria-label={item.label}
                >
                  <Icon size={20} />
                  {item.hasDot && <span className="sidebar-teacher-dot" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Tombol Bawah (Keluar / Ganti Akun) */}
      <div className="sidebar-bottom">
        <button
          type="button"
          className="sidebar-logout-btn"
          onClick={onLogout}
          title="Keluar / Ganti Akun"
          aria-label="Keluar / Ganti Akun"
        >
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
};

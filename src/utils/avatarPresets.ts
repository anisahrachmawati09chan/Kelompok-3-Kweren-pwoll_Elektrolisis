/**
 * Avatar Presets untuk Profil Pengguna ChemVerse
 * Kumpulan avatar SVG resolusi tinggi yang dapat langsung dipilih siswa & guru.
 */

export interface AvatarPreset {
  id: string;
  name: string;
  category: 'Karakter' | 'Maskot Lab' | 'Ikon Sains';
  svgDataUrl: string;
}

const encodeSvg = (svgString: string): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svgString.trim())}`;

export const AVATAR_PRESETS: AvatarPreset[] = [
  {
    id: 'avatar-chemist-girl',
    name: 'Siswi Peneliti',
    category: 'Karakter',
    svgDataUrl: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="#FDE047"/>
        <!-- Rambut -->
        <path d="M25 55C20 40 25 22 50 20C75 22 80 40 75 55C72 45 68 32 50 32C32 32 28 45 25 55Z" fill="#78350F"/>
        <!-- Wajah -->
        <ellipse cx="50" cy="52" rx="24" ry="26" fill="#FDE68A"/>
        <!-- Poni -->
        <path d="M28 38C35 30 65 30 72 38C65 34 35 34 28 38Z" fill="#78350F"/>
        <!-- Mata -->
        <circle cx="42" cy="50" r="3" fill="#1E293B"/>
        <circle cx="58" cy="50" r="3" fill="#1E293B"/>
        <circle cx="43" cy="49" r="1" fill="#FFFFFF"/>
        <circle cx="59" cy="49" r="1" fill="#FFFFFF"/>
        <!-- Kacamata Lab -->
        <rect x="34" y="44" width="15" height="12" rx="4" fill="none" stroke="#0284C7" stroke-width="2"/>
        <rect x="51" y="44" width="15" height="12" rx="4" fill="none" stroke="#0284C7" stroke-width="2"/>
        <line x1="49" y1="50" x2="51" y2="50" stroke="#0284C7" stroke-width="2"/>
        <!-- Senyum -->
        <path d="M44 64C47 67 53 67 56 64" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round"/>
        <!-- Pipi Merona -->
        <ellipse cx="36" cy="58" rx="4" ry="2.5" fill="#FCA5A5" opacity="0.6"/>
        <ellipse cx="64" cy="58" rx="4" ry="2.5" fill="#FCA5A5" opacity="0.6"/>
        <!-- Jas Lab Putih -->
        <path d="M26 88C30 74 40 72 50 72C60 72 70 74 74 88L70 98H30L26 88Z" fill="#F8FAFC"/>
        <path d="M50 72V98" stroke="#CBD5E1" stroke-width="2"/>
        <!-- Dasi Kupu / Kerah -->
        <polygon points="45,74 50,78 55,74 50,72" fill="#8B5CF6"/>
      </svg>
    `),
  },
  {
    id: 'avatar-chemist-boy',
    name: 'Siswa Peneliti',
    category: 'Karakter',
    svgDataUrl: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="#BAE6FD"/>
        <!-- Rambut Pendek -->
        <path d="M26 44C26 28 35 18 50 18C65 18 74 28 74 44C70 34 62 26 50 26C38 26 30 34 26 44Z" fill="#1E293B"/>
        <!-- Wajah -->
        <ellipse cx="50" cy="52" rx="23" ry="25" fill="#FED7AA"/>
        <!-- Mata Ceria -->
        <circle cx="42" cy="49" r="3" fill="#1E293B"/>
        <circle cx="58" cy="49" r="3" fill="#1E293B"/>
        <circle cx="43" cy="48" r="1" fill="#FFFFFF"/>
        <circle cx="59" cy="48" r="1" fill="#FFFFFF"/>
        <!-- Alis -->
        <path d="M38 43C41 42 45 43 47 44" stroke="#1E293B" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M62 43C59 42 55 43 53 44" stroke="#1E293B" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <!-- Senyum -->
        <path d="M43 62C47 66 53 66 57 62" fill="none" stroke="#C2410C" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Jas Lab -->
        <path d="M28 88C32 74 42 72 50 72C58 72 68 74 72 88L68 98H32L28 88Z" fill="#FFFFFF"/>
        <path d="M50 72V98" stroke="#94A3B8" stroke-width="2"/>
        <polygon points="50,72 45,80 50,86 55,80" fill="#0284C7"/>
      </svg>
    `),
  },
  {
    id: 'avatar-atom-mascot',
    name: 'Maskot Atom Reaktif',
    category: 'Maskot Lab',
    svgDataUrl: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="#EDE9FE"/>
        <!-- Lintasan Elektron -->
        <ellipse cx="50" cy="50" rx="36" ry="12" fill="none" stroke="#8B5CF6" stroke-width="2.5" transform="rotate(-30 50 50)"/>
        <ellipse cx="50" cy="50" rx="36" ry="12" fill="none" stroke="#06B6D4" stroke-width="2.5" transform="rotate(30 50 50)"/>
        <ellipse cx="50" cy="50" rx="36" ry="12" fill="none" stroke="#F59E0B" stroke-width="2.5" transform="rotate(90 50 50)"/>
        <!-- Elektron Mengorbit -->
        <circle cx="22" cy="34" r="4.5" fill="#EC4899"/>
        <circle cx="78" cy="66" r="4.5" fill="#06B6D4"/>
        <circle cx="50" cy="14" r="4.5" fill="#F59E0B"/>
        <!-- Inti Atom Tersenyum -->
        <circle cx="50" cy="50" r="18" fill="#7C3AED"/>
        <circle cx="45" cy="47" r="2.5" fill="#FFFFFF"/>
        <circle cx="55" cy="47" r="2.5" fill="#FFFFFF"/>
        <path d="M46 54C48 57 52 57 54 54" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'avatar-flask-mascot',
    name: 'Erlenmeyer Ceria',
    category: 'Maskot Lab',
    svgDataUrl: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="#CFFAFE"/>
        <!-- Labu Erlenmeyer -->
        <path d="M44 22H56V36L74 72C76 76 73 80 68 80H32C27 80 24 76 26 72L44 36V22Z" fill="#FFFFFF" stroke="#0284C7" stroke-width="3" stroke-linejoin="round"/>
        <!-- Cairan Kimia Biru/Ungu -->
        <path d="M30 68L36 56C42 58 58 54 64 56L70 68C72 72 70 76 66 76H34C30 76 28 72 30 68Z" fill="#38BDF8"/>
        <!-- Gelembung -->
        <circle cx="45" cy="64" r="3" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="56" cy="68" r="2" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="50" cy="46" r="3" fill="#0284C7" opacity="0.6"/>
        <!-- Wajah Manis -->
        <circle cx="45" cy="46" r="2" fill="#0F172A"/>
        <circle cx="55" cy="46" r="2" fill="#0F172A"/>
        <path d="M47 50C48 52 52 52 53 50" fill="none" stroke="#0F172A" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'avatar-electro-expert',
    name: 'Spesialis Elektrokimia',
    category: 'Karakter',
    svgDataUrl: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="#FEF3C7"/>
        <!-- Rambut Nyentrik Keren -->
        <path d="M28 42C24 28 32 16 50 14C68 16 76 28 72 42C68 32 60 22 50 22C40 22 32 32 28 42Z" fill="#D97706"/>
        <ellipse cx="50" cy="52" rx="22" ry="24" fill="#FDE68A"/>
        <!-- Kilat Petir di Dahi -->
        <path d="M52 26L46 34H52L48 42L56 32H50L52 26Z" fill="#EF4444"/>
        <!-- Mata -->
        <circle cx="42" cy="50" r="3" fill="#1E293B"/>
        <circle cx="58" cy="50" r="3" fill="#1E293B"/>
        <circle cx="43" cy="49" r="1" fill="#FFFFFF"/>
        <circle cx="59" cy="49" r="1" fill="#FFFFFF"/>
        <!-- Senyum Percaya Diri -->
        <path d="M44 62C48 66 54 66 58 62" fill="none" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Baju Biru Navy & Baterai Badge -->
        <path d="M26 88C30 74 40 72 50 72C60 72 70 74 74 88L70 98H30L26 88Z" fill="#1E1B4B"/>
        <rect x="44" y="78" width="12" height="16" rx="2" fill="#EAB308"/>
        <rect x="47" y="75" width="6" height="3" rx="1" fill="#94A3B8"/>
      </svg>
    `),
  },
  {
    id: 'avatar-lab-cat',
    name: 'Kucing Laboratorium',
    category: 'Maskot Lab',
    svgDataUrl: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="#FFEDD5"/>
        <!-- Telinga Kucing -->
        <polygon points="26,38 34,16 48,32" fill="#FB923C"/>
        <polygon points="30,34 36,22 44,32" fill="#FCA5A5"/>
        <polygon points="74,38 66,16 52,32" fill="#FB923C"/>
        <polygon points="70,34 64,22 56,32" fill="#FCA5A5"/>
        <!-- Kepala Kucing -->
        <ellipse cx="50" cy="54" rx="26" ry="22" fill="#FED7AA"/>
        <!-- Kacamata Pengaman -->
        <ellipse cx="40" cy="50" rx="9" ry="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
        <ellipse cx="60" cy="50" rx="9" ry="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
        <line x1="49" y1="50" x2="51" y2="50" stroke="#0284C7" stroke-width="2"/>
        <!-- Mata Hijau -->
        <circle cx="40" cy="50" r="4" fill="#16A34A"/>
        <circle cx="60" cy="50" r="4" fill="#16A34A"/>
        <circle cx="41" cy="49" r="1.5" fill="#FFFFFF"/>
        <circle cx="61" cy="49" r="1.5" fill="#FFFFFF"/>
        <!-- Hidung & Mulut -->
        <polygon points="48,59 52,59 50,62" fill="#F43F5E"/>
        <path d="M46 64C48 66 50 64 50 62C50 64 52 66 54 64" fill="none" stroke="#78350F" stroke-width="1.5"/>
        <!-- Jas Lab Kucing -->
        <path d="M30 84C34 76 42 74 50 74C58 74 66 76 70 84L66 98H34L30 84Z" fill="#FFFFFF"/>
      </svg>
    `),
  },
  {
    id: 'avatar-professor',
    name: 'Profesor Kimia',
    category: 'Karakter',
    svgDataUrl: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="#E2E8F0"/>
        <!-- Rambut Putih Lebat -->
        <path d="M22 50C18 36 24 20 50 18C76 20 82 36 78 50C76 38 68 28 50 28C32 28 24 38 22 50Z" fill="#F8FAFC"/>
        <ellipse cx="50" cy="52" rx="22" ry="24" fill="#FED7AA"/>
        <!-- Kumis Putih Khas -->
        <path d="M38 64C44 60 48 64 50 63C52 64 56 60 62 64C56 67 44 67 38 64Z" fill="#F8FAFC"/>
        <!-- Kacamata Bulat -->
        <circle cx="40" cy="48" r="8" fill="none" stroke="#334155" stroke-width="2"/>
        <circle cx="60" cy="48" r="8" fill="none" stroke="#334155" stroke-width="2"/>
        <line x1="48" y1="48" x2="52" y2="48" stroke="#334155" stroke-width="2"/>
        <!-- Mata Bijak -->
        <circle cx="40" cy="48" r="2.5" fill="#1E293B"/>
        <circle cx="60" cy="48" r="2.5" fill="#1E293B"/>
        <!-- Dasi Kupu-Kupu Merah -->
        <polygon points="44,76 56,76 50,80" fill="#DC2626"/>
        <polygon points="44,84 56,84 50,80" fill="#DC2626"/>
        <circle cx="50" cy="80" r="2" fill="#991B1B"/>
      </svg>
    `),
  },
  {
    id: 'avatar-robot-chemist',
    name: 'Robot Chemist AI',
    category: 'Maskot Lab',
    svgDataUrl: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="#F1F5F9"/>
        <!-- Antena -->
        <line x1="50" y1="20" x2="50" y2="28" stroke="#64748B" stroke-width="3"/>
        <circle cx="50" cy="18" r="5" fill="#EF4444"/>
        <!-- Kepala Robot -->
        <rect x="28" y="28" width="44" height="40" rx="10" fill="#94A3B8" stroke="#475569" stroke-width="2.5"/>
        <!-- Layar Wajah -->
        <rect x="34" y="36" width="32" height="24" rx="6" fill="#0F172A"/>
        <!-- Mata LED Biru Bersinar -->
        <rect x="39" y="44" width="7" height="6" rx="2" fill="#38BDF8"/>
        <rect x="54" y="44" width="7" height="6" rx="2" fill="#38BDF8"/>
        <!-- Senyum LED -->
        <path d="M44 54H56" stroke="#4ADE80" stroke-width="2" stroke-linecap="round"/>
        <!-- Leher & Badan -->
        <rect x="42" y="68" width="16" height="8" fill="#64748B"/>
        <path d="M28 88C32 78 40 76 50 76C60 76 68 78 72 88L68 98H32L28 88Z" fill="#475569"/>
      </svg>
    `),
  },
];

/**
 * Mengambil 1-2 huruf inisial dari nama lengkap sebagai fallback avatar.
 */
export const getInitials = (fullName: string): string => {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

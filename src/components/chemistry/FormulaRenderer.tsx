import React from 'react';

interface FormulaRendererProps {
  formula: string;
  className?: string;
}

const SUBSCRIPT_MAP: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
};

/**
 * Komponen untuk menampilkan rumus dan persamaan kimia dengan akurat:
 * - Koefisien reaksi (angka di depan rumus seperti 2Cl-, 2e-, 2H2O, 4H+) berukuran normal (baseline)
 * - Angka indeks (subskrip setelah unsur seperti Cl2, H2O, SO4) diformat subskrip (₂ ₃ ₄)
 * - Muatan ion (superskrip seperti 2+, 3+, +, 2-, -) diformat superskrip (²⁺ ³⁺ ⁺ ²⁻ ⁻)
 */
export const FormulaRenderer: React.FC<FormulaRendererProps> = ({ formula, className = '' }) => {
  const formatted = formula
    .replace(/->/g, ' → ')
    .replace(/<=>/g, ' ⇌ ')
    .replace(/\^/g, '')
    // 1. Elektron bermuatan negatif: e- atau e^-
    .replace(/e\^-?/g, 'e⁻')
    .replace(/e-/g, 'e⁻')
    // 2. Muatan ion poliatom / berangka: 2+, 3+, 4+, 2-, 3-, 4-
    .replace(/2\+/g, '²⁺')
    .replace(/3\+/g, '³⁺')
    .replace(/4\+/g, '⁴⁺')
    .replace(/2-/g, '²⁻')
    .replace(/3-/g, '³⁻')
    .replace(/4-/g, '⁴⁻')
    // 3. Muatan ion tunggal (+ dan -) yang menempel pada unsur/senyawa
    .replace(/(?<=[A-Za-z\d\)])\+(?=[( \t\n\r,.]|$)/g, '⁺')
    .replace(/(?<=[A-Za-z\d\)])-(?=[( \t\n\r,.]|$)/g, '⁻')
    // 4. Subskrip indeks: HANYA angka yang langsung mengikuti lambang unsur atau tanda kurung tutup
    // Contoh: Cl2 -> Cl₂, H2O -> H₂O, (OH)2 -> (OH)₂
    // Koefisien di depan rumus (seperti 2Cl-, 2e-, 2H2O) tetap berukuran normal
    .replace(/(?<=[A-Za-z\)\]])(\d+)/g, (match) => {
      return match
        .split('')
        .map((d) => SUBSCRIPT_MAP[d] || d)
        .join('');
    });

  return (
    <span className={`chem-formula ${className}`}>
      {formatted}
    </span>
  );
};

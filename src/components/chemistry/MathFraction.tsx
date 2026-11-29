import React from 'react';

interface MathFractionProps {
  num: React.ReactNode;
  den: React.ReactNode;
  className?: string;
}

/**
 * Komponen untuk menampilkan pecahan matematika bertumpuk (atas-bawah)
 * dengan garis bagi horizontal bersih, menggantikan tanda garis miring (/).
 */
export const MathFraction: React.FC<MathFractionProps> = ({ num, den, className = '' }) => {
  return (
    <span className={`math-fraction ${className}`}>
      <span className="math-numerator">{num}</span>
      <span className="math-denominator">{den}</span>
    </span>
  );
};

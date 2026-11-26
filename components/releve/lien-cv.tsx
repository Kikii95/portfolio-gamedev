'use client';

import { usePathname } from 'next/navigation';
import { cvDeLaPage } from '@/lib/releve/portes';

interface LienCvProps {
  accueil: string;
  label: string;
  className: string;
}

// Le CV qui correspond à la page lue ; sur l'accueil, renvoie vers le choix des CV.
export function LienCv({ accueil, label, className }: LienCvProps) {
  const cv = cvDeLaPage(usePathname());
  return (
    <a href={cv ?? `${accueil}#portes`} className={className}>
      {label}
    </a>
  );
}

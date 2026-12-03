import { useTranslations } from 'next-intl';
import { LIENS } from '@/lib/releve/chemin';
import type { CvId } from '@/lib/releve/portes';
import { FicheDispo } from '../fiche-dispo';
import { LiensCv } from '../liens-cv';
import { Portrait } from '../portrait';

interface EnteteMetierProps {
  espace: string;
  cvs: readonly CvId[];
}

// Bandeau d'une page métier : le poste visé, la disponibilité, les CV, et la fiche à droite.
export function EnteteMetier({ espace, cvs }: EnteteMetierProps) {
  const t = useTranslations(espace);
  const joindre = useTranslations('releve.joindre');

  return (
    <header className="entete-metier">
      <div className="entete-metier-texte">
        <div className="hero-entete">
          <Portrait />
          <p className="mono surtitre">{t('surtitre')}</p>
        </div>
        <h1>{t('titre')}</h1>
        <p className="poste">
          <strong>{t('postes')}</strong>
          <span>{t('contrat')}</span>
        </p>
        <p className="chapo">{t('chapo')}</p>
        <div className="hero-actions">
          <LiensCv cvs={cvs} className="bouton plein" />
          <a className="bouton trait" href={LIENS.tel}>
            {joindre('appeler')}
          </a>
        </div>
      </div>
      <FicheDispo espace={espace} />
    </header>
  );
}

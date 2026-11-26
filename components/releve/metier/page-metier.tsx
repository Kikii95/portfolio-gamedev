import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { chemin } from '@/lib/releve/chemin';
import type { CvId } from '@/lib/releve/portes';
import { EnteteMetier } from './entete-metier';
import { AtoutsMetier, ChiffresMetier, ExperiencesMetier } from './corps-metier';

interface PageMetierProps {
  espace: string;
  section: 'service' | 'admin';
  cvs: readonly CvId[];
  versAutomatisation?: boolean;
}

function VersAutomatisation({ espace }: { espace: string }) {
  const t = useTranslations(espace);
  const locale = useLocale();
  return (
    <p className="vers-numerique">
      <span>{t('numerique.texte')}</span>{' '}
      <Link href={chemin(locale, '/automatisation')}>
        {t('numerique.lien')} <span aria-hidden="true">→</span>
      </Link>
    </p>
  );
}

// Une page par métier visé : même relevé, contenu et accent propres (DA § 3.4).
export function PageMetier({ espace, section, cvs, versAutomatisation = false }: PageMetierProps) {
  return (
    <div className="page-projets page-metier cadre" data-section={section}>
      <EnteteMetier espace={espace} cvs={cvs} />
      <ChiffresMetier espace={espace} />
      <ExperiencesMetier espace={espace} />
      <AtoutsMetier espace={espace} />
      {versAutomatisation && <VersAutomatisation espace={espace} />}
    </div>
  );
}

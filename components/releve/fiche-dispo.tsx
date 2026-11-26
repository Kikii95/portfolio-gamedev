import { useTranslations } from 'next-intl';
import { LIENS, TELEPHONE } from '@/lib/releve/chemin';

type LigneFiche = [libelle: string, valeur: string];

// Fiche de disponibilité : le relevé d'un candidat prêt, qui s'écrit ligne à ligne comme le journal du matin.
export function FicheDispo({ espace }: { espace: string }) {
  const t = useTranslations(espace);
  const joindre = useTranslations('releve.joindre');
  const lignes = t.raw('fiche.lignes') as LigneFiche[];

  return (
    <aside className="journal fiche-dispo" aria-label={t('fiche.titre')}>
      <div className="entete">
        <span>{t('fiche.titre')}</span>
        <span className="ok">● {t('fiche.etat')}</span>
      </div>
      <dl>
        {lignes.map(([libelle, valeur], i) => (
          <div className="ligne" key={libelle} style={{ ['--i' as string]: i }}>
            <dt className="h">{libelle}</dt>
            <dd>{valeur}</dd>
          </div>
        ))}
        <div className="ligne fiche-tel" style={{ ['--i' as string]: lignes.length }}>
          <dt className="h">{joindre('tel')}</dt>
          <dd>
            <a href={LIENS.tel}>{TELEPHONE}</a>
          </dd>
        </div>
      </dl>
    </aside>
  );
}

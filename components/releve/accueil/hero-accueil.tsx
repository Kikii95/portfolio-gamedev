import { useTranslations } from 'next-intl';
import { LIENS } from '@/lib/releve/chemin';
import { FicheDispo } from '../fiche-dispo';
import { Portrait } from '../portrait';

export function HeroAccueil() {
  const t = useTranslations('releve.accueil');
  const joindre = useTranslations('releve.joindre');

  return (
    <section className="hero hero-accueil">
      <div className="hero-texte">
        <div className="hero-entete">
          <Portrait />
          <p className="statut mono">
            <span className="voyant" aria-hidden="true" /> {t('statut')}
          </p>
        </div>
        <h1>{t('titre')}</h1>
        <p className="poste">
          <strong>{t('poste')}</strong>
          <span>{t('lieu')}</span>
          <span>{t('contrat')}</span>
        </p>
        <p className="chapo">{t('chapo')}</p>
        <div className="hero-actions">
          <a className="bouton plein" href={LIENS.tel}>
            {joindre('appeler')}
          </a>
          <a className="bouton trait" href={LIENS.mail}>
            {joindre('ecrire')}
          </a>
        </div>
      </div>
      <FicheDispo espace="releve.accueil" />
    </section>
  );
}

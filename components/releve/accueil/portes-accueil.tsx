import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { chemin } from '@/lib/releve/chemin';
import { PORTES, type Porte } from '@/lib/releve/portes';
import { LiensCv } from '../liens-cv';

function CartePorte({ porte, rang }: { porte: Porte; rang: number }) {
  const t = useTranslations('releve.accueil.portes');
  const locale = useLocale();
  const href = chemin(locale, porte.route);

  return (
    <article className="porte" data-porte={porte.id} style={{ ['--i' as string]: rang }}>
      <span className="porte-numero mono" aria-hidden="true">
        {String(rang + 1).padStart(2, '0')}
      </span>
      <h3>
        <Link href={href}>{t(`items.${porte.id}.titre`)}</Link>
      </h3>
      <p>{t(`items.${porte.id}.pour`)}</p>
      <p className="porte-liens">
        <Link href={href} className="porte-voir">
          {t('voir')} <span aria-hidden="true">→</span>
        </Link>
        <LiensCv cvs={porte.cvs} className="porte-cv" />
      </p>
    </article>
  );
}

export function PortesAccueil() {
  const t = useTranslations('releve.accueil.portes');
  const metiers = PORTES.filter((p) => p.famille === 'metier');
  const preuves = PORTES.filter((p) => p.famille === 'preuve');

  return (
    <section className="portes cadre" id="portes" aria-labelledby="titre-portes">
      <header className="section-tete">
        <h2 id="titre-portes">{t('titre')}</h2>
        <p className="chapo">{t('chapo')}</p>
      </header>
      <div className="portes-grille">
        {metiers.map((p, i) => (
          <CartePorte key={p.id} porte={p} rang={i} />
        ))}
      </div>
      <h3 className="portes-preuves-titre mono">{t('preuves')}</h3>
      <div className="portes-grille preuves">
        {preuves.map((p, i) => (
          <CartePorte key={p.id} porte={p} rang={metiers.length + i} />
        ))}
      </div>
    </section>
  );
}

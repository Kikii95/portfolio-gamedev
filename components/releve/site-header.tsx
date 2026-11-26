import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { chemin } from '@/lib/releve/chemin';
import { BasculeTheme } from './bascule-theme';
import { IndicateurNav } from './indicateur-nav';
import { LienCv } from './lien-cv';

// Une rubrique par porte ; la pastille de couleur la reconnaît de n'importe quelle page.
const RUBRIQUES = [
  { route: '/accueil-service', cle: 'service', classe: 'nav-porte nav-service' },
  { route: '/administration', cle: 'admin', classe: 'nav-porte nav-admin' },
  { route: '/automatisation', cle: 'auto', classe: 'nav-porte nav-auto' },
  { route: '/projets', cle: 'projets', classe: 'nav-porte nav-perso' },
  { route: '/ecole', cle: 'atelier', classe: 'nav-porte nav-ecole' },
] as const;

export function SiteHeader() {
  const t = useTranslations('releve.nav');
  const locale = useLocale();
  const accueil = chemin(locale);
  const autreLangue = locale === 'fr' ? 'en' : 'fr';
  const liens = (
    <>
      {RUBRIQUES.map((r) => (
        <Link key={r.route} href={chemin(locale, r.route)} className={r.classe} data-page={r.route}>
          {t(r.cle)}
        </Link>
      ))}
      <a href="#contact" data-ancre="contact">
        {t('contact')}
      </a>
      <Link href={chemin(autreLangue)} hrefLang={autreLangue} className="langue">
        {autreLangue.toUpperCase()}
      </Link>
      <BasculeTheme />
      <LienCv accueil={accueil} label={t('cv')} className="bouton trait" />
    </>
  );

  return (
    <header className="entete">
      <div className="cadre entete-ligne">
        <Link href={accueil} className="signature">
          <Image src="/favicon.svg" alt="" width={28} height={28} className="marque" />
          Killian Abboud
        </Link>
        <nav className="nav-large" aria-label={t('menu')}>
          {liens}
          <IndicateurNav />
        </nav>
        <details className="menu">
          <summary>{t('menu')}</summary>
          <nav aria-label={t('menu')}>{liens}</nav>
        </details>
      </div>
    </header>
  );
}

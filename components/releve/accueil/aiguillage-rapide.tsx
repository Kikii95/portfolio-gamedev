import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { chemin } from '@/lib/releve/chemin';
import { PORTES } from '@/lib/releve/portes';

// Bande d'aiguillage du premier écran : chaque porte d'un geste, à sa couleur.
export function AiguillageRapide() {
  const t = useTranslations('releve.accueil.portes');
  const nav = useTranslations('releve.nav');
  const locale = useLocale();

  return (
    <nav className="aiguillage-rapide" aria-label={t('titre')}>
      <span className="mono aiguillage-rapide-titre">{t('titre')}</span>
      <ul>
        {PORTES.map((p, i) => (
          <li key={p.id} data-porte={p.id} style={{ ['--i' as string]: i }}>
            <Link href={chemin(locale, p.route)}>
              <span>{nav(p.nav)}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

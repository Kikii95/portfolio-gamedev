import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { chemin, LIENS, MAIL, TELEPHONE } from '@/lib/releve/chemin';
import { LienCv } from './lien-cv';

export function SiteFooter() {
  const t = useTranslations('releve');
  const locale = useLocale();

  return (
    <footer className="pied" id="contact">
      <div className="cadre pied-grille">
        <div className="pied-texte">
          <h2>{t('contact.titre')}</h2>
          <p className="chapo">{t('contact.chapo')}</p>
          <div className="pied-actions">
            <a className="bouton plein" href={LIENS.tel}>
              {t('contact.tel')}
            </a>
            <a className="bouton trait" href={LIENS.mail}>
              {t('contact.mail')}
            </a>
            <LienCv accueil={chemin(locale)} label={t('contact.cv')} className="bouton trait" />
          </div>
          <p className="pied-liens mono">
            <a href={LIENS.tel}>{TELEPHONE}</a>
            <a href={LIENS.mail}>{MAIL}</a>
            <a href={LIENS.linkedin} target="_blank" rel="noopener noreferrer">{t('contact.linkedin')}</a>
            <a href={LIENS.github} target="_blank" rel="noopener noreferrer">{t('contact.github')}</a>
          </p>
        </div>
        <Link href={chemin(locale, '/ecole')} className="aiguillage">
          <span>{t('aiguillage.texte')}</span>
          <strong>{t('aiguillage.lien')} →</strong>
        </Link>
      </div>
    </footer>
  );
}

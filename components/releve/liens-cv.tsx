import { useTranslations } from 'next-intl';
import { CV, type CvId } from '@/lib/releve/portes';

interface LiensCvProps {
  cvs: readonly CvId[];
  className?: string;
}

// Téléchargement des CV d'une porte : un lien par variante, format annoncé.
export function LiensCv({ cvs, className = 'bouton trait' }: LiensCvProps) {
  const t = useTranslations('releve.cv');
  return (
    <>
      {cvs.map((id) => (
        <a key={id} className={className} href={CV[id]} download>
          <span>
            {t(id)} <span className="mono format">{t('format')}</span>
          </span>
        </a>
      ))}
    </>
  );
}

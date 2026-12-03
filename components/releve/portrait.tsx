import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function Portrait() {
  const t = useTranslations('releve.portrait');

  return (
    <Image
      className="portrait"
      src="/images/portrait-400.webp"
      alt={t('alt')}
      width={400}
      height={400}
      sizes="(min-width: 60em) 6rem, 4.5rem"
      priority
    />
  );
}

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import photo from '@/public/images/portrait.webp';

export function Portrait() {
  const t = useTranslations('releve.portrait');

  return (
    <Image
      className="portrait"
      src={photo}
      alt={t('alt')}
      sizes="(min-width: 60em) 6rem, 4.5rem"
      priority
    />
  );
}

const LANGUE_SANS_PREFIXE = 'fr';

export function chemin(locale: string, route = ''): string {
  const prefixe = locale === LANGUE_SANS_PREFIXE ? '' : `/${locale}`;
  return `${prefixe}${route}` || '/';
}

export const TELEPHONE = '06 51 91 43 43';
export const MAIL = 'killian.abboud@gmail.com';

export const LIENS = {
  mail: `mailto:${MAIL}`,
  tel: 'tel:+33651914343',
  linkedin: 'https://www.linkedin.com/in/killian-abboud-a799962a0/',
  github: 'https://github.com/Kikii95',
};

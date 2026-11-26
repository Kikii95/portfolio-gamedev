import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageMetier } from '@/components/releve/metier/page-metier';

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'releve.service' });
  return { title: t('metaTitre'), description: t('metaDescription') };
}

export default async function PageAccueilService({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PageMetier espace="releve.service" section="service" cvs={['hotellerie', 'restauration']} />;
}

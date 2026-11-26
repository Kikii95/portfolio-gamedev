import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AiguillageRapide } from '@/components/releve/accueil/aiguillage-rapide';
import { HeroAccueil } from '@/components/releve/accueil/hero-accueil';
import { PortesAccueil } from '@/components/releve/accueil/portes-accueil';
import { Parcours } from '@/components/releve/parcours';

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'releve.meta' });
  return { title: t('accueilTitre'), description: t('accueilDescription') };
}

export default async function Accueil({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="page-accueil">
      <div className="premier-ecran cadre">
        <HeroAccueil />
        <AiguillageRapide />
      </div>
      <PortesAccueil />
      <Parcours espace="releve.accueil.parcours" />
    </div>
  );
}

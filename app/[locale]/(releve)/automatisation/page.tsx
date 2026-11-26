import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getRealisations } from '@/lib/releve/realisations';
import { AUTRES_REALISATIONS } from '@/lib/releve/autres';
import { Hero } from '@/components/releve/hero';
import { Chiffres } from '@/components/releve/chiffres';
import { EntreeRealisation } from '@/components/releve/entree-realisation';
import { Methode } from '@/components/releve/methode';
import { AutresRealisations } from '@/components/releve/autres-realisations';
import { Parcours } from '@/components/releve/parcours';

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'releve.meta' });
  return { title: t('automatisationTitre'), description: t('automatisationDescription') };
}

export default async function PageAutomatisation({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('releve.realisations');
  const realisations = getRealisations(locale);

  return (
    <div className="page-automatisation">
      <div className="premier-ecran cadre">
        <Hero />
        <Chiffres />
      </div>
      <section className="realisations cadre" id="realisations" aria-labelledby="titre-realisations">
        <header className="section-tete">
          <h2 id="titre-realisations">{t('titre')}</h2>
          <p className="chapo">{t('chapo')}</p>
        </header>
        {realisations.map((r, i) => (
          <EntreeRealisation key={r.slug} realisation={r} rang={i} />
        ))}
      </section>
      <Methode />
      <AutresRealisations autres={AUTRES_REALISATIONS} />
      <Parcours />
    </div>
  );
}

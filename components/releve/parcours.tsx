import { useTranslations } from 'next-intl';

type LigneParcours = [periode: string, poste: string, detail: string];

const OUTILS_AUTOMATISATION = ['n8n', 'API REST', 'Webhooks', 'Claude', 'Mistral', 'ChatGPT', 'Google Workspace', 'Pack Office', 'Stripe', 'PostgreSQL', 'Python', 'TypeScript', 'Next.js', 'Claude Code', 'MCP', 'Git', 'Docker'];

interface ParcoursProps {
  espace?: string;
  outils?: readonly string[];
}

// Parcours daté ; la ligne de pied liste les outils (automatisation) ou un complément (langues, permis).
export function Parcours({ espace = 'releve.parcours', outils = OUTILS_AUTOMATISATION }: ParcoursProps) {
  const t = useTranslations(espace);
  const lignes = t.raw('lignes') as LigneParcours[];
  const complement = t.has('complement');

  return (
    <section className="parcours cadre" id="parcours" aria-labelledby="titre-parcours">
      <h2 id="titre-parcours">{t('titre')}</h2>
      <ol className="parcours-liste">
        {lignes.map(([periode, poste, detail]) => (
          <li key={poste}>
            <span className="mono periode">{periode}</span>
            <div>
              <h3>{poste}</h3>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="outils">
        <span className="mono">{complement ? t('complementTitre') : t('outils')}</span>{' '}
        {complement ? t('complement') : outils.join(' · ')}
      </p>
    </section>
  );
}

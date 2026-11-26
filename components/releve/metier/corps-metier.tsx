import { useTranslations } from 'next-intl';

interface Chiffre {
  chiffre: string;
  texte: string;
}
type Experience = [periode: string, poste: string, lieu: string, puces: string[]];
type Atout = [titre: string, texte: string];

export function ChiffresMetier({ espace }: { espace: string }) {
  const t = useTranslations(espace);
  const chiffres = t.raw('chiffres') as Chiffre[];
  return (
    <section className="chiffres" aria-label={t('surtitre')}>
      {chiffres.map((c) => (
        <div className="chiffre-ligne" key={c.texte}>
          <span className="valeur mono">{c.chiffre}</span>
          <span className="texte">{c.texte}</span>
        </div>
      ))}
    </section>
  );
}

// Expériences datées, chaque poste avec ce qu'il y avait à faire, en verbes.
export function ExperiencesMetier({ espace }: { espace: string }) {
  const t = useTranslations(espace);
  const experiences = t.raw('experiences') as Experience[];
  return (
    <section className="projets-famille experiences" aria-labelledby={`${espace}-experiences`}>
      <h2 id={`${espace}-experiences`}>{t('experiencesTitre')}</h2>
      <ol className="parcours-liste">
        {experiences.map(([periode, poste, lieu, puces]) => (
          <li key={`${poste}-${periode}`}>
            <span className="mono periode">{periode}</span>
            <div>
              <h3>
                {poste} <span className="experience-lieu">· {lieu}</span>
              </h3>
              <ul className="experience-puces">
                {puces.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function AtoutsMetier({ espace }: { espace: string }) {
  const t = useTranslations(espace);
  const atouts = t.raw('atouts') as Atout[];
  return (
    <section className="projets-famille atouts" aria-labelledby={`${espace}-atouts`}>
      <h2 id={`${espace}-atouts`}>{t('atoutsTitre')}</h2>
      <ul className="atouts-grille">
        {atouts.map(([titre, texte], i) => (
          <li key={titre} className="atout" style={{ ['--i' as string]: i }}>
            <h3>{titre}</h3>
            <p>{texte}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

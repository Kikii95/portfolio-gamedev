// Les portes du site : une page spécialisée par métier visé, chacune avec son accent et ses CV.

export const CV = {
  automatisation: '/cv/killian-abboud-automatisation.pdf',
  hotellerie: '/cv/killian-abboud-hotellerie.pdf',
  restauration: '/cv/killian-abboud-restauration.pdf',
  administration: '/cv/killian-abboud-administration.pdf',
} as const;

export type CvId = keyof typeof CV;
export type PorteId = 'service' | 'admin' | 'automatisation' | 'projets' | 'ecole';

export interface Porte {
  id: PorteId;
  nav: 'service' | 'admin' | 'auto' | 'projets' | 'atelier';
  route: string;
  famille: 'metier' | 'preuve';
  cvs: readonly CvId[];
}

export const PORTES: readonly Porte[] = [
  { id: 'service', nav: 'service', route: '/accueil-service', famille: 'metier', cvs: ['hotellerie', 'restauration'] },
  { id: 'admin', nav: 'admin', route: '/administration', famille: 'metier', cvs: ['administration'] },
  { id: 'automatisation', nav: 'auto', route: '/automatisation', famille: 'metier', cvs: ['automatisation'] },
  { id: 'projets', nav: 'projets', route: '/projets', famille: 'preuve', cvs: [] },
  { id: 'ecole', nav: 'atelier', route: '/ecole', famille: 'preuve', cvs: [] },
];

// CV proposé par l'en-tête et le pied selon la page lue ; null = page sans CV propre (accueil).
const CV_PAR_ROUTE: ReadonlyArray<[prefixe: string, cv: string]> = [
  ['/accueil-service', CV.hotellerie],
  ['/administration', CV.administration],
  ['/automatisation', CV.automatisation],
  ['/realisations', CV.automatisation],
  ['/projets', CV.automatisation],
  ['/ecole', CV.automatisation],
];

export function cvDeLaPage(chemin: string): string | null {
  const route = chemin.replace(/^\/en(?=\/|$)/, '') || '/';
  return CV_PAR_ROUTE.find(([prefixe]) => route.startsWith(prefixe))?.[1] ?? null;
}

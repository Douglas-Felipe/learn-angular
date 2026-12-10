import { AppRoute, RENDERING_SLUGS } from '@routing';
import { RENDERING_IVY_CYCLE_SEO, RENDERING_SUMMARY_SEO } from './data/rendering-seo.data';

export const RENDERING_ROUTES: AppRoute[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: RENDERING_SLUGS.summary,
  },
  {
    path: RENDERING_SLUGS.summary,
    loadComponent: () =>
      import('./pages/rendering-summary/rendering-summary').then((m) => m.RenderingSummary),
    title: 'Renderização & DOM • Resumo',
    data: {
      docsUrl: 'https://blog.angular.dev/ivys-internal-data-structures-f410509c7480',
      seo: RENDERING_SUMMARY_SEO,
    },
  },
  {
    path: RENDERING_SLUGS.ivyCycle,
    loadComponent: () =>
      import('./components/ivy-cycle-workbench/ivy-cycle-workbench').then(
        (m) => m.IvyCycleWorkbench
      ),
    title: 'Renderização & DOM • Ciclo do Angular Ivy',
    data: {
      docsUrl: 'https://angular.dev/guide/components/lifecycle#aftereveryrender-and-afternextrender',
      seo: RENDERING_IVY_CYCLE_SEO,
    },
  },
];

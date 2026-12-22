import { AppRoute, REACTIVITY_SLUGS } from '@routing';
import {
  REACTIVITY_EFFECT_SEO,
  REACTIVITY_RESOURCE_SEO,
  REACTIVITY_SIGNALS_SEO,
  REACTIVITY_SUMMARY_SEO,
} from './data/reactivity-seo.data';

export const REACTIVITY_ROUTES: AppRoute[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: REACTIVITY_SLUGS.summary,
  },
  {
    path: REACTIVITY_SLUGS.summary,
    loadComponent: () => import('./pages/reactivity-summary/reactivity-summary').then((m) => m.ReactivitySummary),
    title: 'Reatividade • Resumo',
    data: {
      docsUrl: 'https://angular.dev/guide/signals',
      seo: REACTIVITY_SUMMARY_SEO,
    },
  },
  {
    path: REACTIVITY_SLUGS.signals,
    loadComponent: () => import('./pages/signals-guide/signals-guide').then((m) => m.SignalsGuide),
    title: 'Reatividade • Signal e linkedSignal',
    data: {
      docsUrl: 'https://angular.dev/guide/signals/linked-signal',
      seo: REACTIVITY_SIGNALS_SEO,
    },
  },
  {
    path: REACTIVITY_SLUGS.effect,
    loadComponent: () => import('./pages/effect-guide/effect-guide').then((m) => m.EffectGuide),
    title: 'Reatividade • Effect',
    data: {
      docsUrl: 'https://angular.dev/guide/signals/effect',
      seo: REACTIVITY_EFFECT_SEO,
    },
  },
  {
    path: REACTIVITY_SLUGS.resource,
    loadComponent: () => import('./pages/resource-guide/resource-guide').then((m) => m.ResourceGuide),
    title: 'Reatividade • Resource',
    data: {
      docsUrl: 'https://angular.dev/guide/signals/resource',
      seo: REACTIVITY_RESOURCE_SEO,
    },
  },
];

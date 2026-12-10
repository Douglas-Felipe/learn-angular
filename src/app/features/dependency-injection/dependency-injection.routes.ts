import { AppRoute, DEPENDENCY_INJECTION_SLUGS } from '@routing';
import { DI_SUMMARY_SEO, DI_TREE_SEO } from './data/di-seo.data';

export const DEPENDENCY_INJECTION_ROUTES: AppRoute[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: DEPENDENCY_INJECTION_SLUGS.summary,
  },
  {
    path: DEPENDENCY_INJECTION_SLUGS.summary,
    loadComponent: () => import('./pages/di-summary/di-summary').then((m) => m.DiSummary),
    title: 'Injeção de Dependências • Resumo',
    data: {
      docsUrl: 'https://angular.dev/guide/di',
      seo: DI_SUMMARY_SEO,
    },
  },
  {
    path: DEPENDENCY_INJECTION_SLUGS.diTree,
    loadComponent: () =>
      import('./components/di-tree-workbench/di-tree-workbench').then(
        (m) => m.DiTreeWorkbench
      ),
    title: 'Injeção de Dependências • Árvore de DI & Modificadores',
    data: {
      docsUrl: 'https://angular.dev/guide/di/hierarchical-dependency-injection',
      seo: DI_TREE_SEO,
    },
  },
];

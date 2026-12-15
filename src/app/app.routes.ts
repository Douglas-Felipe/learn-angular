import { AppRoute, REACTIVITY_SLUG } from '@routing';
import { HOME_SEO } from './features/home/data/home-seo.data';
import { LIFE_CYCLE_SEO } from './features/life-cycle/data/life-cycle-seo.data';
import { REACTIVITY_SEO } from './features/reactivity/data/reactivity-seo.data';

export const routes: AppRoute[] = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'Home',
    data: {
      docsUrl: 'https://angular.dev/overview',
      seo: HOME_SEO,
    },
  },
  {
    path: 'life-cycle',
    loadComponent: () => import('./features/life-cycle/life-cycle').then((m) => m.LifeCycle),
    title: 'Life Cycle',
    data: {
      docsUrl: 'https://angular.dev/guide/components/lifecycle',
      seo: LIFE_CYCLE_SEO,
    },
  },
  {
    path: 'change-detection',
    loadChildren: () =>
      import('./features/change-detection/change-detection.routes').then(
        (m) => m.CHANGE_DETECTION_ROUTES
      ),
  },
  {
    path: 'rendering',
    loadChildren: () =>
      import('./features/rendering/rendering.routes').then((m) => m.RENDERING_ROUTES),
  },
  {
    path: 'dependency-injection',
    loadChildren: () =>
      import('./features/dependency-injection/dependency-injection.routes').then(
        (m) => m.DEPENDENCY_INJECTION_ROUTES
      ),
  },
  {
    path: REACTIVITY_SLUG,
    loadComponent: () =>
      import('./features/reactivity/components/reactivity-workbench/reactivity-workbench').then(
        (m) => m.ReactivityWorkbench
      ),
    title: 'Grafo de Reatividade',
    data: {
      docsUrl: 'https://angular.dev/guide/signals',
      seo: REACTIVITY_SEO,
    },
  },
];

import { AppRoute, CHANGE_DETECTION_SLUGS } from '@routing';
import { CD_SUMMARY_SEO, CD_ZONE_JS_SEO, CD_ZONELESS_SEO } from './data/change-detection-seo.data';
import { SeoMetadata } from '../../core/seo/interfaces/seo.interface';
import { ChangeDetectionMode } from './interfaces/change-detection.interface';

export interface ChangeDetectionRouteData {
  title?: string;
  docsUrl?: string;
  seo?: SeoMetadata;
  mode: ChangeDetectionMode;
}

const zoneJsRoute: AppRoute<ChangeDetectionRouteData> = {
  path: CHANGE_DETECTION_SLUGS.zoneJs,
  loadComponent: () =>
    import('./components/cd-workbench/cd-workbench').then((m) => m.CdWorkbench),
  title: 'Detecção de Mudanças • Zone.js',
  data: {
    mode: 'zone-js',
    seo: CD_ZONE_JS_SEO,
    docsUrl: 'https://angular.dev/best-practices/skipping-subtrees',
  },
};

const zonelessRoute: AppRoute<ChangeDetectionRouteData> = {
  path: CHANGE_DETECTION_SLUGS.zoneless,
  loadComponent: () =>
    import('./components/cd-workbench/cd-workbench').then((m) => m.CdWorkbench),
  title: 'Detecção de Mudanças • Zoneless + Signals',
  data: {
    mode: 'zoneless',
    seo: CD_ZONELESS_SEO,
    docsUrl: 'https://angular.dev/guide/zoneless',
  },
};

export const CHANGE_DETECTION_ROUTES: AppRoute[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: CHANGE_DETECTION_SLUGS.summary,
  },
  {
    path: CHANGE_DETECTION_SLUGS.summary,
    loadComponent: () => import('./pages/cd-summary/cd-summary').then((m) => m.CdSummary),
    title: 'Detecção de Mudanças • Resumo',
    data: {
      docsUrl: 'https://angular.dev/best-practices/skipping-subtrees',
      seo: CD_SUMMARY_SEO,
    },
  },
  zoneJsRoute,
  zonelessRoute,
];

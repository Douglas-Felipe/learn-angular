import { inject, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterStateSnapshot } from '@angular/router';
import { filter, map } from 'rxjs';
import { SeoMetadata } from '../../seo/interfaces/seo.interface';
import { AppRouteData } from '../interfaces/router-data.interface';

export const DEFAULT_PAGE_TITLE = 'Home';
export const DEFAULT_DOCS_URL = 'https://angular.dev/overview';

export interface ActiveRouteMeta {
  title: string;
  docsUrl: string;
  seo?: SeoMetadata;
}

function getDeepestChild(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  let current = route;
  while (current.firstChild) {
    current = current.firstChild;
  }
  return current;
}

export function resolveActiveRouteData(state: RouterStateSnapshot): ActiveRouteMeta {
  const snapshot = getDeepestChild(state.root);
  const data = snapshot.data as AppRouteData | undefined;

  const title =
    snapshot.title ??
    (typeof snapshot.routeConfig?.title === 'string' ? snapshot.routeConfig.title : undefined) ??
    data?.title ??
    DEFAULT_PAGE_TITLE;

  const docsUrl = data?.docsUrl ?? DEFAULT_DOCS_URL;

  return { title, docsUrl, seo: data?.seo };
}

export function injectActiveRouteData(): Signal<ActiveRouteMeta> {
  const router = inject(Router);

  return toSignal(
    router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => resolveActiveRouteData(router.routerState.snapshot))
    ),
    { initialValue: resolveActiveRouteData(router.routerState.snapshot) }
  );
}

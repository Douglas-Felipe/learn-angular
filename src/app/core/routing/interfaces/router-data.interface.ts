import { Route } from '@angular/router';
import { SeoMetadata } from '../../seo/interfaces/seo.interface';

export interface AppRouteData {
  title?: string;
  docsUrl?: string;
  seo?: SeoMetadata;
}

export interface AppRoute<TData extends AppRouteData = AppRouteData> extends Route {
  data?: TData;
  children?: AppRoute<AppRouteData>[];
}

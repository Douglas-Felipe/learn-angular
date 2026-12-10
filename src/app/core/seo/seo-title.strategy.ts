import { inject, Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { resolveActiveRouteData } from '@routing';
import { DEFAULT_SEO_TITLE } from './data/seo-site.config';

/** Usa o título SEO (rico em palavras-chave) no `<title>`; o `title` curto da rota fica só no cabeçalho da UI. */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.title.setTitle(resolveActiveRouteData(snapshot).seo?.title ?? DEFAULT_SEO_TITLE);
  }
}

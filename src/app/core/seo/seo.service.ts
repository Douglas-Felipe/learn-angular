import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { resolveActiveRouteData } from '@routing';
import {
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  SITE_LANGUAGE,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
} from './data/seo-site.config';
import { SeoMetadata } from './interfaces/seo.interface';
import { buildCanonicalUrl, buildStructuredData } from './utils/seo.util';

const JSON_LD_ID = 'seo-json-ld';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  /** Atualiza título, meta tags, canonical e JSON-LD a cada navegação (inclusive durante o prerender). */
  init(): void {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) =>
        this.apply(
          event.urlAfterRedirects,
          resolveActiveRouteData(this.router.routerState.snapshot).seo,
        ),
      );
  }

  private apply(url: string, seo: SeoMetadata | undefined): void {
    const title = seo?.title ?? DEFAULT_SEO_TITLE;
    const description = seo?.description ?? DEFAULT_SEO_DESCRIPTION;
    const canonicalUrl = buildCanonicalUrl(SITE_URL, url);
    const ogType = seo ? 'article' : 'website';

    this.setMeta('name', 'description', description);
    this.setMeta('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large');
    this.setMeta('property', 'og:type', ogType);
    this.setMeta('property', 'og:site_name', SITE_NAME);
    this.setMeta('property', 'og:locale', SITE_LOCALE);
    this.setMeta('property', 'og:title', title);
    this.setMeta('property', 'og:description', description);
    this.setMeta('property', 'og:url', canonicalUrl);
    this.setMeta('name', 'twitter:card', 'summary');
    this.setMeta('name', 'twitter:title', title);
    this.setMeta('name', 'twitter:description', description);

    this.setCanonical(canonicalUrl);
    this.setJsonLd(buildStructuredData(SITE_URL, SITE_NAME, SITE_LANGUAGE, canonicalUrl, seo));
  }

  private setMeta(attr: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attr]: key, content }, `${attr}='${key}'`);
  }

  private setCanonical(href: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(data: Record<string, unknown>): void {
    let script = this.document.getElementById(JSON_LD_ID);
    if (!script) {
      script = this.document.createElement('script');
      script.id = JSON_LD_ID;
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}

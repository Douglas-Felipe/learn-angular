import { DOCUMENT } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, TitleStrategy } from '@angular/router';
import { AppRoute } from '@routing';
import { DEFAULT_SEO_DESCRIPTION, DEFAULT_SEO_TITLE, SITE_URL } from './data/seo-site.config';
import { SeoService } from './seo.service';
import { SeoTitleStrategy } from './seo-title.strategy';

@Component({ template: '' })
class DummyPage {}

const routes: AppRoute[] = [
  {
    path: '',
    component: DummyPage,
    data: { seo: { title: 'Home SEO', description: 'Desc home' } },
  },
  {
    path: 'life-cycle',
    component: DummyPage,
    data: { seo: { title: 'Ciclo de Vida', description: 'Desc ciclo' } },
  },
  { path: 'sem-seo', component: DummyPage },
];

describe('SeoService', () => {
  let router: Router;
  let doc: Document;

  const meta = (selector: string) =>
    doc.head.querySelector<HTMLMetaElement>(selector)?.getAttribute('content');

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: TitleStrategy, useExisting: SeoTitleStrategy }],
    });
    router = TestBed.inject(Router);
    doc = TestBed.inject(DOCUMENT);
    doc.head.querySelectorAll('link[rel="canonical"], #seo-json-ld').forEach((n) => n.remove());
    TestBed.inject(SeoService).init();
  });

  it('should set title, description, Open Graph, canonical and JSON-LD for a content page', async () => {
    await router.navigateByUrl('/life-cycle');

    expect(doc.title).toBe('Ciclo de Vida');
    expect(meta('meta[name="description"]')).toBe('Desc ciclo');
    expect(meta('meta[name="robots"]')).toContain('index, follow');
    expect(meta('meta[property="og:type"]')).toBe('article');
    expect(meta('meta[property="og:title"]')).toBe('Ciclo de Vida');
    expect(meta('meta[property="og:url"]')).toBe(`${SITE_URL}/life-cycle`);
    expect(meta('meta[property="og:locale"]')).toBe('pt_BR');
    expect(meta('meta[name="twitter:card"]')).toBe('summary');
    expect(doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${SITE_URL}/life-cycle`,
    );

    const json = JSON.parse(doc.getElementById('seo-json-ld')?.textContent ?? '{}');
    expect(json['@graph'].map((n: { '@type': string }) => n['@type'])).toEqual([
      'WebSite',
      'TechArticle',
    ]);
  });

  it('should use the bare site URL as canonical on the home page', async () => {
    await router.navigateByUrl('/');

    expect(doc.title).toBe('Home SEO');
    expect(doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(SITE_URL);
  });

  it('should fall back to site defaults when the route has no SEO data', async () => {
    await router.navigateByUrl('/sem-seo');

    expect(doc.title).toBe(DEFAULT_SEO_TITLE);
    expect(meta('meta[name="description"]')).toBe(DEFAULT_SEO_DESCRIPTION);
    expect(meta('meta[property="og:type"]')).toBe('website');
  });

  it('should reuse the same canonical and JSON-LD elements across navigations', async () => {
    await router.navigateByUrl('/life-cycle');
    await router.navigateByUrl('/sem-seo');

    expect(doc.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(doc.head.querySelectorAll('#seo-json-ld')).toHaveLength(1);
    expect(doc.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
  });
});

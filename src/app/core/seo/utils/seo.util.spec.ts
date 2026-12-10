import { SeoMetadata } from '../interfaces/seo.interface';
import { buildCanonicalUrl, buildStructuredData } from './seo.util';

const SITE = 'https://example.dev';
const seo: SeoMetadata = { title: 'Título', description: 'Descrição' };

describe('buildCanonicalUrl', () => {
  it('should return the bare site URL for the root path', () => {
    expect(buildCanonicalUrl(SITE, '/')).toBe(SITE);
  });

  it('should strip query string, fragment and trailing slashes', () => {
    expect(buildCanonicalUrl(SITE, '/life-cycle/?a=1#x')).toBe(`${SITE}/life-cycle`);
    expect(buildCanonicalUrl(SITE, '/a/b//')).toBe(`${SITE}/a/b`);
  });
});

describe('buildStructuredData', () => {
  it('should emit only the WebSite node for the home page', () => {
    const data = buildStructuredData(SITE, 'Site', 'pt-BR', SITE, seo);
    expect(data['@context']).toBe('https://schema.org');
    expect(data['@graph']).toEqual([
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: SITE,
        name: 'Site',
        inLanguage: 'pt-BR',
      },
    ]);
  });

  it('should emit only the WebSite node when the page has no SEO metadata', () => {
    const data = buildStructuredData(SITE, 'Site', 'pt-BR', `${SITE}/x`, undefined);
    expect(data['@graph']).toHaveLength(1);
  });

  it('should add a TechArticle node for content pages', () => {
    const url = `${SITE}/life-cycle`;
    const graph = buildStructuredData(SITE, 'Site', 'pt-BR', url, seo)['@graph'] as Record<
      string,
      unknown
    >[];

    expect(graph).toHaveLength(2);
    expect(graph[1]).toEqual({
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: 'Título',
      description: 'Descrição',
      url,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${SITE}/#website` },
      about: 'Angular',
      learningResourceType: 'Laboratório interativo',
    });
  });
});

import { SeoMetadata } from '../interfaces/seo.interface';

export function buildCanonicalUrl(siteUrl: string, url: string): string {
  const path = url.split(/[?#]/)[0].replace(/\/+$/, '');
  return `${siteUrl}${path}`;
}

export function buildStructuredData(
  siteUrl: string,
  siteName: string,
  language: string,
  canonicalUrl: string,
  seo: SeoMetadata | undefined,
): Record<string, unknown> {
  const website = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: siteName,
    inLanguage: language,
  };

  if (!seo || canonicalUrl === siteUrl) {
    return { '@context': 'https://schema.org', '@graph': [website] };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      website,
      {
        '@type': 'TechArticle',
        '@id': `${canonicalUrl}#article`,
        headline: seo.title,
        description: seo.description,
        url: canonicalUrl,
        inLanguage: language,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: 'Angular',
        learningResourceType: 'Laboratório interativo',
      },
    ],
  };
}

// Structured data (schema.org JSON-LD) for the head of every page: who publishes the site, what the
// page is, where it sits in the site and, for a news post, when it was published. Search engines and
// AI assistants read it instead of guessing from the layout.
//
// It is a data block (<script type="application/ld+json">), not a script: browsers do not run it, so the
// CSP's script-src does not apply, and the tests allow inline <script> elements of this type only.
import { BASE_URL, PARAMS, languageOf } from './site.mjs';

const SITE = 'meshcore-info.eu';
const abs = (p) => new URL(p, BASE_URL).href;
const WEBSITE_ID = abs('/#website');
const ORG_ID = abs('/#organization');

// The address of a page: /<lang>/<path>/, or /<lang>/ for the home.
export const pageUrl = (lang, path = '') => abs(`/${lang}/${path ? path + '/' : ''}`);

// The site and its publisher, the same on every page.
function site(langs) {
  return [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: abs('/'),
      name: SITE,
      publisher: { '@id': ORG_ID },
      inLanguage: langs.map((l) => languageOf(l).locale),
      license: 'https://creativecommons.org/licenses/by/4.0/',
    },
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE,
      url: abs('/'),
      logo: abs('/favicon.svg'),
      sameAs: [PARAMS.repo],
    },
  ];
}

// The graph for one page.
//   lang, path: the page; name: its title without the site name; description; image: its social card;
//   langs: the languages the site shows; crumbs: [{ name, path }] from the home down to the page itself,
//   empty on the home; published: a Date, for a news post.
export function structuredData({ lang, path = '', name, description, image, langs, crumbs = [], published }) {
  const url = pageUrl(lang, path);
  const locale = languageOf(lang).locale;
  const page = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    inLanguage: locale,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
  };
  if (description) page.description = description;
  if (image) page.primaryImageOfPage = { '@type': 'ImageObject', url: image };
  const graph = [...site(langs), page];
  if (crumbs.length > 1) {
    page.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: pageUrl(lang, c.path) })),
    });
  }
  if (published) {
    const post = {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: name,
      url,
      inLanguage: locale,
      datePublished: published.toISOString().slice(0, 10),
      mainEntityOfPage: { '@id': page['@id'] },
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORG_ID },
      author: { '@id': ORG_ID },
    };
    if (description) post.description = description;
    if (image) post.image = image;
    graph.push(post);
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// The JSON for inside the <script> element: "<" escaped, so no text in a title or description can
// close the element.
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

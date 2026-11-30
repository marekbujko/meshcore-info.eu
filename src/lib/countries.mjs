// The countries that get a page at /<lang>/country/<cc>/: the EU and the UK (the countries MeshCore names for
// EU/UK (Narrow)), and every other country with an area of its own or a local group.
import { hasString, loadData } from './site.mjs';
import { COVERED } from './short-links.mjs';

export const countryPages = () => [...new Set([
  ...COVERED,
  ...loadData('areas').map((a) => a.country),
  ...loadData('communities').map((c) => c.country.toUpperCase()),
])].filter((cc) => hasString(`country_${cc.toLowerCase()}`)).sort();

export const countryPath = (cc) => `country/${cc.toLowerCase()}`;

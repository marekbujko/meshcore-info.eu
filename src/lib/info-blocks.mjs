// The info blocks per language (/blocks/<lang>.json): for each topic in data/info_blocks.yaml, a title, two or
// three sentences and the page that explains more. Other MeshCore sites read them and show the block where the
// topic comes up, so the explanation lives here once, in every language. A string not translated yet comes in
// English, and the block says so in its lang; the link goes to the page in the language, or in English.
import { BASE_URL, loadData, ownString, t } from './site.mjs';
import { localize } from './shell.mjs';

export function infoBlocks(lang) {
  const blocks = {};
  for (const b of loadData('info_blocks')) {
    const [path, anchor] = b.path.split('#');
    const title = ownString(lang, `block.${b.id}.title`);
    const text = ownString(lang, `block.${b.id}.text`);
    const own = Boolean(title && text);
    blocks[b.id] = {
      title: own ? title : t('en', `block.${b.id}.title`),
      text: own ? text : t('en', `block.${b.id}.text`),
      lang: own ? lang : 'en',
      url: new URL(`${localize(`/${path}/`, lang)}${anchor ? `#${anchor}` : ''}`, BASE_URL).href,
    };
  }
  return { v: 1, lang, blocks };
}

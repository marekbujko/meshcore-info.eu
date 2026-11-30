// The info blocks per language: /blocks/en.json, /blocks/nl.json (src/lib/info-blocks.mjs).
import { LANG_KEYS } from '../../lib/site.mjs';
import { infoBlocks } from '../../lib/info-blocks.mjs';

export function getStaticPaths() {
  return LANG_KEYS.map((lang) => ({ params: { lang } }));
}

export function GET({ params }) {
  return new Response(JSON.stringify(infoBlocks(params.lang)), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}

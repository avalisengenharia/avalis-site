// Fonte única de "o que fica fora do índice". Usada pelo sitemap (astro.config.mjs),
// pelo <meta robots> (layout) e pelo robots.txt.
import { servicos } from './servicos.mjs';
import { lancamentoLiberado } from './site.mjs';

// Páginas que sempre ficam noindex, mesmo com o site liberado.
const sempreNoindex = ['/404/'];

// Serviços marcados como indexavel:false (aguardando revisão da cliente).
const servicosEmRevisao = servicos
  .filter((s) => s.indexavel === false)
  .map((s) => `/servicos/${s.slug}/`);

export const paginasNoindex = [...sempreNoindex, ...servicosEmRevisao];

/** Esta rota deve sair com noindex? */
export function deveSerNoindex(pathname) {
  if (!lancamentoLiberado) return true;
  return paginasNoindex.includes(pathname);
}

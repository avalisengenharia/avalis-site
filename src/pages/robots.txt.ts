import type { APIRoute } from 'astro';
import { lancamentoLiberado } from '../data/site.mjs';

export const GET: APIRoute = ({ site }) => {
  const corpo = lancamentoLiberado
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).toString()}\n`
    : `# Site em prévia: bloqueado até a conclusão dos dados da cliente.\nUser-agent: *\nDisallow: /\n`;
  return new Response(corpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

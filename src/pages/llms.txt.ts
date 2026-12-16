import type { APIRoute } from 'astro';
import { SITE } from '../data/site.mjs';
import { servicos } from '../data/servicos.mjs';
import { paginasNoindex } from '../data/indexacao.mjs';

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const linhas = [
    `# ${SITE.nomeCompleto}`,
    '',
    `> ${SITE.slogan}. Empresa conduzida por engenheira civil.`,
    '',
    '## Serviços',
    ...servicos
      .filter((s) => !paginasNoindex.includes(`/servicos/${s.slug}/`))
      .map((s) => `- [${s.nome}](${u(`/servicos/${s.slug}/`)}): ${s.resumo}`),
    '',
    '## Institucional',
    `- [Para advogados](${u('/para-advogados/')})`,
    `- [Assistência técnica judicial](${u('/para-advogados/assistencia-tecnica-judicial/')})`,
    `- [Para condomínios](${u('/para-condominios/')})`,
    `- [Sobre](${u('/sobre/')})`,
    `- [Contato](${u('/contato/')})`,
    '',
  ];
  return new Response(linhas.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

// Construtores de JSON-LD. Campos pendentes NUNCA entram no schema.
import { SITE, ehPendente, cidadeOk, regiaoOk, whatsappOk } from '../data/site.mjs';

export const comLocal = (txt, emCidade) => txt.replaceAll('{local}', emCidade);

export function ids(site) {
  const base = site.replace(/\/$/, '');
  return { base, org: `${base}/#organization`, web: `${base}/#website`, pessoa: `${base}/#responsavel` };
}

export function nodeOrganizacao(site) {
  const { base, org, pessoa } = ids(site);
  const n = {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': org,
    name: SITE.nomeCompleto,
    alternateName: SITE.nome,
    url: `${base}/`,
    logo: { '@type': 'ImageObject', url: `${base}/icon-512.png`, width: 512, height: 512 },
    image: `${base}/og-default.png`,
    description:
      'Engenharia diagnóstica, laudos técnicos, inspeção predial, vistoria de imóvel novo, assessoria condominial e avaliação de imóveis.',
    knowsAbout: [
      'Engenharia diagnóstica',
      'Laudo técnico de engenharia',
      'Inspeção predial',
      'Vistoria de imóvel novo',
      'Avaliação de imóveis',
      'Assessoria condominial',
    ],
  };
  if (!ehPendente(SITE.email)) n.email = SITE.email;
  if (whatsappOk) n.telephone = `+${SITE.whatsapp}`;
  else if (!ehPendente(SITE.telefoneExibicao)) n.telephone = SITE.telefoneExibicao;

  const end = SITE.endereco;
  if (end.rua && cidadeOk && !ehPendente(SITE.uf)) {
    // Atendimento ao público no local: pode ter endereço.
    n.address = {
      '@type': 'PostalAddress',
      streetAddress: [end.rua, end.bairro].filter(Boolean).join(' - '),
      addressLocality: SITE.cidade,
      addressRegion: SITE.uf,
      postalCode: end.cep || undefined,
      addressCountry: 'BR',
    };
  }
  // Modelo de atendimento por região (sem endereço público): usa areaServed.
  if (cidadeOk) n.areaServed = { '@type': 'City', name: SITE.cidade };
  else if (regiaoOk) n.areaServed = SITE.regiaoAtendida;

  const redes = [SITE.instagram, SITE.linkedin].filter(Boolean);
  if (redes.length) n.sameAs = redes;
  if (!ehPendente(SITE.responsavel.nome)) n.founder = { '@id': pessoa };
  return n;
}

export function nodePessoa(site) {
  if (ehPendente(SITE.responsavel.nome)) return null;
  const { pessoa, org } = ids(site);
  return {
    '@type': 'Person',
    '@id': pessoa,
    name: SITE.responsavel.nome,
    jobTitle: SITE.responsavel.titulo,
    worksFor: { '@id': org },
  };
}

export function nodeWebsite(site) {
  const { base, web, org } = ids(site);
  return { '@type': 'WebSite', '@id': web, url: `${base}/`, name: SITE.nomeCompleto, inLanguage: 'pt-BR', publisher: { '@id': org } };
}

export function nodeWebPage({ site, url, title, description, tipo = 'WebPage' }) {
  const { web, org } = ids(site);
  return {
    '@type': tipo,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': web },
    about: { '@id': org },
  };
}

export function nodeBreadcrumb(site, itens) {
  const { base } = ids(site);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nome,
      item: `${base}${it.href}`,
    })),
  };
}

export function nodeFaq(faq) {
  if (!faq?.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function nodeServico({ site, url, nome, descricao }) {
  const { org } = ids(site);
  const n = {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: nome,
    description: descricao,
    serviceType: nome,
    provider: { '@id': org },
    url,
  };
  if (cidadeOk) n.areaServed = { '@type': 'City', name: SITE.cidade };
  return n;
}

// Dados únicos do site. Tudo que aparece em HTML, JSON-LD, robots e sitemap vem daqui.
// REGRA: nada de dado inventado. O que não foi confirmado pela cliente fica como PENDENTE.
// Quando todos os campos críticos estiverem preenchidos E SITE_URL estiver definida,
// o site deixa de ser noindex sozinho (ver "lancamentoLiberado" no fim do arquivo).

export const PENDENTE = '[CONFIRMAR]';

export const ehPendente = (v) => !v || String(v).includes(PENDENTE);

export const SITE = {
  nome: 'Avalis',
  nomeCompleto: 'Avalis Avaliações e Perícias',
  slogan: 'Engenharia diagnóstica, laudos técnicos e avaliação de imóveis',

  // ---- Responsável técnica -------------------------------------------------
  responsavel: {
    nome: 'Danielle Fernandes',
    titulo: 'Engenheira Civil',
    crea: 'CREA-SP 5063943970',
  },

  // ---- Contato (NAP) ---------------------------------------------------------
  // whatsapp: somente dígitos com DDI, ex.: 5511999999999
  whatsapp: '5511930578183',
  // telefone exibido, ex.: (11) 99999-9999
  telefoneExibicao: '(11) 93057-8183',
  email: 'avalisengenharia@gmail.com',

  // ---- Localização -------------------------------------------------------------
  cidade: 'São Paulo',
  uf: 'SP',
  // Endereço completo SÓ se a cliente atende ao público no local.
  // Se atende na casa do cliente (SAB), deixe vazio: o schema não leva "address".
  endereco: {
    rua: '',
    bairro: '',
    cep: '',
  },
  // Texto livre sobre a região atendida. Ex.: "Grande São Paulo".
  regiaoAtendida: 'São Paulo e Grande São Paulo',
  horario: '',

  // ---- Redes ---------------------------------------------------------------------
  instagram: '',
  linkedin: '',

  // ---- Identidade visual -----------------------------------------------------
  corPrimaria: '#093456',
  corDourada: '#D5CA9D',
};

// Domínio publicado (confirmado pela cliente). SITE_URL na Vercel pode sobrescrever (ex.: testes).
export const DOMINIO = process.env.SITE_URL || 'https://www.avalisengenharia.com.br';
export const DOMINIO_CONFIRMADO = true;

const camposCriticos = [
  SITE.responsavel.nome,
  SITE.responsavel.crea,
  SITE.email,
  SITE.cidade,
  SITE.uf,
];
const temContatoRapido = !ehPendente(SITE.whatsapp) || !ehPendente(SITE.telefoneExibicao);

// Gate de lançamento: enquanto algo estiver pendente, o site inteiro sai com
// noindex, robots.txt bloqueado e sitemap vazio. Evita indexar placeholders.
export const lancamentoLiberado =
  DOMINIO_CONFIRMADO && temContatoRapido && camposCriticos.every((v) => !ehPendente(v));

// Lista do que ainda falta (usada no aviso de prévia e no README).
export const pendencias = [
  ehPendente(SITE.responsavel.nome) && 'Nome da engenheira responsável',
  ehPendente(SITE.responsavel.crea) && 'Número do CREA',
  ehPendente(SITE.email) && 'E-mail',
  !temContatoRapido && 'WhatsApp ou telefone',
  ehPendente(SITE.cidade) && 'Cidade',
  ehPendente(SITE.uf) && 'UF',
].filter(Boolean);

// ---- Helpers ----------------------------------------------------------------------
export const cidadeOk = !ehPendente(SITE.cidade);
export const regiaoOk = !ehPendente(SITE.regiaoAtendida);
export const whatsappOk = !ehPendente(SITE.whatsapp);

/** " em Cidade" quando confirmada; vazio caso contrário. Usado em title/H1. */
export const emCidade = cidadeOk ? ` em ${SITE.cidade}` : '';

/** Link do WhatsApp com mensagem pronta; cai para /contato/ se o número não foi confirmado. */
export function linkWhatsapp(mensagem = 'Olá! Vim pelo site da Avalis e gostaria de um orçamento.') {
  if (!whatsappOk) return '/contato/';
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

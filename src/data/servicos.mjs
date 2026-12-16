// Conteúdo das páginas de serviço. Fonte: áudios da cliente (04/12/2026) + conhecimento técnico geral.
// "indexavel: false" = a página existe, mas sai com noindex e fora do sitemap até a cliente revisar.
// Token {local} é trocado por " em Cidade" quando a cidade estiver confirmada.
//
// Estrutura:
//  slug, nome, h1, seoTitle, seoDescription, resumo, icone, parent, indexavel, ctaMsg,
//  intro[], blocos[{titulo, texto[], lista[], destaque}], etapas[{titulo, texto}],
//  faq[{q, a}], relacionados[slug]

/**
 * @typedef {{ titulo: string, texto?: string[], lista?: string[], destaque?: boolean }} Bloco
 * @typedef {{ titulo: string, texto: string }} Etapa
 * @typedef {{ q: string, a: string }} Pergunta
 * @typedef {{
 *   slug: string, nome: string, h1: string, seoTitle: string, seoDescription: string,
 *   foto?: string, fotoAlt?: string,
 *   resumo: string, icone: string, indexavel: boolean, ctaMsg: string, parent?: string,
 *   intro: string[], blocos: Bloco[], etapas: Etapa[], faq: Pergunta[], relacionados?: string[]
 * }} Servico
 */

/** @type {Servico[]} */
export const servicos = [
  // ===========================================================================
  // 1. VISTORIA DE IMÓVEL NOVO
  // ===========================================================================
  {
    slug: 'vistoria-de-imovel-novo',
    foto: 'vistoria-imovel-novo',
    fotoAlt: 'Sala de apartamento vazia, com piso de madeira e paredes brancas, pronta para a vistoria de recebimento',
    nome: 'Vistoria de imóvel novo',
    h1: 'Vistoria de imóvel novo{local}',
    seoTitle: 'Vistoria de Imóvel Novo{local}',
    seoDescription:
      'Vistoria técnica de apartamento novo feita por engenheira civil. Identificamos vícios construtivos e ocultos antes de você assinar o recebimento.',
    resumo:
      'Engenheira civil confere o imóvel novo antes do recebimento. Vícios construtivos e garantias sob controle.',
    icone: 'chave',
    indexavel: true,
    ctaMsg: 'Olá! Vou receber um imóvel novo e gostaria de um orçamento de vistoria.',
    intro: [
      'Você comprou na planta, esperou a obra e chegou o dia de receber as chaves. É nesse momento que a vistoria faz diferença.',
      'A vistoria de imóvel novo é uma conferência técnica. Ela verifica se a construtora está entregando o imóvel sem defeitos e dentro do que foi prometido.',
      'Não é abrir torneira para ver se vaza. É engenharia aplicada ao recebimento do seu imóvel.',
    ],
    blocos: [
      {
        titulo: 'O que uma vistoria de verdade confere',
        texto: [
          'A parte estética importa: manchas na pintura, pisos quebrados, rejuntes e acabamentos. Mas ela é só uma fatia do trabalho.',
          'A engenheira também procura o que não aparece a olho nu e o que parece pequeno, mas indica um problema maior.',
        ],
        lista: [
          'Vícios ocultos e falhas construtivas que só um olhar técnico reconhece',
          'Impermeabilização em áreas molhadas, varandas e áreas de serviço',
          'Instalações hidráulicas, elétricas e de gás',
          'Esquadrias, portas, janelas e vedações',
          'Revestimentos, pisos, nivelamento e caimento de ralos',
          'Fissuras e trincas, com análise do que elas podem significar',
          'Acabamentos e pendências estéticas',
        ],
      },
      {
        titulo: 'Por que um detalhe pequeno pode ser sinal de algo maior',
        texto: [
          'Uma mancha de umidade no canto da parede parece simples: basta pintar por cima. Mas, às vezes, ela indica uma falha de impermeabilização.',
          'Quem não tem formação técnica repinta a parede e o problema continua lá. Por isso a vistoria precisa de quem sabe interpretar o que vê.',
        ],
      },
      {
        titulo: 'Qual é o objetivo da vistoria',
        texto: [
          'Os três objetivos principais são identificar os vícios construtivos, verificar a qualidade e a conformidade da construção com as normas vigentes e preservar as garantias do seu imóvel.',
          'Com as pendências documentadas por escrito, você cobra a correção da construtora com base técnica e não apenas com a sua impressão.',
        ],
      },
      {
        titulo: 'Como escolher quem faz a vistoria',
        texto: [
          'O mercado de vistorias cresceu e a qualidade varia muito. Para quem contrata, é difícil diferenciar um profissional experiente de um iniciante.',
        ],
        lista: [
          'Confirme que o responsável é engenheiro ou arquiteto registrado no conselho profissional',
          'Peça um exemplo de relatório e veja se ele é detalhado e com fotos',
          'Pergunte o que será conferido além da parte estética',
          'Desconfie de vistorias rápidas demais ou sem relatório técnico',
        ],
      },
    ],
    etapas: [
      {
        titulo: 'Contato e agendamento',
        texto: 'Você informa o empreendimento, a metragem e o padrão do imóvel. Combinamos data e escopo.',
      },
      {
        titulo: 'Vistoria no imóvel',
        texto: 'A engenheira percorre todos os ambientes e sistemas, com registro fotográfico das não conformidades.',
      },
      {
        titulo: 'Relatório de pendências',
        texto: 'Você recebe o relatório com cada defeito descrito e localizado, para apresentar à construtora.',
      },
      {
        titulo: 'Reinspeção, quando necessária',
        texto: 'Após os reparos da construtora, o imóvel pode ser conferido novamente para validar as correções.',
      },
    ],
    faq: [
      {
        q: 'Quando fazer a vistoria de um imóvel novo?',
        a: 'Antes de assinar o termo de recebimento e de aceitar as chaves sem ressalvas. É o melhor momento para registrar pendências e exigir correção.',
      },
      {
        q: 'Preciso estar presente na vistoria?',
        a: 'Não é obrigatório, mas é recomendável. Você acompanha as explicações e tira dúvidas sobre o seu imóvel.',
      },
      {
        q: 'A vistoria serve para imóvel usado?',
        a: 'O foco desta página é o imóvel novo. Para imóveis com mais tempo de uso, a inspeção predial ou um laudo técnico específico costuma ser mais indicado.',
      },
      {
        q: 'Quanto custa a vistoria de imóvel novo?',
        a: 'O valor depende do tamanho, do padrão e da complexidade do imóvel. Entre em contato para receber um orçamento.',
      },
      {
        q: 'A vistoria garante que o imóvel não tem nenhum problema?',
        a: 'Ela reduz muito o risco. Mas alguns problemas só aparecem com o uso. Por isso a vistoria também ajuda a preservar as garantias legais e contratuais.',
      },
    ],
    relacionados: ['laudos-tecnicos', 'inspecao-predial'],
  },

  // ===========================================================================
  // 2. LAUDOS TÉCNICOS (HUB)
  // ===========================================================================
  {
    slug: 'laudos-tecnicos',
    foto: 'laudos-tecnicos',
    fotoAlt: 'Engenheira anotando em prancheta durante uma vistoria técnica',
    nome: 'Laudos técnicos de engenharia',
    h1: 'Laudos técnicos de engenharia{local}',
    seoTitle: 'Laudo Técnico de Engenharia{local}',
    seoDescription:
      'Laudos técnicos de engenharia civil: causa e origem de infiltrações, fissuras e problemas estruturais, de fachada e de telhado.',
    resumo:
      'Causa e origem de infiltrações, fissuras, problemas estruturais e de telhado. Também laudo de constatação.',
    icone: 'prancheta',
    indexavel: true,
    ctaMsg: 'Olá! Preciso de um laudo técnico para o meu imóvel e gostaria de um orçamento.',
    intro: [
      'Apareceu uma fissura. Surgiu uma infiltração. O revestimento da fachada começou a soltar. Qualquer problema numa construção pode precisar de um laudo técnico.',
      'O laudo técnico é o documento em que o engenheiro registra o que encontrou, analisa por que aconteceu e indica as recomendações cabíveis ao caso.',
      'Existem vários tipos de laudo. Cada um responde a uma pergunta diferente.',
    ],
    blocos: [
      {
        titulo: 'Laudo de causa e origem (análise de causalidade)',
        texto: [
          'É o tipo mais completo. A pergunta aqui é: por que isso está acontecendo?',
          'O objetivo é identificar a origem do problema para tratar a raiz e não apenas o sintoma. É assim que se evita gastar várias vezes com o mesmo reparo.',
          'O laudo também pode indicar de quem é a responsabilidade pelo problema. Isso ajuda a definir quem deve arcar com o reparo.',
        ],
      },
      {
        titulo: 'Laudo cautelar de vizinhança',
        texto: [
          'Registra tecnicamente o estado dos imóveis ao redor antes de uma obra começar. Protege a construtora e os vizinhos. Tem página própria, pensada para quem vai construir.',
        ],
      },
      {
        titulo: 'Laudo de constatação',
        texto: [
          'Registra o estado de um imóvel em determinado momento. Não busca a causa de nenhum problema: documenta o que existe.',
        ],
      },
      {
        titulo: 'Laudos por tema',
        texto: [
          'Para cada sistema construtivo existe um laudo técnico possível. Os mais procurados:',
        ],
        lista: [
          'Laudo de infiltração',
          'Laudo estrutural e de fissuras',
          'Laudo de fachada',
          'Laudo de telhado',
        ],
      },
      {
        titulo: 'Como o diagnóstico funciona',
        texto: [
          'Um bom diagnóstico segue um passo a passo, como uma consulta médica: primeiro se entende o caso, depois se investiga e só então se indica o tratamento.',
          'Tudo começa pelo histórico: quando o problema surgiu, como evoluiu e o que já foi feito no local. Em seguida vem a vistoria técnica, com registro e medições. Quando necessário, são feitas investigações complementares para confirmar a causa.',
          'Com a causa definida, o tratamento correto é indicado no laudo. Tratar só o que aparece, sem entender a origem, camufla o problema e atrasa a solução.',
        ],
        destaque: true,
      },
    ],
    etapas: [
      {
        titulo: 'Conversa e histórico',
        texto: 'Entendemos o que você observou, quando começou e o que já foi feito no local.',
      },
      {
        titulo: 'Vistoria técnica',
        texto: 'A engenheira inspeciona o local e registra tudo com fotos e medições.',
      },
      {
        titulo: 'Investigação',
        texto: 'Quando necessário, são feitas investigações complementares para fechar o diagnóstico.',
      },
      {
        titulo: 'Laudo',
        texto: 'Você recebe o documento com a análise técnica, as conclusões e as recomendações cabíveis ao caso.',
      },
    ],
    faq: [
      {
        q: 'O laudo sempre chega a uma conclusão?',
        a: 'Nem sempre. Cada caso é um caso. Em alguns, é preciso investigar mais ou acompanhar o problema ao longo do tempo. Nessas situações, o laudo registra o que foi observado e indica o caminho possível.',
      },
      {
        q: 'Qual a diferença entre laudo técnico e laudo de avaliação?',
        a: 'O laudo técnico investiga problemas e condições da construção. O laudo de avaliação determina o valor de mercado do imóvel. São serviços diferentes.',
      },
      {
        q: 'Preciso mesmo de um laudo ou posso chamar um pedreiro?',
        a: 'Um pedreiro executa o reparo. Ele não faz o diagnóstico da causa. Sem o diagnóstico, o reparo pode ser repetido várias vezes e o problema se agrava.',
      },
      {
        q: 'O laudo pode ser usado em processos?',
        a: 'Pode servir como base técnica para negociações e para instruir ações. Para esse fim, converse com o seu advogado sobre a finalidade antes de contratar.',
      },
      {
        q: 'Qual tipo de laudo eu preciso?',
        a: 'Descreva a situação no contato. Indicamos o tipo mais adequado ao seu caso.',
      },
    ],
    relacionados: [
      'laudo-de-infiltracao',
      'laudo-estrutural-e-fissuras',
      'laudo-cautelar-de-vizinhanca',
      'laudo-de-constatacao',
      'laudo-de-fachada-e-telhado',
    ],
  },

  // ---- Spokes de laudos ------------------------------------------------------------
  // ===========================================================================
  // LAUDO CAUTELAR DE VIZINHANÇA — serviço próprio (busca específica, feita por construtoras).
  // Não tem "parent": aparece como card nas listas de serviços e tem breadcrumb direto.
  // Conteúdo pendente de revisão da cliente (sem normas citadas de propósito).
  // ===========================================================================
  {
    slug: 'laudo-cautelar-de-vizinhanca',
    foto: 'laudo-vizinhanca',
    fotoAlt: 'Casas vizinhas com telhados de telhas cerâmicas, muros e portões, em rua residencial',
    nome: 'Laudo cautelar de vizinhança',
    h1: 'Laudo cautelar de vizinhança{local}',
    seoTitle: 'Laudo Cautelar de Vizinhança{local}',
    seoDescription:
      'Laudo cautelar de vizinhança para construtoras: vistoria dos imóveis do entorno antes da obra, com descrição técnica e fotos, por engenheira civil.',
    resumo: 'Registro técnico dos imóveis vizinhos antes da obra. Proteção para construtoras e vizinhos.',
    icone: 'casas',
    indexavel: true,
    ctaMsg: 'Olá! Preciso de um laudo cautelar de vizinhança para uma obra e gostaria de um orçamento.',
    intro: [
      'Antes da primeira escavação, o estado dos imóveis vizinhos precisa estar registrado. Esse registro dá segurança a todos os envolvidos caso surja alguma dúvida depois.',
      'O laudo cautelar de vizinhança, também chamado de vistoria cautelar ou vistoria de vizinhança, faz esse registro. Ele documenta, com fotos e descrição técnica, a condição de cada imóvel antes de a obra começar.',
    ],
    blocos: [
      {
        titulo: 'O que é o laudo cautelar de vizinhança',
        texto: [
          'É um laudo de vistoria feito por engenheiro antes do início de uma obra. Ele descreve cada imóvel do entorno e registra os defeitos que já existem.',
          'É um tipo de laudo de constatação: registra o estado de conservação do imóvel antes de uma intervenção.',
          'O objetivo é ter uma prova técnica do estado anterior. O laudo não investiga a causa de problemas: ele documenta o que existe naquele momento.',
          'A prática é orientada pela ABNT NBR 12722.',
        ],
      },
      {
        titulo: 'Por que fazer antes da obra',
        texto: [
          'Demolição, escavação, fundações e movimento de máquinas podem gerar vibração e movimentação do solo. Por isso é importante documentar o estado dos imóveis do entorno antes de começar.',
          'O laudo cria um registro técnico e imparcial de como cada imóvel estava antes da obra.',
        ],
        lista: [
          'Registro técnico e imparcial do estado anterior',
          'Mais transparência e menos conflito durante a obra',
          'Base objetiva para tratar eventuais danos',
          'Documento organizado para negociações e, se for preciso, para processos',
        ],
      },
      {
        titulo: 'Protege os dois lados',
        texto: [
          'O laudo cautelar protege as duas partes: a construtora e a vizinhança. Para ambas, é a referência técnica de como os imóveis estavam antes da obra.',
        ],
      },
      {
        titulo: 'Quem contrata',
        lista: [
          'Construtoras e incorporadoras, antes de iniciar a obra',
          'Engenheiros e empreiteiros responsáveis por obras e reformas de maior porte',
          'Proprietários que vão construir ou reformar e querem se resguardar',
          'Síndicos e condomínios vizinhos a uma obra',
          'Moradores que querem documentar o estado do próprio imóvel',
        ],
      },
      {
        titulo: 'Quando fazer',
        texto: [
          'O momento certo é antes de qualquer serviço que mexa com o solo ou com a estrutura do terreno, como demolição, escavação e fundações. Depois que a obra começa, não dá mais para provar como o imóvel estava.',
          'O laudo de vizinhança é feito no início. Acompanhamento e visitas depois da obra são serviços contratados à parte.',
        ],
      },
      {
        titulo: 'O que o laudo registra',
        lista: [
          'Fissuras, trincas e rachaduras existentes, com localização',
          'Estado de conservação de pisos, paredes, forros e revestimentos, descrito tecnicamente',
          'Manifestações de umidade e infiltrações já presentes',
          'Esquadrias, muros e áreas externas',
          'Registro fotográfico organizado por ambiente, vinculado à descrição técnica',
          'Registro das recusas de vistoria interna, quando houver',
        ],
      },
      {
        titulo: 'Não é um book de fotos',
        texto: [
          'O laudo tem muitas fotografias, porque precisa registrar o imóvel inteiro. Por isso costuma ser extenso.',
          'Mas as fotos são só uma parte. O documento traz a descrição técnica de cada ambiente, a localização e a classificação das anomalias e as informações do imóvel vistoriado. É esse conteúdo que dá valor de prova ao laudo.',
        ],
      },
      {
        titulo: 'Registrar não é investigar',
        texto: [
          'O laudo cautelar mostra como o imóvel estava. Se depois aparecer um problema e for preciso descobrir por que aconteceu, o caminho é o laudo técnico de causa e origem.',
        ],
        destaque: true,
      },
    ],
    etapas: [
      { titulo: 'Conversa com a construtora', texto: 'Entendemos o tipo de obra, o terreno e o cronograma.' },
      { titulo: 'Definição do entorno', texto: 'Identificamos quais imóveis precisam ser vistoriados.' },
      { titulo: 'Autorização dos vizinhos', texto: 'A vistoria interna depende da autorização de cada proprietário ou morador. Em caso de recusa, é recomendável registrá-la por carta registrada.' },
      { titulo: 'Vistoria e levantamento técnico', texto: 'Cada imóvel é percorrido, fotografado e descrito tecnicamente em detalhe.' },
      { titulo: 'Entrega do laudo', texto: 'O laudo é entregue ao contratante e fica arquivado como prova do estado anterior.' },
    ],
    faq: [
      {
        q: 'O que é laudo cautelar de vizinhança?',
        a: 'É o laudo que registra, antes da obra, o estado dos imóveis vizinhos. Serve de prova técnica do que já existia e protege construtora e vizinhos.',
      },
      {
        q: 'O laudo cautelar de vizinhança é obrigatório?',
        a: 'A vistoria de vizinhança é uma diretriz da ABNT NBR 12722, norma de discriminação de serviços para construção de edifícios. A norma técnica não é lei, mas é a referência do mercado e, na prática, o laudo é tratado como parte essencial da obra. Municípios e contratos também podem exigi-lo.',
      },
      {
        q: 'Laudo cautelar e vistoria cautelar são a mesma coisa?',
        a: 'Na prática, sim. O mercado também usa vistoria de vizinhança e laudo de vizinhança. A vistoria é o trabalho de campo. O laudo é o documento final.',
      },
      {
        q: 'Quem contrata o laudo cautelar de vizinhança?',
        a: 'Em geral, a construtora ou o proprietário responsável pela obra. Vizinhos e condomínios também podem contratar para documentar o próprio imóvel.',
      },
      {
        q: 'Quantos imóveis precisam ser vistoriados?',
        a: 'Depende do tipo de obra, do terreno e do porte. O engenheiro define o entorno a vistoriar caso a caso.',
      },
      {
        q: 'O vizinho pode recusar a vistoria?',
        a: 'Sim, a vistoria interna depende de autorização. Nesses casos, recomenda-se registrar a recusa por carta registrada ou telegrama, como precaução que comprova a boa-fé da tentativa. A formalização é opcional e fica a critério do contratante. Também se registra o que for possível observar externamente.',
      },
      {
        q: 'O laudo cautelar descobre a causa de uma rachadura?',
        a: 'Não. Ele registra o estado do imóvel. Para descobrir a causa de um problema, o serviço é o laudo técnico de causa e origem.',
      },
    ],
    relacionados: ['laudos-tecnicos', 'laudo-de-constatacao', 'laudo-estrutural-e-fissuras', 'assessoria-condominial'],
  },
  {
    slug: 'laudo-de-constatacao',
    nome: 'Laudo de constatação',
    parent: 'laudos-tecnicos',
    h1: 'Laudo de constatação de imóvel{local}',
    seoTitle: 'Laudo de Constatação de Imóvel{local}',
    seoDescription:
      'Laudo de constatação: registro técnico do estado atual de um imóvel, sem apurar causas. Documento com fotos e descrição por engenheira civil.',
    resumo: 'Registro técnico do estado atual do imóvel, sem investigar causas.',
    icone: 'camera',
    indexavel: false,
    ctaMsg: 'Olá! Preciso de um laudo de constatação e gostaria de um orçamento.',
    intro: [
      'Às vezes você não precisa descobrir a causa de nada. Precisa apenas de um registro confiável de como o imóvel está hoje.',
      'É para isso que existe o laudo de constatação. Ele documenta o estado do imóvel em determinado momento.',
    ],
    blocos: [
      {
        titulo: 'O que o laudo de constatação não faz',
        texto: [
          'Ele não tem a responsabilidade de apontar causa e origem de problemas. Para isso existe o laudo de causa e origem.',
          'A função aqui é descrever e registrar, com precisão técnica e fotos, o que foi encontrado.',
        ],
      },
      {
        titulo: 'Quando ele é útil',
        lista: [
          'Para documentar o estado do imóvel antes de uma obra ou reforma',
          'Para registrar condições do imóvel numa mudança de ocupante',
          'Para anexar a processos ou negociações como prova do estado do bem',
          'Para guardar um histórico técnico do imóvel',
        ],
      },
      {
        titulo: 'Constatação ou causa e origem?',
        texto: [
          'Se a sua dúvida é "como está o imóvel?", o laudo de constatação resolve. Se a dúvida é "por que isso aconteceu e como resolver?", você precisa de um laudo de causa e origem.',
          'Se não tiver certeza, descreva o caso. Indicamos o caminho adequado.',
        ],
      },
    ],
    etapas: [
      { titulo: 'Alinhamento da finalidade', texto: 'Entendemos para que o registro será usado.' },
      { titulo: 'Vistoria', texto: 'O imóvel é inspecionado e fotografado.' },
      { titulo: 'Laudo', texto: 'Entrega do documento descritivo com o registro fotográfico.' },
    ],
    faq: [
      {
        q: 'O laudo de constatação indica o que está errado no imóvel?',
        a: 'Ele descreve o que foi observado. Não investiga a causa dos problemas. Para isso, indicamos o laudo de causa e origem.',
      },
      {
        q: 'Esse laudo tem validade?',
        a: 'Ele retrata o estado do imóvel na data da vistoria. Com o passar do tempo, as condições podem mudar.',
      },
    ],
    relacionados: ['laudo-cautelar-de-vizinhanca', 'laudos-tecnicos'],
  },
  {
    slug: 'laudo-de-infiltracao',
    foto: 'laudo-infiltracao',
    fotoAlt: 'Parede com mancha de infiltração, ferrugem e descascamento da pintura',
    nome: 'Laudo de infiltração',
    parent: 'laudos-tecnicos',
    h1: 'Laudo de infiltração{local}',
    seoTitle: 'Laudo de Infiltração{local}',
    seoDescription:
      'Laudo de infiltração: engenheira civil analisa a origem da umidade e indica as recomendações de correção cabíveis ao caso.',
    resumo: 'Análise técnica da origem da infiltração para tratar o problema na raiz.',
    icone: 'gota',
    indexavel: false,
    ctaMsg: 'Olá! Tenho um problema de infiltração e gostaria de um orçamento de laudo.',
    intro: [
      'Infiltração é um dos problemas mais comuns em imóveis. Também é um dos mais mal resolvidos.',
      'A mancha aparece, alguém passa massa e pinta. Meses depois, ela volta. O motivo é simples: o reparo atacou o sintoma, não a origem.',
    ],
    blocos: [
      {
        titulo: 'As perguntas que ajudam a achar a causa',
        texto: [
          'Antes de qualquer exame, o diagnóstico começa com perguntas. As respostas já eliminam hipóteses.',
        ],
        lista: [
          'A infiltração apareceu depois de uma reforma?',
          'Ela piora quando chove ou existe o tempo todo?',
          'Há tubulações próximas à mancha?',
          'Existe unidade acima, área molhada ou laje exposta?',
          'O problema se espalha ou fica restrito a um ponto?',
        ],
      },
      {
        titulo: 'Origens possíveis',
        texto: [
          'A umidade pode vir de falhas na impermeabilização, vazamentos em tubulações, entrada de água de chuva por fachada, telhado ou esquadrias, e também de umidade vinda do solo.',
          'Cada origem pede um tratamento diferente. Por isso identificar a causa vem antes de decidir o reparo.',
        ],
      },
      {
        titulo: 'O que o laudo contém',
        lista: [
          'Registro fotográfico e descrição das áreas afetadas',
          'Análise técnica da ocorrência',
          'Conclusões e recomendações, conforme o que a investigação permitir',
          'Indicação de investigações complementares, quando necessárias',
        ],
      },
    ],
    etapas: [
      { titulo: 'Histórico do problema', texto: 'Levantamos quando e como a infiltração começou.' },
      { titulo: 'Vistoria técnica', texto: 'Inspeção no local e nas áreas relacionadas.' },
      { titulo: 'Investigação', texto: 'Quando necessário, são feitas investigações complementares para aprofundar a análise.' },
      { titulo: 'Laudo e recomendações', texto: 'Documento com a análise técnica, as conclusões e as recomendações cabíveis ao caso.' },
    ],
    faq: [
      {
        q: 'O laudo sempre chega a uma conclusão?',
        a: 'Nem sempre. Cada caso é um caso. Em alguns, é preciso investigar mais ou acompanhar o problema ao longo do tempo. Nessas situações, o laudo registra o que foi observado e indica o caminho possível.',
      },
      {
        q: 'Posso só pintar por cima da mancha?',
        a: 'A pintura esconde a mancha, mas não resolve a origem. A umidade continua e o problema tende a voltar e crescer.',
      },
      {
        q: 'O laudo serve para cobrar a construtora ou o vizinho?',
        a: 'De certa forma, sim. O laudo técnico apresenta a causa do problema e pode indicar a responsabilidade por ele, o que fortalece a cobrança. Para o uso jurídico no seu caso, converse também com um advogado.',
      },
    ],
    relacionados: ['laudo-de-fachada-e-telhado', 'laudo-estrutural-e-fissuras', 'laudos-tecnicos'],
  },
  {
    slug: 'laudo-estrutural-e-fissuras',
    foto: 'fissuras',
    fotoAlt: 'Fissura vertical em parede branca, em close',
    nome: 'Laudo estrutural e de fissuras',
    parent: 'laudos-tecnicos',
    h1: 'Laudo estrutural e de fissuras{local}',
    seoTitle: 'Laudo de Fissuras e Trincas{local}',
    seoDescription:
      'Apareceu uma fissura ou trinca? Laudo técnico para analisar a origem e a possível relação com problema estrutural. Avaliação por engenheira civil.',
    resumo: 'Fissuras e trincas podem ser inofensivas ou um alerta. O laudo analisa qual é o caso.',
    icone: 'fissura',
    indexavel: false,
    ctaMsg: 'Olá! Apareceram fissuras no meu imóvel e gostaria de um orçamento de laudo.',
    intro: [
      'Nem toda fissura é grave. Mas algumas são o primeiro sinal de um problema sério.',
      'O laudo de fissuras analisa a origem e busca responder à pergunta que importa: isso tem relação com a estrutura?',
    ],
    blocos: [
      {
        titulo: 'Sinais que merecem atenção',
        texto: [
          'Esta lista é só orientação. Ela não substitui a avaliação técnica no local.',
        ],
        lista: [
          'Fissuras que crescem ou aumentam de espessura com o tempo',
          'Fissuras em vigas, pilares ou lajes',
          'Fissuras inclinadas, em diagonal, nas paredes',
          'Portas e janelas que passaram a emperrar',
          'Pisos que trincam ou se desnivelam',
        ],
      },
      {
        titulo: 'O erro mais comum: tampar com massa',
        texto: [
          'Muita gente fecha a fissura com massa e pinta. Isso pode esconder o sintoma e atrasar a descoberta de um problema maior.',
          'Pode também piorar o quadro, porque o tratamento depende do que causou a fissura.',
        ],
      },
      {
        titulo: 'O que o laudo contém',
        lista: [
          'Registro fotográfico e localização das manifestações',
          'Classificação das fissuras observadas',
          'Análise da possível origem do problema',
          'Indicação de monitoramento, investigação complementar ou reparo, conforme o caso',
        ],
      },
    ],
    etapas: [
      { titulo: 'Relato e histórico', texto: 'Entendemos desde quando as fissuras existem e se mudaram.' },
      { titulo: 'Inspeção', texto: 'Mapeamos e registramos as manifestações no imóvel.' },
      { titulo: 'Análise', texto: 'Avaliamos a origem e a possível relação com a estrutura.' },
      { titulo: 'Laudo', texto: 'Documento com a análise técnica, as conclusões e as recomendações cabíveis ao caso.' },
    ],
    faq: [
      {
        q: 'O laudo sempre chega a uma conclusão?',
        a: 'Nem sempre. Cada caso é um caso. Em alguns, é preciso investigar mais ou acompanhar o problema ao longo do tempo. Nessas situações, o laudo registra o que foi observado e indica o caminho possível.',
      },
      {
        q: 'Toda fissura indica problema estrutural?',
        a: 'Não. Muitas têm origem em acabamento, retração ou variação de temperatura. Só a análise técnica diferencia os casos.',
      },
      {
        q: 'Preciso evacuar o imóvel se tiver fissuras?',
        a: 'Se houver sinais de risco imediato, como deformações visíveis ou ruídos, procure ajuda técnica com urgência e, se necessário, a Defesa Civil.',
      },
    ],
    relacionados: ['laudo-de-infiltracao', 'inspecao-predial', 'laudos-tecnicos'],
  },
  {
    slug: 'laudo-de-fachada-e-telhado',
    foto: 'fachada-telhado',
    fotoAlt: 'Telhado de telhas cerâmicas com manchas de umidade e biodeterioração',
    nome: 'Laudo de fachada e telhado',
    parent: 'laudos-tecnicos',
    h1: 'Laudo de fachada e telhado{local}',
    seoTitle: 'Laudo de Fachada e Telhado{local}',
    seoDescription:
      'Laudo de fachada e telhado, com drone e termografia quando necessário: análise de revestimentos, vedações, telhas, calhas e rufos.',
    resumo: 'Análise técnica do envelope do edifício: fachada, revestimentos e cobertura.',
    icone: 'fachada',
    indexavel: false,
    ctaMsg: 'Olá! Preciso de um laudo de fachada ou telhado e gostaria de um orçamento.',
    intro: [
      'Fachada e telhado são a primeira linha de defesa do edifício contra chuva, sol e vento.',
      'Quando falham, o efeito aparece lá dentro: infiltração, desplacamento de revestimento e deterioração acelerada.',
    ],
    blocos: [
      {
        titulo: 'Fachada',
        texto: [
          'O laudo de fachada avalia a condição dos revestimentos, das juntas e das vedações. Também procura sinais de desprendimento de material.',
        ],
        lista: [
          'Revestimento cerâmico ou argamassado com sinais de descolamento',
          'Fissuras e manchas de umidade na fachada',
          'Juntas e selantes ressecados',
          'Elementos que representam risco de queda',
        ],
      },
      {
        titulo: 'Telhado',
        texto: [
          'No telhado, o foco é a estanqueidade e o escoamento da água.',
        ],
        lista: [
          'Telhas quebradas, deslocadas ou porosas',
          'Calhas, rufos e condutores entupidos ou mal dimensionados',
          'Pontos de entrada de água que geram infiltração no forro e nas paredes',
        ],
      },
      {
        titulo: 'Inspeção com drone e termografia',
        texto: [
          'Em fachadas altas ou de difícil acesso, a inspeção pode contar com imagens aéreas feitas por drone, operado por parceiro com autorização para voo.',
          'A termografia também pode ser usada para identificar anomalias que nem sempre aparecem a olho nu. Esses recursos são aplicados conforme a necessidade de cada caso.',
        ],
      },
      {
        titulo: 'Quando contratar',
        texto: [
          'Quando há infiltração com origem externa, queda de pedaços de revestimento ou em manutenções preventivas planejadas. Algumas cidades têm exigências próprias para inspeção de fachadas.',
        ],
      },
    ],
    etapas: [
      { titulo: 'Levantamento inicial', texto: 'Entendemos o histórico e o acesso ao local.' },
      { titulo: 'Inspeção', texto: 'Análise visual e registro fotográfico da fachada e da cobertura, com drone e termografia quando necessário.' },
      { titulo: 'Laudo', texto: 'Documento com a análise técnica, as prioridades e as recomendações cabíveis ao caso.' },
    ],
    faq: [
      {
        q: 'O laudo sempre chega a uma conclusão?',
        a: 'Nem sempre. Cada caso é um caso. Em alguns, é preciso investigar mais ou acompanhar o problema ao longo do tempo. Nessas situações, o laudo registra o que foi observado e indica o caminho possível.',
      },
      {
        q: 'O laudo de fachada é obrigatório?',
        a: 'Depende da legislação estadual e municipal: algumas localidades exigem inspeções periódicas. Além disso, a ABNT NBR 5674 recomenda que a inspeção de fachada seja feita a cada 3 anos. Consulte a legislação local ou pergunte no contato.',
      },
      {
        q: 'Vocês fazem inspeção de fachada com drone?',
        a: 'Sim. A inspeção com drone é feita por parceiro com autorização para voo e integra o trabalho quando o caso pede.',
      },
      {
        q: 'A infiltração vem do telhado ou da fachada?',
        a: 'Essa é justamente a pergunta que o laudo responde, com análise técnica do caminho da água.',
      },
    ],
    relacionados: ['laudo-de-infiltracao', 'inspecao-predial', 'laudos-tecnicos'],
  },

  // ===========================================================================
  // 3. INSPEÇÃO PREDIAL
  // ===========================================================================
  {
    slug: 'inspecao-predial',
    foto: 'inspecao-predial',
    fotoAlt: 'Fachada de edifício residencial com varandas envidraçadas',
    nome: 'Inspeção predial',
    h1: 'Inspeção predial{local}',
    seoTitle: 'Inspeção Predial para Condomínios{local}',
    seoDescription:
      'Inspeção predial: check-up completo da edificação, com irregularidades classificadas por prioridade. Orienta síndicos e gestores sobre o que reparar primeiro.',
    resumo:
      'O check-up geral do edifício. Todas as irregularidades, classificadas por prioridade.',
    icone: 'checkup',
    indexavel: true,
    ctaMsg: 'Olá! Gostaria de um orçamento de inspeção predial.',
    intro: [
      'Você vai ao médico de tempos em tempos e pede uma bateria de exames para saber como está a sua saúde. O edifício também precisa disso.',
      'A inspeção predial é o check-up geral da edificação. A engenheira percorre o prédio de cima a baixo, avaliando todos os sistemas.',
    ],
    blocos: [
      {
        titulo: 'O que a inspeção avalia',
        texto: [
          'O foco principal é o desempenho. Desempenho é a capacidade de um sistema atender à necessidade dos usuários quando está em uso.',
          'Esperamos um comportamento de cada sistema. Se ele se comporta de forma diferente do esperado, a inspeção detecta.',
        ],
        lista: [
          'Envelhecimento precoce de materiais',
          'Aparecimento antecipado de patologias',
          'Condição de estrutura, fachada, cobertura e impermeabilização',
          'Instalações hidráulicas e elétricas prediais',
          'Áreas comuns e sistemas de uso coletivo',
        ],
      },
      {
        titulo: 'O diferencial: classificação das irregularidades',
        texto: [
          'No laudo de inspeção predial, as irregularidades não aparecem numa lista solta. Cada uma é classificada pela importância.',
          'Isso resolve um problema comum. O síndico ou gestor responsável não tem o olhar técnico para saber o que é urgente e o que pode esperar.',
          'É comum ver o dinheiro indo para paisagismo e pintura enquanto um problema estrutural sério continua sem solução. O laudo ajuda a colocar as prioridades em ordem.',
        ],
        destaque: true,
      },
      {
        titulo: 'Termografia e inspeção elétrica',
        texto: [
          'A inspeção pode incluir termografia, tanto da fachada quanto das instalações elétricas.',
          'Uma análise elétrica mais aprofundada exige engenheiro eletricista. A Avalis conduz o trabalho e, quando o caso pede, conta com parceiros especializados.',
        ],
      },
      {
        titulo: 'Para quem a inspeção é mais útil',
        lista: [
          'Síndicos e administradoras de condomínios',
          'Proprietários de edifícios comerciais e residenciais',
          'Gestores que precisam planejar orçamento de manutenção',
          'Compradores que querem conhecer as condições reais de um edifício',
        ],
      },
      {
        titulo: 'Norma de referência',
        texto: [
          'A inspeção predial segue as diretrizes da norma ABNT NBR 16747, que define conceitos, terminologia e procedimentos para esse tipo de trabalho.',
        ],
      },
    ],
    etapas: [
      { titulo: 'Levantamento de documentos', texto: 'Reunimos projetos, manuais e histórico de manutenção disponíveis.' },
      { titulo: 'Vistoria de todos os sistemas', texto: 'Percorremos a edificação e registramos as irregularidades.' },
      { titulo: 'Classificação por prioridade', texto: 'Cada item é ordenado pela importância e pelo risco.' },
      { titulo: 'Laudo de inspeção', texto: 'Documento com a classificação das irregularidades e as prioridades de atuação para o gestor.' },
    ],
    faq: [
      {
        q: 'Qual a diferença entre inspeção predial e laudo técnico?',
        a: 'A inspeção predial é um check-up geral e completo do edifício. O laudo técnico costuma ter escopo mais específico, voltado a um problema ou a um sistema da edificação.',
      },
      {
        q: 'A inspeção predial inclui a parte elétrica?',
        a: 'Ela avalia as instalações elétricas prediais. Para uma análise elétrica mais aprofundada, é necessário engenheiro eletricista, e a Avalis conta com parceiros para isso.',
      },
      {
        q: 'Com que frequência devo fazer a inspeção predial?',
        a: 'Depende da idade e das condições do edifício e das exigências locais. Em geral, o ideal é que ela seja periódica e integrada ao plano de manutenção.',
      },
      {
        q: 'A inspeção predial é obrigatória?',
        a: 'Algumas cidades têm legislação própria. Consulte as regras do seu município ou fale conosco.',
      },
      {
        q: 'O laudo diz por onde começar os reparos?',
        a: 'Sim. Essa é uma das principais funções: dar um norte ao gestor sobre o que é mais importante e merece atenção primeiro.',
      },
    ],
    relacionados: ['assessoria-condominial', 'laudos-tecnicos'],
  },

  // ===========================================================================
  // 4. ASSESSORIA CONDOMINIAL
  // ===========================================================================
  {
    slug: 'assessoria-condominial',
    foto: 'assessoria-condominial',
    fotoAlt: 'Fachada de prédio residencial com varandas, vista de baixo para cima',
    nome: 'Assessoria condominial',
    h1: 'Assessoria de engenharia para condomínios{local}',
    seoTitle: 'Engenheiro para Condomínio{local}',
    seoDescription:
      'Assessoria de engenharia para condomínios: análise de reformas em unidades, apoio ao síndico e suporte técnico em infiltrações e problemas estruturais.',
    resumo:
      'O engenheiro de confiança do seu condomínio. Análise de reformas e suporte técnico ao síndico.',
    icone: 'predio',
    indexavel: true,
    ctaMsg: 'Olá! Sou síndico(a) e gostaria de conversar sobre assessoria de engenharia para o condomínio.',
    intro: [
      'O condomínio costuma ter um advogado de confiança e uma contabilidade de confiança. Quase nunca tem um engenheiro de confiança.',
      'A assessoria condominial preenche essa lacuna. É o apoio técnico para o síndico tomar decisões com segurança.',
    ],
    blocos: [
      {
        titulo: 'Por que o síndico precisa de respaldo técnico',
        texto: [
          'O síndico tem o dever de zelar pela conservação e pela segurança das partes comuns. Em caso de negligência, ele pode ser responsabilizado.',
          'Por isso ele não pode resolver tudo no improviso. Precisa de decisões fundamentadas na opinião de um profissional habilitado.',
        ],
      },
      {
        titulo: 'Análise de reformas em unidades',
        texto: [
          'Quem vai reformar um apartamento precisa apresentar documentos ao condomínio: o projeto, a ART ou RRT do responsável técnico, as informações das intervenções e o laudo de reforma.',
          'Antigamente, muita gente reformava sem avisar ninguém. Achava que, por estar dentro de casa, podia mexer em tudo. Só que a estrutura, as prumadas de água e de elétrica são de uso comum.',
          'Hoje há norma para isso, a ABNT NBR 16280. Mesmo em unidade privativa, a obra exige responsável técnico e comunicação ao condomínio.',
          'O problema: o síndico olha o projeto e não tem como saber se a reforma é segura. A assessoria analisa e orienta se a obra pode ser autorizada. O morador que precisa do laudo também pode contratá-lo: veja o serviço de laudo de reforma.',
        ],
        destaque: true,
      },
      {
        titulo: 'Apoio contínuo por contrato mensal',
        texto: [
          'Alguns síndicos preferem ter um engenheiro à disposição. A demanda de engenharia aparece ao longo do tempo, sem hora marcada.',
        ],
        lista: [
          'Análise de reformas em unidades',
          'Suporte em infiltrações e problemas estruturais',
          'Orientação técnica sobre manutenção e prioridades',
          'Apoio na contratação e no acompanhamento de serviços',
        ],
      },
      {
        titulo: 'O erro que sai caro',
        texto: [
          'Contratar alguém sem diagnóstico para "dar um jeito" parece mais barato. O reparo é feito, o problema volta, e o condomínio paga de novo.',
          'No fim, o que não foi gasto com o laudo costuma ser gasto duas ou três vezes em reparos que não resolvem. Enquanto isso, a patologia se agrava.',
        ],
      },
    ],
    etapas: [
      { titulo: 'Conversa com o síndico', texto: 'Entendemos o condomínio, as demandas atuais e o formato de atendimento ideal.' },
      { titulo: 'Proposta de atendimento', texto: 'Avulso, por demanda ou com contrato mensal.' },
      { titulo: 'Análises e pareceres', texto: 'Cada solicitação recebe análise técnica e orientação objetiva.' },
    ],
    faq: [
      {
        q: 'A assessoria é só para condomínios grandes?',
        a: 'Não. Condomínios de qualquer porte têm demandas técnicas. O formato do atendimento é ajustado ao tamanho e às necessidades.',
      },
      {
        q: 'O que o morador precisa entregar para reformar?',
        a: 'Em geral, o projeto ou plano de reforma, a ART ou o RRT do responsável técnico, a descrição das intervenções e o laudo de reforma. O condomínio pode ter regras próprias no regimento interno.',
      },
      {
        q: 'Posso contratar só uma análise, sem contrato mensal?',
        a: 'Pode. O atendimento avulso é uma opção, e o contrato mensal é para quem quer apoio contínuo.',
      },
    ],
    relacionados: ['laudo-de-reforma', 'inspecao-predial', 'laudos-tecnicos'],
  },

  // ===========================================================================
  // 5. LAUDO DE AVALIAÇÃO
  // ===========================================================================
  // ===========================================================================
  // LAUDO DE REFORMA — análise técnica ANTES da obra, entregue pelo morador ao condomínio.
  // Texto pendente de revisão da cliente. Sem preços, prazos ou promessas de autorização.
  // ===========================================================================
  {
    slug: 'laudo-de-reforma',
    nome: 'Laudo de reforma',
    h1: 'Laudo de reforma para apartamento e condomínio{local}',
    seoTitle: 'Laudo de Reforma em Apartamento{local}',
    seoDescription:
      'Laudo de reforma para apartamento: análise técnica do plano de reforma por engenheira civil, para apresentar ao condomínio antes de iniciar a obra.',
    resumo: 'Análise técnica da reforma antes da obra, para o morador apresentar ao condomínio.',
    icone: 'prancheta',
    indexavel: true,
    ctaMsg: 'Olá! Vou reformar meu apartamento e preciso de um laudo de reforma para apresentar ao condomínio. Gostaria de um orçamento.',
    intro: [
      'Quem vai reformar um apartamento precisa apresentar documentos ao condomínio antes de começar. Um deles é o laudo de reforma.',
      'O laudo de reforma é a análise técnica, feita por engenheiro, do que será alterado na unidade e do que isso pode afetar na edificação.',
    ],
    blocos: [
      {
        titulo: 'O que é o laudo de reforma',
        texto: [
          'É um documento técnico elaborado antes da obra. O engenheiro analisa o plano de reforma e avalia como as intervenções se relacionam com a estrutura, as instalações e as áreas comuns.',
          'O morador entrega o laudo ao condomínio, junto com a documentação da reforma.',
        ],
      },
      {
        titulo: 'Por que o condomínio pede',
        texto: [
          'Mesmo dentro do apartamento, nem tudo é de uso exclusivo. A estrutura e as prumadas de água e de elétrica são de uso comum.',
          'O síndico olha o projeto e não tem como saber sozinho se a reforma é segura. O laudo dá respaldo técnico para a decisão do condomínio.',
          'A reforma em edificações também é tratada pela ABNT NBR 16280, que prevê responsável técnico e comunicação ao condomínio.',
        ],
      },
      {
        titulo: 'Exemplos de reformas que costumam exigir o laudo',
        texto: ['Cada condomínio define a exigência no regimento interno. Em geral, o laudo é pedido quando a reforma mexe em estrutura, instalações ou áreas molhadas.'],
        lista: [
          'Demolição de paredes ou abertura de vãos',
          'Mudança de layout',
          'Alterações em instalações hidráulicas, elétricas ou de gás',
          'Reformas em áreas molhadas, como banheiros, cozinhas e áreas de serviço',
          'Trocas de piso e de revestimentos',
        ],
      },
      {
        titulo: 'O que o laudo analisa',
        lista: [
          'As intervenções previstas no plano de reforma',
          'A relação das alterações com a estrutura da edificação',
          'A interferência em prumadas, instalações e áreas comuns',
          'Cuidados e recomendações para a execução da obra',
        ],
      },
      {
        titulo: 'Quem contrata',
        lista: [
          'Moradores e proprietários que vão reformar a unidade',
          'Síndicos e conselhos que precisam analisar um pedido de reforma, por meio da assessoria condominial',
        ],
      },
      {
        titulo: 'O laudo analisa o plano. A execução continua exigindo responsável técnico.',
        texto: [
          'O laudo de reforma não substitui o responsável técnico pela obra. O condomínio também pode pedir outros documentos, como o projeto, a ART ou o RRT e a descrição das intervenções.',
        ],
        destaque: true,
      },
    ],
    etapas: [
      { titulo: 'Conversa e documentos', texto: 'Entendemos a reforma pretendida e reunimos o projeto e as informações disponíveis.' },
      { titulo: 'Análise técnica', texto: 'A engenheira analisa o plano de reforma e, conforme o caso, faz visita ao local.' },
      { titulo: 'Laudo', texto: 'Documento com a análise técnica, as conclusões e as recomendações cabíveis ao caso.' },
      { titulo: 'Entrega ao condomínio', texto: 'O morador apresenta o laudo ao condomínio, junto com a documentação da reforma.' },
    ],
    faq: [
      {
        q: 'O laudo de reforma é obrigatório?',
        a: 'Depende do regimento interno e das exigências de cada condomínio. A ABNT NBR 16280 trata das reformas em edificações e prevê responsável técnico e comunicação ao condomínio.',
      },
      {
        q: 'O laudo de reforma garante que o condomínio vai autorizar a obra?',
        a: 'Não. A decisão é do condomínio. O laudo oferece a base técnica para essa decisão.',
      },
      {
        q: 'A Avalis emite ART ou RRT no laudo de reforma?',
        a: 'Sim. A Avalis emite a ART ou o RRT do laudo. O condomínio também pode pedir a ART ou o RRT do responsável pela execução da obra.',
      },
      {
        q: 'Quando devo fazer o laudo de reforma?',
        a: 'Antes de iniciar a obra. Ele integra a documentação apresentada ao condomínio para a autorização.',
      },
      {
        q: 'O síndico também pode pedir a análise?',
        a: 'Sim. O condomínio pode contar com a assessoria condominial para analisar os pedidos de reforma dos moradores.',
      },
    ],
    relacionados: ['assessoria-condominial', 'inspecao-predial', 'laudos-tecnicos'],
  },
  {
    slug: 'laudo-de-avaliacao-de-imoveis',
    foto: 'avaliacao-imoveis',
    fotoAlt: 'Casa residencial com telhado de telhas cerâmicas, muro e jardim',
    nome: 'Laudo de avaliação de imóveis',
    h1: 'Laudo de avaliação de imóveis{local}',
    seoTitle: 'Avaliação de Imóveis{local}: Valor de Mercado',
    seoDescription:
      'Laudo de avaliação de imóvel para determinar o valor de mercado. Indicado para inventário, divórcio, leilão, desapropriação e contestação de IPTU.',
    resumo:
      'Valor de mercado do imóvel para compra e venda, inventário, divórcio, leilão, desapropriação e IPTU.',
    icone: 'cifra',
    indexavel: true,
    ctaMsg: 'Olá! Preciso de um laudo de avaliação de imóvel e gostaria de um orçamento.',
    intro: [
      'O laudo de avaliação determina o valor de compra e venda de um imóvel. Em outras palavras, o seu valor de mercado.',
      'É um trabalho de engenharia de avaliações, com método técnico e documento que pode ser apresentado em negociações, processos e órgãos públicos.',
    ],
    blocos: [
      {
        titulo: 'Atenção: avaliar valor é diferente de avaliar problemas',
        texto: [
          'Muita gente pesquisa "avaliação de engenheiro" querendo entender uma infiltração ou uma trinca. Isso é outro serviço.',
          'A avaliação de imóveis responde à pergunta "quanto vale este imóvel?". Se a sua dúvida é sobre defeitos, você precisa de um laudo técnico ou de uma inspeção.',
        ],
        destaque: true,
      },
      {
        titulo: 'Quando o laudo de avaliação é usado',
        lista: [
          'Compra e venda, para definir um preço justo',
          'Inventário e partilha de bens entre herdeiros',
          'Divórcio e dissolução de união estável, para dividir o patrimônio',
          'Leilão, quando é preciso conhecer o valor real de mercado',
          'Desapropriação, para apurar a indenização devida',
          'Contestação de IPTU, quando o valor cobrado parece desproporcional',
        ],
      },
      {
        titulo: 'Exemplo: partilha em divórcio',
        texto: [
          'Um casal tem um apartamento. Um acredita que ele vale R$ 1 milhão. O outro, R$ 700 mil. Sem um número técnico, a conversa trava.',
          'O laudo de avaliação traz um valor de mercado fundamentado e permite a partilha com base em critério objetivo.',
        ],
      },
      {
        titulo: 'IPTU: onde a avaliação entra',
        texto: [
          'O IPTU é calculado sobre o valor venal do imóvel. Quando esse valor parece muito acima do mercado, o laudo de avaliação pode embasar a contestação.',
        ],
      },
      {
        titulo: 'Base técnica',
        texto: [
          'A avaliação de imóveis urbanos segue as diretrizes da série ABNT NBR 14653. A norma define procedimentos e métodos, como o comparativo direto de dados de mercado, quando aplicável.',
        ],
      },
    ],
    etapas: [
      { titulo: 'Finalidade e documentos', texto: 'Definimos para que o laudo será usado e reunimos matrícula, IPTU e plantas.' },
      { titulo: 'Vistoria do imóvel', texto: 'Inspecionamos o imóvel e o entorno.' },
      { titulo: 'Pesquisa de mercado', texto: 'Levantamos dados comparáveis para fundamentar o valor.' },
      { titulo: 'Laudo de avaliação', texto: 'Entregamos o documento com o valor e a metodologia.' },
    ],
    faq: [
      {
        q: 'Avaliação de imóvel é o mesmo que laudo técnico?',
        a: 'Não. A avaliação determina o valor de mercado. O laudo técnico analisa as condições físicas e os problemas do imóvel.',
      },
      {
        q: 'A Avalis faz laudos para liberar financiamento em bancos?',
        a: 'Laudos para financiamento bancário costumam ser feitos por empresas credenciadas junto às instituições. A Avalis atua em avaliações particulares, para pessoas, empresas e escritórios de advocacia.',
      },
      {
        q: 'O laudo pode ser usado em processo judicial?',
        a: 'Pode servir como base técnica para as partes e seus advogados. A perícia determinada pelo juízo segue regras próprias. Alinhe a finalidade antes de contratar.',
      },
      {
        q: 'Quais documentos preciso enviar?',
        a: 'Em geral, matrícula do imóvel, carnê de IPTU e plantas, se houver. Informamos a lista completa após conhecermos o seu caso.',
      },
    ],
    relacionados: ['laudos-tecnicos', 'inspecao-predial'],
  },
];

export const servicosPorSlug = Object.fromEntries(servicos.map((s) => [s.slug, s]));
export const servicosPrincipais = servicos.filter((s) => !s.parent);
export const filhosDe = (slug) => servicos.filter((s) => s.parent === slug);

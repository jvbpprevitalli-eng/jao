// ═══════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════
const CASES = {
  clm:{name:'CLM Locações',seg:'maquinas-pesadas',inv:18000,ret:310000,roi:1622,
    quote:'Resultado impressionante: mais de R$310.000 em locações fechadas. Hoje temos previsibilidade e confiança no crescimento.',
    autor:'Cristiano · Proprietário'},
  alianca:{name:'Aliança Betoneiras',seg:'betoneiras',inv:10000,ret:92000,roi:820,
    quote:'Investimos sem medo. Esse mês voltou mais de R$90.000 em locações. Hoje temos segurança para investir porque sabemos que o retorno vem.',
    autor:'Felipe Bochnia · Proprietário'},
  rte:{name:'RTE Andaimes',seg:'andaimes',antes:217000,depois:306993,cresc:41,
    quote:'Quando a chavinha virou, percebi que precisava profissionalizar o marketing. De 1 funcionário passamos para 11.',
    autor:'Rafael · Proprietário'},
  rg:{name:'RG Locações',seg:'ferramentas',antes:170000,depois:260644,cresc:53,
    quote:'O mês está muito bom, com muitas pessoas vindo do Google. Empresa muito comprometida e dedicada no que faz.',
    autor:'Rodrigo Gois · Proprietário'},
  fl:{name:'F&L',seg:'ferramentas',antes:65000,depois:108561,cresc:67,
    quote:'A ODuo deu a mão, o pé e metade do corpo para transformar nosso resultado. 70% dos clientes vêm pelo Google.',
    autor:'Fabiane · Proprietária'},
  fazenda:{name:'Fazenda Locações',seg:'maquinas-pesadas',antes:25000,depois:80561,cresc:222,
    quote:'Nosso pátio, que antes tinha equipamentos ociosos, logo esvaziou. O projeto se pagou já no primeiro mês.',
    autor:'Silvio Troguilho · Proprietário'},
  rt:{name:'RT Locações',seg:'ferramentas',antes:0,depois:96297,cresc:null,
    quote:'Antes da ODuo, tudo o que tínhamos era um sonho. Depois, esse sonho virou resultado real.',
    autor:'Equipe RT Locações'},
  vanguarda:{name:'Vanguarda Containers',seg:'containers',inv:4000,ret:24750,roi:519,
    quote:'6 contratos fechados em setembro. Obrigado pelo empenho. Parabéns! ❤️',
    autor:'Vanguarda Containers'}
};

const SEG_MAP = {
  'betoneiras':['alianca','clm'],'andaimes':['rte','vanguarda'],
  'maquinas-pesadas':['clm','fazenda','rte'],'ferramentas':['fl','rg','rt'],
  'containers':['vanguarda','rte'],'compressores':['clm','rg','fl'],'geral':['fl','rg','clm']
};
const SEG_LABELS = {
  'betoneiras':'Betoneiras','andaimes':'Andaimes e Escoramentos',
  'maquinas-pesadas':'Máquinas e Equipamentos','ferramentas':'Ferramentas e Equipamentos',
  'containers':'Containers e Estruturas','compressores':'Compressores e Geradores','geral':'Geral'
};
const SEG_GROWTH = {
  'betoneiras':0.65,'andaimes':0.55,'maquinas-pesadas':0.80,
  'ferramentas':0.60,'containers':0.70,'compressores':0.55,'geral':0.60
};
const SEG_TICKET = {
  'betoneiras':1200,'andaimes':3500,'maquinas-pesadas':8000,
  'ferramentas':800,'containers':5000,'compressores':2000,'geral':2000
};

const PLANOS = {
  startLoc:{
    id:'start',nome:'Start Loc',cor:'#FF5E00',
    precos:{
      trimestral:{valor:3600,parcelas:3,metodo:'Cartão de crédito'},
      semestral:{valor:3200,parcelas:6,metodo:'Cartão de crédito'},
      anual:{valor:2800,parcelas:12,metodo:'Cartão de crédito'}
    },
    anunciosMes:1500,
    entregas:[
      {nome:'Landing Page ou Otimização de Site',descricao:'Página de captura otimizada para converter visitante em pedido de orçamento.'},
      {nome:'Tráfego Pago em 1 plataforma',descricao:'Google ou Facebook/Instagram — onde seu cliente está buscando.'},
      {nome:'Google Meu Negócio',descricao:'Implementação e otimização completa do perfil.'},
      {nome:'IA de Atendimento',descricao:'Atendimento automatizado no WhatsApp, 24h por dia, 7 dias por semana.'},
      {nome:'Soluções Comerciais para Locadores',descricao:'Scripts, processos e método pronto para aumentar suas locações.'},
      {nome:'Raio-X de Conversões',descricao:'Monitoramento dos atendimentos comerciais, do clique até a locação fechada.'},
      {nome:'IA Especialista da ODuo',descricao:'Cruza seus números com +500 operações e revela oportunidades: demanda por equipamento, sazonalidade e gargalos no funil.'},
      {nome:'Inteligência ODuo',descricao:'Relatório semanal com diagnóstico, gargalos e plano de ação.'}
    ]
  },
  turboLoc:{
    id:'turbo',nome:'Turbo Loc',cor:'#FF5E00',badge:'MAIS ESCOLHIDO',
    precos:{
      trimestral:{valor:4500,parcelas:3,metodo:'Cartão de crédito'},
      semestral:{valor:4000,parcelas:6,metodo:'Cartão de crédito'},
      anual:{valor:3500,parcelas:12,metodo:'Cartão de crédito'}
    },
    anunciosMes:2500,
    entregas:[
      {nome:'Landing Page ou Otimização de Site',descricao:'Página de captura otimizada para converter visitante em pedido de orçamento.'},
      {nome:'Tráfego Pago Omnichannel',descricao:'Google, Facebook e Instagram simultaneamente — 3 fontes de lead ativas ao mesmo tempo.'},
      {nome:'Conteúdo — 4 publicações/mês',descricao:'Criação e agendamento nas redes sociais. Inclui edição de foto e vídeo.'},
      {nome:'Google Meu Negócio',descricao:'Implementação e otimização completa do perfil.'},
      {nome:'IA de Atendimento',descricao:'Atendimento automatizado no WhatsApp, 24h por dia, 7 dias por semana.'},
      {nome:'Soluções Comerciais para Locadores',descricao:'Scripts, processos e método pronto para aumentar suas locações.'},
      {nome:'Raio-X de Conversões',descricao:'Monitoramento dos atendimentos comerciais, do clique até a locação fechada.'},
      {nome:'IA Especialista da ODuo',descricao:'Cruza seus números com +500 operações e revela oportunidades: demanda por equipamento, sazonalidade e gargalos no funil.'},
      {nome:'Inteligência ODuo',descricao:'Relatório semanal com diagnóstico, gargalos e plano de ação.'}
    ]
  },
  avancaLoc:{
    id:'avanca',nome:'Avança Loc',cor:'#FF5E00',badge:'MÁXIMA ESCALA',
    precos:{
      trimestral:{valor:5400,parcelas:3,metodo:'Cartão de crédito'},
      semestral:{valor:4800,parcelas:6,metodo:'Cartão de crédito'},
      anual:{valor:4200,parcelas:12,metodo:'Cartão de crédito'}
    },
    anunciosMes:3500,
    entregas:[
      {nome:'Site + SEO por equipamento',descricao:'Uma página por equipamento, otimizada para aparecer no Google nos termos que mais geram orçamento no setor de locação.'},
      {nome:'Tráfego Pago Total Omnichannel',descricao:'Google, Facebook, Instagram e LinkedIn ADS — presença total em todos os canais.'},
      {nome:'Conteúdo — 8 publicações/mês',descricao:'Criação e agendamento nas redes sociais. Inclui edição de foto e vídeo.'},
      {nome:'Google Meu Negócio',descricao:'Implementação e otimização completa do perfil.'},
      {nome:'IA de Atendimento + Prospecção Ativa',descricao:'Atendimento automatizado 24h e prospecção ativa — a IA vai atrás do cliente, não só responde.'},
      {nome:'Soluções Comerciais para Locadores',descricao:'Scripts, processos e método pronto para aumentar suas locações.'},
      {nome:'Raio-X de Conversões',descricao:'Monitoramento dos atendimentos comerciais, do clique até a locação fechada.'},
      {nome:'IA Especialista da ODuo',descricao:'Cruza seus números com +500 operações e revela oportunidades: demanda por equipamento, sazonalidade e gargalos no funil.'},
      {nome:'Inteligência ODuo',descricao:'Relatório semanal com diagnóstico, gargalos e plano de ação.'}
    ]
  }
};
// Legacy compatibility array for plan selection
const PLANS = [
  {id:'start',name:'START LOC',color:'#FF5E00',badge:'',badgeBg:'rgba(255,94,0,.15)',badgeColor:'#FF5E00',price:3600,adSpend:1500,maxRev:40000,tier:'Para locadoras de até R$40k/mês',planoKey:'startLoc',features:PLANOS.startLoc.entregas.map(e=>e.nome)},
  {id:'turbo',name:'TURBO LOC',color:'#FF5E00',badge:'MAIS ESCOLHIDO',badgeBg:'rgba(255,94,0,.15)',badgeColor:'#FF5E00',price:4500,adSpend:2500,maxRev:90000,tier:'Para locadoras de R$41k a R$90k/mês',planoKey:'turboLoc',features:PLANOS.turboLoc.entregas.map(e=>e.nome)},
  {id:'avanca',name:'AVANÇA LOC',color:'#FF5E00',badge:'MÁXIMA ESCALA',badgeBg:'rgba(255,94,0,.15)',badgeColor:'#FF5E00',price:5400,adSpend:3500,maxRev:Infinity,tier:'Para locadoras acima de R$90k/mês',planoKey:'avancaLoc',features:PLANOS.avancaLoc.entregas.map(e=>e.nome)}
];

const CAT_DATA = {
  'equipamentos-leves':{label:'Equipamentos leves',cpl:15,seg:'ferramentas',ticket:800},
  'plataformas':{label:'Plataformas elevatórias',cpl:100,seg:'maquinas-pesadas',ticket:4500},
  'linha-amarela':{label:'Linha amarela e terraplenagem',cpl:300,seg:'maquinas-pesadas',ticket:8000},
  'gerador':{label:'Gerador',cpl:80,seg:'compressores',ticket:3000},
  'empilhadeira':{label:'Empilhadeira',cpl:60,seg:'maquinas-pesadas',ticket:3500},
  'cacamba':{label:'Caçamba de entulho',cpl:15,seg:'geral',ticket:600},
  'brinquedos':{label:'Brinquedos',cpl:10,seg:'geral',ticket:500},
  'munck':{label:'Caminhão munck',cpl:0,seg:'maquinas-pesadas',ticket:5000},
  'container':{label:'Container',cpl:20,seg:'containers',ticket:2000}
};

// ═══════════════════════════════════════════
// MAPA DE ENTREGÁVEIS
// ═══════════════════════════════════════════
const mapaEntregaveis = [
  {
    id:'landing-page', entregavel:'Landing Page / Otimização de Site',
    urgencia:4, planos:['start','turbo','avanca'],
    ativadores:[{aba:'presencaDigital',problema:'Não tenho site, ou meu site é fraco / desatualizado'}],
    dor:'Você está investindo em tráfego, mas o visitante chega e some porque não tem uma página feita para converter.',
    tituloFn:()=>'SEM UMA PÁGINA QUE CONVERTE, TODO ANÚNCIO É DESPERDÍCIO.',
    corpoFn:(d)=>`A ${d.empresa} vai ter uma Landing Page construída especificamente para locação de ${d.catLabels.join(', ').toLowerCase()} em ${d.cidade}. Cada palavra, cada botão e cada foto foram pensados para transformar visitante em pedido de orçamento — não em bounce.`,
    tagResolve:'site fraco ou inexistente',
    resumo:'Página otimizada para converter visitantes em orçamentos.'
  },
  {
    id:'trafego-pago', entregavel:'Tráfego Pago',
    urgencia:2, planos:['start'],
    ativadores:[
      {aba:'geracaoDemanda',problema:'Minha locadora depende principalmente de indicação para conseguir clientes'},
      {aba:'geracaoDemanda',problema:'Tenho semanas com muitos orçamentos e semanas sem nenhum'}
    ],
    dor:'Indicação é imprevisível. Sem tráfego ativo, não há demanda constante.',
    tituloFn:()=>'CHEGA DE SEMANA BOA E SEMANA MORTA.',
    corpoFn:(d)=>`A ${d.empresa} vai ter um fluxo previsível de orçamentos todo mês — não porque a sorte de alguém te indicou, mas porque a ODuo vai colocar sua locadora na frente de quem está pesquisando agora por ${d.catLabels.join(', ').toLowerCase()} em ${d.cidade}.`,
    tagResolve:'dependência de indicação',
    resumo:'Anúncios no Google ou Meta para gerar demanda previsível.'
  },
  {
    id:'gmn', entregavel:'Google Meu Negócio',
    urgencia:4, planos:['start','turbo','avanca'],
    ativadores:[
      {aba:'presencaDigital',problema:'Meu perfil no Google Meu Negócio não está completo ou não existe'},
      {aba:'presencaDigital',problema:'Meus concorrentes aparecem antes de mim no Google'}
    ],
    dor:'Quem pesquisa pelo seu equipamento no Google encontra o concorrente primeiro.',
    tituloFn:()=>'SEU CONCORRENTE ESTÁ APARECENDO NO LUGAR QUE DEVERIA SER SEU.',
    corpoFn:(d)=>`O Google Meu Negócio bem configurado é a fonte de lead mais barata que existe — e a ${d.empresa} não está aproveitando. A ODuo implementa e otimiza o perfil para que quando alguém pesquisar ${d.catLabels.join(', ').toLowerCase()} em ${d.cidade}, a primeira locadora que apareça seja você.`,
    tagResolve:'concorrente aparece antes no Google',
    resumo:'Perfil otimizado para aparecer no topo das buscas locais.'
  },
  {
    id:'ia-atendimento', entregavel:'IA de Atendimento',
    urgencia:1, planos:['start','turbo'],
    ativadores:[
      {aba:'atendimento',problema:'Demoro para responder leads, especialmente fora do horário comercial'},
      {aba:'atendimento',problema:'Perco clientes porque o concorrente respondeu antes'},
      {aba:'atendimento',problema:'Muitos leads somem depois do primeiro contato'}
    ],
    dor:'Lead chega às 22h, no fim de semana — e ninguém responde. Velocidade de resposta é critério de escolha.',
    tituloFn:()=>'O CLIENTE QUE ESPEROU 4 HORAS JÁ FECHOU COM O CONCORRENTE.',
    corpoFn:(d)=>`A ODuo implementa uma IA de atendimento que responde o lead da ${d.empresa} em menos de 2 minutos — às 22h de sábado, no feriado, enquanto você está no pátio. Ela qualifica, responde dúvidas e entrega no seu WhatsApp apenas leads prontos para fechar.`,
    tagResolve:'leads perdidos por demora na resposta',
    resumo:'IA que responde leads 24h em menos de 2 minutos.'
  },
  {
    id:'solucoes-comerciais', entregavel:'Soluções Comerciais para Locadores',
    urgencia:3, planos:['start','turbo','avanca'],
    ativadores:[
      {aba:'processoComercial',problema:'Mando orçamento e o cliente some — não faço follow-up organizado'},
      {aba:'processoComercial',problema:'Meu vendedor (ou eu mesmo) não tem um script claro para fechar'},
      {aba:'processoComercial',problema:'Perco locações por falta de processo, não por falta de interesse do cliente'}
    ],
    dor:'O orçamento enviado que nunca fecha não é problema de mercado — é falta de método.',
    tituloFn:()=>'VOCÊ NÃO ESTÁ PERDENDO PARA O CONCORRENTE. ESTÁ PERDENDO PARA A FALTA DE PROCESSO.',
    corpoFn:(d)=>`A ODuo entrega scripts de venda, playbook de follow-up e método de fechamento testado em +500 locadoras. Quando o vendedor da ${d.empresa} mandar um orçamento, ele vai saber exatamente o que falar, quando ligar de volta e como transformar 'vou pensar' em contrato assinado.`,
    tagResolve:'falta de processo de follow-up e fechamento',
    resumo:'Scripts, playbook e método de fechamento validados em +500 locadoras.'
  },
  {
    id:'raio-x', entregavel:'Raio-X de Conversões',
    urgencia:5, planos:['start','turbo','avanca'],
    ativadores:[
      {aba:'visibilidadeNumeros',problema:'Não sei onde estou perdendo leads no meu funil'},
      {aba:'visibilidadeNumeros',problema:'Não consigo rastrear de onde vem cada cliente que fecha comigo'}
    ],
    dor:'Sem rastreamento do clique até o contrato fechado, qualquer decisão é chute.',
    tituloFn:()=>'VOCÊ NÃO SABE ONDE ESTÁ PERDENDO DINHEIRO. MAS A GENTE SABE.',
    corpoFn:(d)=>`O Raio-X de Conversões monitora cada lead da ${d.empresa} do primeiro clique até o contrato fechado. Você vai saber exatamente: quantos leads chegaram, quantos viraram orçamento, quantos fecharam — e onde estão vazando.`,
    tagResolve:'falta de rastreabilidade do funil',
    resumo:'Monitoramento do clique ao contrato — sem ponto cego.'
  },
  {
    id:'ia-especialista', entregavel:'IA Especialista da ODuo',
    urgencia:5, planos:['start','turbo','avanca'],
    ativadores:[
      {aba:'visibilidadeNumeros',problema:'Não tenho clareza sobre qual equipamento tem mais demanda'},
      {aba:'visibilidadeNumeros',problema:'Não sei se meu desempenho é bom ou ruim comparado ao mercado'}
    ],
    dor:'O locador não tem benchmark. Fica tomando decisão no escuro.',
    tituloFn:()=>'SUA LOCADORA COMPARADA COM +500 OPERAÇÕES DO MESMO SETOR.',
    corpoFn:(d)=>`A IA Especialista da ODuo cruza os dados da ${d.empresa} com o histórico de +500 locadoras para revelar: qual equipamento tem mais demanda reprimida em ${d.cidade}, qual a sazonalidade esperada para ${d.catLabels.join(', ').toLowerCase()}, e onde estão as oportunidades que você ainda não está aproveitando.`,
    tagResolve:'sem benchmark de mercado',
    resumo:'IA que compara sua operação com +500 locadoras do setor.'
  },
  {
    id:'relatorio-semanal', entregavel:'Inteligência ODuo (Relatório Semanal)',
    urgencia:5, planos:['start','turbo','avanca'], universal:true,
    ativadores:[
      {aba:'visibilidadeNumeros',problema:'Não sei onde estou perdendo leads no meu funil'}
    ],
    dor:'Falta de acompanhamento contínuo. O dono não transforma dado em ação.',
    tituloFn:()=>'TODO DOMINGO À NOITE, VOCÊ SABE EXATAMENTE O QUE FAZER NA SEMANA.',
    corpoFn:(d)=>`Toda semana a ${d.empresa} recebe um relatório com diagnóstico, gargalos identificados e plano de ação concreto. Não é um PDF com gráfico bonito — é uma instrução clara do que ajustar para a semana render mais.`,
    tagResolve:'falta de acompanhamento contínuo',
    resumo:'Relatório semanal com diagnóstico e plano de ação concreto.'
  },
  {
    id:'trafego-omni', entregavel:'Tráfego Pago Omnichannel (TurboLoc)',
    urgencia:2, planos:['turbo','avanca'],
    ativadores:[
      {aba:'geracaoDemanda',problema:'Minha locadora depende principalmente de indicação para conseguir clientes'},
      {aba:'geracaoDemanda',problema:'Tenho semanas com muitos orçamentos e semanas sem nenhum'}
    ],
    dor:'Depender de uma só fonte de leads é risco. Queda no Google deixa a locadora sem demanda.',
    tituloFn:()=>'QUANDO O GOOGLE OSCILA, INSTAGRAM E FACEBOOK SEGURAM O VOLUME.',
    corpoFn:(d)=>`No TurboLoc, a ${d.empresa} opera em 3 canais ao mesmo tempo: Google para quem já está pesquisando, Instagram e Facebook para quem ainda vai pesquisar. Se um canal oscila, os outros dois garantem que os orçamentos continuem chegando.`,
    tagResolve:'dependência de um só canal',
    resumo:'Google + Instagram + Facebook simultâneos — 3 fontes de leads.'
  },
  {
    id:'conteudo-4x', entregavel:'Conteúdo (4 publicações/mês — TurboLoc)',
    urgencia:4, planos:['turbo'],
    ativadores:[
      {aba:'presencaDigital',problema:'Minhas redes sociais ficam paradas ou são irregulares'}
    ],
    dor:'A locadora é invisível para quem ainda não está pesquisando.',
    tituloFn:()=>"SUAS REDES SOCIAIS PARADAS DIZEM: 'ESSA EMPRESA É AMADORA.'",
    corpoFn:(d)=>`4 publicações mensais produzidas pela ODuo para a ${d.empresa}: fotos, vídeos e textos criados para gerar reconhecimento de marca em ${d.cidade}. O cliente que vê sua locadora nas redes hoje pode precisar de ${d.catLabels.join(', ').toLowerCase()} daqui 2 semanas — e vai lembrar de você.`,
    tagResolve:'redes sociais paradas',
    resumo:'4 publicações/mês com foto e vídeo profissionais.'
  },
  {
    id:'site-seo', entregavel:'Site + SEO por Equipamento (Avança Loc)',
    urgencia:4, planos:['avanca'],
    ativadores:[
      {aba:'presencaDigital',problema:'Meus concorrentes aparecem antes de mim no Google'},
      {aba:'presencaDigital',problema:'Não faço anúncios pagos (Google, Instagram, Facebook)'}
    ],
    dor:'Tráfego pago para quando o investimento para. SEO resolve o médio e longo prazo.',
    tituloFn:()=>'TRÁFEGO PAGO VOCÊ ALUGA. SEO VOCÊ CONSTRÓI — E NINGUÉM TOMA.',
    corpoFn:(d)=>`No Avança Loc, a ${d.empresa} recebe um site com uma página dedicada para cada equipamento — otimizada para aparecer no Google quando alguém pesquisar locação de ${d.catLabels.join(', ').toLowerCase()} em ${d.cidade} sem que você pague por aquele clique. É o ativo digital que trabalha por você depois que os anúncios dormem.`,
    tagResolve:'dependência de tráfego pago',
    resumo:'Site completo com SEO por equipamento — leads orgânicos.'
  },
  {
    id:'linkedin-ads', entregavel:'LinkedIn ADS (Avança Loc)',
    urgencia:6, planos:['avanca'],
    ativadores:[
      {aba:'escala',problema:'Quero atender mais empresas e construtoras, não só pessoa física'}
    ],
    dor:'Locadoras B2B não são alcançadas por Google e Instagram. LinkedIn chega nos decisores.',
    tituloFn:()=>'CONSTRUTORAS NÃO ESTÃO NO INSTAGRAM. ESTÃO NO LINKEDIN.',
    corpoFn:(d)=>`Se a ${d.empresa} quer fechar contrato com construtoras, empreiteiros e gestores de obras em ${d.cidade}, o LinkedIn ADS incluído no Avança Loc chega diretamente no decisor de compra — o engenheiro, o gerente de suprimentos, o sócio da construtora. Não precisa esperar eles te encontrarem.`,
    tagResolve:'querer atingir público B2B',
    resumo:'Anúncios que chegam direto no decisor de construtoras e empresas.'
  },
  {
    id:'conteudo-8x', entregavel:'Conteúdo 8x (Avança Loc)',
    urgencia:6, planos:['avanca'],
    ativadores:[
      {aba:'escala',problema:'Já tenho demanda, mas quero ser referência na minha região'}
    ],
    dor:'4 posts não constroem autoridade no ritmo necessário para escala.',
    tituloFn:()=>'REFERÊNCIA NÃO SE PROCLAMA. SE CONSTRÓI POST A POST.',
    corpoFn:(d)=>`8 publicações mensais para a ${d.empresa} no Avança Loc — o dobro do ritmo do TurboLoc. Conteúdo educativo, cases de uso, bastidores da operação e posicionamento de marca. Em 6 meses, quando alguém em ${d.cidade} pensar em ${d.catLabels.join(', ').toLowerCase()}, vai pensar em você primeiro.`,
    tagResolve:'querer ser referência regional',
    resumo:'8 publicações/mês para construir autoridade e dominar a região.'
  },
  {
    id:'ia-prospeccao', entregavel:'IA Prospecção Ativa (Avança Loc)',
    urgencia:6, planos:['avanca'],
    ativadores:[
      {aba:'escala',problema:'Tenho equipamento parado que poderia estar gerando receita'},
      {aba:'escala',problema:'Quero crescer mas não sei por onde começar'}
    ],
    dor:'Nos outros planos, a IA só responde quem chega. No Avança, ela vai atrás.',
    tituloFn:()=>'EQUIPAMENTO PARADO NO PÁTIO É DINHEIRO PARADO NA CONTA.',
    corpoFn:(d)=>`A IA de Prospecção Ativa do Avança Loc não espera o cliente chegar — ela vai atrás. Identifica leads frios, reengaja quem pediu orçamento e não fechou, e mantém a ${d.empresa} na mente do cliente até ele estar pronto para assinar. Seu pátio cheio de máquinas vira lista de oportunidades.`,
    tagResolve:'equipamento parado no pátio',
    resumo:'IA que prospecta ativamente e reengaja leads frios.'
  }
];

// Urgency order labels for diagnostic grouping
const ABA_LABELS = {
  atendimento:'Atendimento e Velocidade de Resposta',
  geracaoDemanda:'Geração de Demanda',
  processoComercial:'Processo Comercial',
  presencaDigital:'Presença Digital',
  visibilidadeNumeros:'Visibilidade dos Números',
  escala:'Escala e Público-Alvo'
};
const ABA_ICONS = {
  atendimento:'⚡', geracaoDemanda:'📡', processoComercial:'🎯',
  presencaDigital:'🌐', visibilidadeNumeros:'📊', escala:'🚀'
};
const ABA_URGENCY_ORDER = ['atendimento','geracaoDemanda','processoComercial','presencaDigital','visibilidadeNumeros','escala'];

// ═══════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════
let D = {};
let currentSection = 0;
let projChartInst = null;
let TOTAL_SECTIONS = 9;

// ═══════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════
function fmt(n){ return 'R$'+Math.round(n).toLocaleString('pt-BR') }
function fmtK(n){ return n>=1000?'R$'+Math.round(n/1000).toLocaleString('pt-BR')+'k':fmt(n) }
function countUp(el,target,duration=1200,prefix='R$',suffix=''){
  const start=Date.now(),startVal=0;
  const tick=()=>{
    const elapsed=Date.now()-start,progress=Math.min(elapsed/duration,1);
    const ease=1-Math.pow(1-progress,3);
    el.textContent=prefix+Math.round(startVal+(target-startVal)*ease).toLocaleString('pt-BR')+suffix;
    if(progress<1)requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ═══════════════════════════════════════════
// LANDING → SETUP TRANSITION
// ═══════════════════════════════════════════
function goToSetup(){
  const landing=document.getElementById('landing');
  landing.classList.add('hidden');
  setTimeout(()=>{landing.style.display='none';document.getElementById('setup').style.display='flex';},600);
}

// ═══════════════════════════════════════════
// WIZARD NAVIGATION (13 steps, step 12 conditional)
// ═══════════════════════════════════════════
let wizCurrent=1;
let wizTriedMarketing=false; // step 11 answer

// Ordered step sequence — step 12 is conditionally included
function wizGetSteps(){
  const steps=[1,2,3,4,5,6,7,8,9,10,11];
  if(wizTriedMarketing) steps.push(12);
  steps.push(13,14,15,16,17,18);
  return steps;
}
function wizEffectiveTotal(){ return wizGetSteps().length; }
function wizLastStep(){ const s=wizGetSteps(); return s[s.length-1]; }
function wizStepIndex(step){ return wizGetSteps().indexOf(step); }
function wizNextStep(step){ const s=wizGetSteps(),i=s.indexOf(step); return i<s.length-1?s[i+1]:null; }
function wizPrevStep(step){ const s=wizGetSteps(),i=s.indexOf(step); return i>0?s[i-1]:null; }

function wizGoTo(step){
  const steps=wizGetSteps();
  if(!steps.includes(step)) return;
  const curr=document.querySelector('.wiz-step.active');
  const next=document.querySelector(`.wiz-step[data-step="${step}"]`);
  if(!next) return;
  if(curr){curr.classList.add('fade-out');setTimeout(()=>curr.classList.remove('active','fade-out'),200);}
  setTimeout(()=>{
    next.classList.add('active');
    const inp=next.querySelector('.wiz-input');
    if(inp) setTimeout(()=>inp.focus(),50);
  },220);
  wizCurrent=step;
  wizUpdateUI();
}

function wizUpdateUI(){
  const total=wizEffectiveTotal();
  const idx=wizStepIndex(wizCurrent);
  const displayNum=idx+1;
  const pct=Math.round((idx/total)*100);

  // Update all step number badges
  wizGetSteps().forEach((step,i)=>{
    const el=document.getElementById('wiz-num-'+step);
    if(el) el.textContent=String(i+1).padStart(2,'0')+' /'+String(total).padStart(2,'0');
  });

  document.getElementById('wiz-prog-step').textContent=`Passo ${displayNum} de ${total}`;
  document.getElementById('wiz-prog-pct').textContent=`${pct}% concluído`;
  document.getElementById('wiz-prog-fill').style.width=pct+'%';

  document.getElementById('wiz-back').style.visibility=idx>0?'visible':'hidden';

  const btn=document.getElementById('wiz-next');
  const isLast=wizCurrent===wizLastStep();
  if(isLast){
    btn.textContent='GERAR APRESENTAÇÃO PERSONALIZADA →';
    btn.classList.add('final');
  } else {
    btn.textContent='CONTINUAR →';
    btn.classList.remove('final');
  }

  const stepEl=document.querySelector(`.wiz-step[data-step="${wizCurrent}"]`);
  const isAuto=stepEl&&stepEl.dataset.auto==='true';
  document.getElementById('wiz-nav-right').style.display=isAuto?'none':'flex';
}

function wizValidate(){
  let el,val,a,b;
  switch(wizCurrent){
    case 1:
      el=document.getElementById('inp-empresa');
      if(!el.value.trim()){wizShakeField(el);return false;}
      return true;
    case 2:
      el=document.getElementById('inp-nome');
      if(!el.value.trim()){wizShakeField(el);return false;}
      return true;
    case 3:
      el=document.getElementById('inp-cidade');
      if(!el.value.trim()){wizShakeField(el);return false;}
      return true;
    case 4:
      el=document.getElementById('inp-fat');
      val=el.value.replace(/\D/g,'');
      if(!val||parseInt(val)<=0){wizShakeField(el);return false;}
      return true;
    case 5:
      el=document.getElementById('inp-meta');
      val=el.value.replace(/\D/g,'');
      const fat=parseInt(document.getElementById('inp-fat').value.replace(/\D/g,''))||0;
      if(!val||parseInt(val)<=fat){
        wizShakeField(el);
        document.getElementById('wiz-err-meta').style.display='block';
        setTimeout(()=>document.getElementById('wiz-err-meta').style.display='none',2000);
        return false;
      }
      return true;
    case 6:
      if(!document.querySelector('.cat-check input:checked')){
        document.getElementById('cat-grid').classList.add('shake');
        setTimeout(()=>document.getElementById('cat-grid').classList.remove('shake'),300);
        return false;
      }
      return true;
    case 7: return !!document.getElementById('inp-tempo').value;
    case 8:
      a=parseInt(document.getElementById('inp-locado').value)||0;
      b=parseInt(document.getElementById('inp-ocioso').value)||0;
      if(a<0||a>100||b<0||b>100||a+b!==100){
        wizShakeField(document.getElementById('inp-locado'));
        wizShakeField(document.getElementById('inp-ocioso'));
        document.getElementById('wiz-err-frota').style.display='block';
        setTimeout(()=>document.getElementById('wiz-err-frota').style.display='none',2000);
        return false;
      }
      return true;
    case 9: return !!document.getElementById('inp-mkt').value;
    case 10: return !!document.getElementById('inp-fonte').value;
    case 11: return true; // handled by pill auto-advance
    case 12: return true; // handled by pill auto-advance
    case 13: return true; // optional per category
    case 14: return true;
    case 15: return true;
    case 16: return true;
    case 17: return true;
    case 18:
      if(!document.querySelector('.prob-item input:checked')){
        const panel=document.querySelector('.wiz-step[data-step="18"] .prob-panel-inline');
        if(panel){panel.classList.add('shake');setTimeout(()=>panel.classList.remove('shake'),300);}
        return false;
      }
      return true;
  }
  return true;
}

function wizShakeField(el){
  el.classList.add('shake','error');
  setTimeout(()=>el.classList.remove('shake'),300);
  setTimeout(()=>el.classList.remove('error'),1500);
}

function wizNext(){
  if(!wizValidate()) return;
  if(wizCurrent===wizLastStep()){ generate(); return; }
  const next=wizNextStep(wizCurrent);
  if(next) wizGoTo(next);
}

function wizBack(){
  const prev=wizPrevStep(wizCurrent);
  if(prev) wizGoTo(prev);
}

// ═══════════════════════════════════════════
// UI INIT
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded',()=>{
  // Category checkboxes
  document.querySelectorAll('.cat-check input[type=checkbox]').forEach(cb=>{
    cb.addEventListener('change',()=>cb.closest('.cat-check').classList.toggle('checked',cb.checked));
  });

  // Problem tabs
  document.querySelectorAll('.prob-tab').forEach(tab=>{
    tab.addEventListener('click',()=>{
      document.querySelectorAll('.prob-tab').forEach(t=>t.classList.remove('active'));
      document.querySelectorAll('.prob-panel').forEach(p=>p.classList.remove('active'));
      tab.classList.add('active');
      const panel=document.querySelector(`.prob-panel[data-panel="${tab.dataset.tab}"]`);
      if(panel)panel.classList.add('active');
    });
  });

  // Problem items
  document.querySelectorAll('.prob-item input[type=checkbox]').forEach(cb=>{
    cb.addEventListener('change',()=>{
      cb.closest('.prob-item').classList.toggle('checked',cb.checked);
      updateProbTabIndicators();
    });
  });

  // Auto-fill ocioso when locado changes
  document.getElementById('inp-locado').addEventListener('input',function(){
    const v=parseInt(this.value);
    if(!isNaN(v)&&v>=0&&v<=100) document.getElementById('inp-ocioso').value=100-v;
  });

  // Helper: pill auto-advance
  function setupPills(containerId,hiddenId,autoAdvance){
    document.querySelectorAll(`#${containerId} .pill-btn`).forEach(btn=>{
      btn.addEventListener('click',()=>{
        document.querySelectorAll(`#${containerId} .pill-btn`).forEach(b=>b.classList.remove('selected'));
        btn.classList.add('selected');
        if(hiddenId) document.getElementById(hiddenId).value=btn.dataset.value;
        if(autoAdvance){
          document.getElementById('wiz-nav-right').style.display='flex';
          setTimeout(()=>wizNext(),300);
        }
      });
    });
  }

  setupPills('pill-tempo','inp-tempo',true);
  setupPills('pill-fonte','inp-fonte',true);
  setupPills('pill-mkt','inp-mkt',true);

  // Step 11 — Tried marketing (yes/no) with conditional step 12
  document.querySelectorAll('#pill-mkt-tried .pill-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('#pill-mkt-tried .pill-btn').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      wizTriedMarketing=(btn.dataset.value==='sim');
      if(!wizTriedMarketing){
        document.getElementById('inp-mkt-hist').value='nao';
      }
      document.getElementById('wiz-nav-right').style.display='flex';
      setTimeout(()=>wizNext(),300);
    });
  });

  // Step 12 — Marketing result
  document.querySelectorAll('#pill-mkt-result .pill-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('#pill-mkt-result .pill-btn').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      document.getElementById('inp-mkt-hist').value=btn.dataset.hist;
      document.getElementById('inp-mkt-resultado').value=btn.dataset.value;
      document.getElementById('wiz-nav-right').style.display='flex';
      setTimeout(()=>wizNext(),300);
    });
  });

  // Enter key
  document.addEventListener('keydown',e=>{
    if(document.getElementById('setup').style.display==='none') return;
    if(document.getElementById('presentation').style.display==='block') return;
    if(e.key==='Enter'){e.preventDefault();wizNext();}
  });

  wizUpdateUI();
});

function updateProbTabIndicators(){
  document.querySelectorAll('.prob-tab').forEach(tab=>{
    const panel=document.querySelector(`.prob-panel[data-panel="${tab.dataset.tab}"]`);
    if(panel) tab.classList.toggle('has-items',!!panel.querySelector('input:checked'));
  });
}

// ═══════════════════════════════════════════
// COLLECT DATA
// ═══════════════════════════════════════════
function getSelectedCategories(){
  const cats=[];
  document.querySelectorAll('.cat-check input:checked').forEach(cb=>cats.push(cb.closest('.cat-check').dataset.cat));
  return cats;
}
function calcCPLMedio(cats){
  const valid=cats.filter(c=>CAT_DATA[c]&&CAT_DATA[c].cpl>0);
  if(!valid.length) return 15;
  return Math.round(valid.reduce((a,c)=>a+CAT_DATA[c].cpl,0)/valid.length);
}
function calcTicketMedio(cats){
  const valid=cats.filter(c=>CAT_DATA[c]&&CAT_DATA[c].ticket>0);
  if(!valid.length) return 2000;
  return Math.round(valid.reduce((a,c)=>a+CAT_DATA[c].ticket,0)/valid.length);
}
function getPrimarySeg(cats){
  if(!cats.length) return 'geral';
  const counts={};
  cats.forEach(c=>{const s=CAT_DATA[c]?CAT_DATA[c].seg:'geral';counts[s]=(counts[s]||0)+1;});
  let max='geral',mc=0;
  for(const[s,n]of Object.entries(counts)) if(n>mc){mc=n;max=s;}
  return max;
}
function getProblemasIdentificados(){
  const p={geracaoDemanda:[],presencaDigital:[],atendimento:[],processoComercial:[],visibilidadeNumeros:[],escala:[]};
  Object.keys(p).forEach(k=>{
    const panel=document.querySelector(`.prob-panel-inline[data-panel="${k}"]`)||document.querySelector(`.prob-panel[data-panel="${k}"]`);
    if(panel) panel.querySelectorAll('input:checked').forEach(cb=>p[k].push(cb.value));
  });
  return p;
}

// ═══════════════════════════════════════════
// PLAN RECOMMENDATION (problem-based)
// ═══════════════════════════════════════════
function determinarPlanoRecomendado(d){
  // Critério principal: faturamento
  if(d.fat<=40000)
    return {plan:PLANS[0],justificativa:`Para a fase atual da ${d.empresa} com faturamento de ${fmt(d.fat)}/mês, o Start Loc entrega o essencial para criar demanda previsível sem investimento excessivo.`};
  if(d.fat<=90000)
    return {plan:PLANS[1],justificativa:`Com faturamento de ${fmt(d.fat)}/mês, o Turbo Loc entrega o omnichannel que acelera resultados — Google, Facebook e Instagram ao mesmo tempo.`};
  return {plan:PLANS[2],justificativa:`Com ${fmt(d.fat)}/mês, o Avança Loc escala sua operação com SEO por equipamento, LinkedIn ADS, prospecção ativa e presença total em todos os canais.`};
}

// ═══════════════════════════════════════════
// GERAR APRESENTAÇÃO (problema → entregável)
// ═══════════════════════════════════════════
function gerarApresentacao(d){
  const planId=d.plan.id;
  const anyMarked=Object.values(d.problemasIdentificados).some(a=>a.length>0);
  const secoesAtivadas=[];
  const secoesNaoAtivadas=[];

  mapaEntregaveis.forEach(ent=>{
    // Check if in this plan
    if(!ent.planos.includes(planId)) return;

    // Check activation
    let isAtivado=false;
    const matched=[];
    ent.ativadores.forEach(a=>{
      if((d.problemasIdentificados[a.aba]||[]).includes(a.problema)){
        isAtivado=true;
        matched.push(a.problema);
      }
    });
    // Universal entregável: activated if any problem is marked
    if(ent.universal && anyMarked) isAtivado=true;

    const secao={
      titulo:ent.tituloFn(d),
      corpo:ent.corpoFn(d),
      tagResolve:matched.length>0?'Resolve: '+ent.tagResolve:'',
      entregavel:ent.entregavel,
      plano:d.plan.name,
      ativadoPorDor:isAtivado,
      ordemUrgencia:ent.urgencia,
      dor:ent.dor,
      resumo:ent.resumo
    };

    if(isAtivado) secoesAtivadas.push(secao);
    else secoesNaoAtivadas.push(secao);
  });

  secoesAtivadas.sort((a,b)=>a.ordemUrgencia-b.ordemUrgencia);
  return {secoesAtivadas, secoesNaoAtivadas};
}

// ═══════════════════════════════════════════
// GENERATE
// ═══════════════════════════════════════════
function generate(){try{
  const empresa=document.getElementById('inp-empresa').value.trim();
  const nome=document.getElementById('inp-nome').value.trim();
  const fatRaw=document.getElementById('inp-fat').value.replace(/\D/g,'');
  const metaRaw=document.getElementById('inp-meta').value.replace(/\D/g,'');
  const cidade=document.getElementById('inp-cidade').value.trim();
  const mktRaw=document.getElementById('inp-mkt').value.replace(/\D/g,'');
  const mktHist=document.getElementById('inp-mkt-hist').value;
  const mktResultado=document.getElementById('inp-mkt-resultado').value;
  const fonte=document.getElementById('inp-fonte').value;
  const tempo=document.getElementById('inp-tempo').value;
  const locadoRaw=document.getElementById('inp-locado').value.replace(/\D/g,'');
  const ociosoRaw=document.getElementById('inp-ocioso').value.replace(/\D/g,'');
  const categoriasSelecionadas=getSelectedCategories();
  const cplMedio=calcCPLMedio(categoriasSelecionadas);
  const seg=getPrimarySeg(categoriasSelecionadas);
  const problemasIdentificados=getProblemasIdentificados();

  if(!empresa||!fatRaw||!categoriasSelecionadas.length){
    alert('Preencha pelo menos: nome da empresa, faturamento e selecione ao menos uma categoria.');
    return;
  }

  const catLabels=categoriasSelecionadas.map(c=>CAT_DATA[c]?CAT_DATA[c].label:c);

  D={
    empresa,nome:nome||empresa,
    fat:parseInt(fatRaw)||0,meta:parseInt(metaRaw)||0,
    cidade:cidade||'sua região',
    seg,segLabel:SEG_LABELS[seg]||seg,
    mkt:parseInt(mktRaw)||0,mktHist:mktHist||'nao',mktResultado:mktResultado||'',
    fonte:fonte||'nenhuma',tempo:tempo||'',
    locado:parseInt(locadoRaw)||0,ocioso:parseInt(ociosoRaw)||0,
    categoriasSelecionadas,catLabels,cplMedio,
    ticketMedio:calcTicketMedio(categoriasSelecionadas),
    problemasIdentificados
  };

  D.growth=SEG_GROWTH[seg]||0.6;
  D.potencial=Math.round(D.fat*(1+D.growth));
  D.gap=D.potencial-D.fat;
  D.ticket=D.ticketMedio;
  D.cases=(SEG_MAP[seg]||['fl','rg']).map(k=>CASES[k]).filter(Boolean);

  // Plan recommendation based on problems
  const rec=determinarPlanoRecomendado(D);
  D.plan=rec.plan;
  D.planJustificativa=rec.justificativa;

  // Generate deliverable sections
  D.secoes=gerarApresentacao(D);

  document.getElementById('cpl-input').value=cplMedio;
  document.getElementById('cpl-display').textContent='R$'+cplMedio;

  // Build everything in memory while loading plays
  buildPresentation();

  // Start loading sequence
  startLoadingScreen();
}catch(e){console.error('GENERATE ERROR:',e);alert('Erro ao gerar: '+e.message);}}

// ═══════════════════════════════════════════
// LOADING SCREEN (30s)
// ═══════════════════════════════════════════
const LOAD_PHASES=[
  {pct:0,  text:()=>`Analisando o perfil da ${D.empresa}...`},
  {pct:15, text:()=>`Cruzando dados com +500 locadoras do setor...`},
  {pct:30, text:()=>`Identificando demanda por ${D.catLabels.join(', ').toLowerCase()} em ${D.cidade}...`},
  {pct:45, text:()=>`Calculando projeção de crescimento...`},
  {pct:60, text:()=>`Selecionando os cases mais próximos do seu perfil...`},
  {pct:75, text:()=>`Montando o plano personalizado...`},
  {pct:90, text:()=>`Diagnóstico pronto. Preparando sua apresentação...`}
];

function startLoadingScreen(){
  const loadEl=document.getElementById('loading');
  const setupEl=document.getElementById('setup');
  const barFill=document.getElementById('load-bar-fill');
  const excavator=document.getElementById('excavator');
  const pctEl=document.getElementById('load-pct');
  const statusEl=document.getElementById('load-status');

  // Set loading content
  document.getElementById('load-title').textContent=`PREPARANDO O DIAGNÓSTICO DA ${D.empresa.toUpperCase()}`;
  document.getElementById('load-subtitle').textContent=`${D.cidade} · ${D.catLabels.join(', ')}`;
  statusEl.textContent=LOAD_PHASES[0].text();

  // Fade out setup
  setupEl.classList.add('hidden');
  setTimeout(()=>{
    setupEl.style.display='none';
    loadEl.style.display='flex';
    requestAnimationFrame(()=>loadEl.classList.add('visible'));
  },400);

  // Progress: 30s = 30000ms, tick every 100ms = 300 ticks
  let tick=0;
  const totalTicks=300;
  let currentPhase=0;

  const interval=setInterval(()=>{
    tick++;
    const pct=Math.min(Math.round((tick/totalTicks)*100),100);

    // Update bar
    barFill.style.width=pct+'%';
    excavator.style.left=pct+'%';
    pctEl.textContent=pct+'%';

    // Update status text at phase thresholds
    for(let i=LOAD_PHASES.length-1;i>=0;i--){
      if(pct>=LOAD_PHASES[i].pct&&i>currentPhase){
        currentPhase=i;
        // Fade out status text, change, fade in
        statusEl.classList.add('fade');
        setTimeout(()=>{
          statusEl.textContent=LOAD_PHASES[i].text();
          statusEl.classList.remove('fade');
        },200);
        break;
      }
    }

    if(tick>=totalTicks){
      clearInterval(interval);
      // Wait 800ms then transition to presentation
      setTimeout(()=>{
        loadEl.classList.remove('visible');
        loadEl.classList.add('fade-out');
        setTimeout(()=>{
          loadEl.style.display='none';
          loadEl.classList.remove('fade-out');
          showPresentationAfterLoad();
        },600);
      },800);
    }
  },100);
}

function showPresentationAfterLoad(){
  document.getElementById('presentation').style.display='block';
  TOTAL_SECTIONS=document.querySelectorAll('.section').length;
  buildNavDots();
  showSection(0);
}

// ═══════════════════════════════════════════
// BUILD PRESENTATION
// ═══════════════════════════════════════════
function buildPresentation(){
  try{
    buildS1();buildS2();buildCases();buildS3();buildMetodo();buildCusto();buildSolucao();buildS4ROI();buildS5Plano();buildS6Proj();buildS8Close();buildDiagCompleto();
  }catch(e){console.error('BUILD ERROR:',e);}
}

function buildS1(){
  document.getElementById('s1-empresa').textContent=D.empresa.toUpperCase();
  document.getElementById('s1-sub').textContent=
    D.catLabels.join(', ')+' · '+D.cidade+' · Diagnóstico de Crescimento';
  document.getElementById('s1-meta').innerHTML=`
    <div class="s1-meta-item"><div class="num" style="font-size:28px;font-weight:700;color:var(--white)">${fmt(D.fat)}</div><div class="label">Faturamento atual</div></div>
    <div style="color:var(--border);font-size:32px">|</div>
    <div class="s1-meta-item"><div class="num" style="font-size:28px;font-weight:700;color:var(--green)">${D.meta>D.fat?fmt(D.meta):fmt(D.potencial)}</div><div class="label">${D.meta>D.fat?'Sua meta':'Potencial em 6 meses'}</div></div>
    <div style="color:var(--border);font-size:32px">|</div>
    <div class="s1-meta-item"><div class="num" style="font-size:28px;font-weight:700;color:var(--accent)">+${D.meta>D.fat?Math.round(((D.meta-D.fat)/D.fat)*100):Math.round(D.growth*100)}%</div><div class="label">${D.meta>D.fat?'Seu crescimento esperado':'Crescimento médio'}</div></div>
  `;
}

// Cases per category for sublabel
const CAT_CASES={
  'equipamentos-leves':3,'plataformas':2,'linha-amarela':4,'gerador':2,
  'empilhadeira':2,'cacamba':1,'brinquedos':1,'munck':1,'container':2
};
const TEMPO_DISPLAY={
  'menos1':'Menos de 1 ano','1a3':'1 a 3 anos','3a5':'3 a 5 anos',
  '5a10':'5 a 10 anos','10a20':'10 a 20 anos','20a30':'20 a 30 anos','mais30':'Mais de 30 anos'
};

function gerarContextoDiagnostico(){
  const fat=D.fat||0, meta=D.meta||0, ocioso=D.ocioso||0, alugado=D.locado||0;
  const fonte=D.fonte||'', tempo=D.tempo||'', mkt=D.mkt||0;
  const tentou=D.mktHist!=='nao';
  const resultado=D.mktResultado||'';
  const prob=D.problemasIdentificados||{};
  const empresa=D.empresa, cidade=D.cidade;
  const seg=(D.catLabels||[]).join(', ');
  const tempoTxt=TEMPO_DISPLAY[tempo]||tempo;
  const gapPct=fat>0?Math.round((meta-fat)/fat*100):0;
  const receita=meta>fat?meta-fat:0;
  const isNoMkt=(mkt===0||String(mkt)==='0');
  const isIndicacao=(fonte==='indicacao');
  const isVeterano=(tempo==='10a20'||tempo==='20a30'||tempo==='mais30');

  const nDemanda=(prob.geracaoDemanda||[]).length;
  const nDigital=(prob.presencaDigital||[]).length;
  const nAtend=(prob.atendimento||[]).length;
  const nComercial=(prob.processoComercial||[]).length;
  const nNumeros=(prob.visibilidadeNumeros||[]).length;
  const nEscala=(prob.escala||[]).length;
  const totalProb=nDemanda+nDigital+nAtend+nComercial+nNumeros+nEscala;
  const counts={geracaoDemanda:nDemanda,presencaDigital:nDigital,atendimento:nAtend,processoComercial:nComercial,visibilidadeNumeros:nNumeros,escala:nEscala};
  let abaLider='geracaoDemanda',abaMax=0;
  for(const[k,v]of Object.entries(counts)){if(v>abaMax){abaMax=v;abaLider=k;}}

  // BLOCO 1 — Frota muito ociosa (>= 40%)
  if(ocioso>=40){
    if(nAtend>=2&&isIndicacao) return `A ${empresa} tem ${ocioso}% da frota esperando cliente enquanto leads chegam e somem sem resposta. Em ${cidade}, quem responde primeiro leva o contrato — e hoje esse não está sendo você.`;
    if(isNoMkt&&isIndicacao) return `Sem investimento em marketing e dependendo de indicação, ${ocioso}% da sua frota de ${seg.toLowerCase()} fica parada todo mês em ${cidade}. Isso não é falta de mercado — é falta de visibilidade.`;
    if(nComercial>=2) return `${ocioso}% da frota ociosa com processo comercial fragmentado significa que o problema não é só gerar lead — é que os leads que chegam não estão sendo convertidos em contrato.`;
    if(tentou&&(resultado==='sem-retorno-claro'||resultado==='sem-resultado')) return `Você já tentou resolver os ${ocioso}% ociosos com marketing e não viu retorno. Isso acontece quando a estratégia não foi construída com dados reais de locação — e é exatamente o que muda agora.`;
    if(ocioso>=50) return `Com metade da frota parada em ${cidade}, cada mês representa ${fmt(receita)} em receita que fica no pátio. Esse número tem solução — e ela começa pela demanda.`;
    return `${ocioso}% de equipamentos ociosos em ${cidade} é o diagnóstico central da ${empresa} hoje. Existe demanda por ${seg.toLowerCase()} na sua região — ela só não está chegando até você.`;
  }

  // BLOCO 2 — Frota bem alugada (< 15%)
  if(ocioso<15){
    if(nEscala>=2&&fat>=100000) return `Operação eficiente, frota quase toda trabalhando. O próximo nível da ${empresa} não é lotar mais — é escolher melhor: clientes maiores, contratos mais longos e presença que justifique cobrar mais em ${cidade}.`;
    if((prob.escala||[]).includes('Quero atender mais empresas e construtoras, não só pessoa física')) return `Com a frota bem ocupada, o gargalo da ${empresa} é qualitativo — não quantitativo. Construtoras e empreiteiros em ${cidade} precisam de ${seg.toLowerCase()} e pagam mais. Eles só precisam saber que você existe.`;
    if(gapPct>=50) return `Frota ocupada é um bom problema — significa que a operação funciona. Para chegar em ${fmt(meta)}, a ${empresa} precisa de mais frota ou de clientes maiores. A ODuo constrói o caminho para os dois.`;
    return `Com a frota praticamente toda alugada, a ${empresa} já provou que sabe operar. O próximo passo é escala controlada — crescer em ${cidade} sem perder a qualidade que trouxe até aqui.`;
  }

  // BLOCO 3 — Processo comercial é dor principal
  if(abaLider==='processoComercial'&&nComercial>=3){
    if(ocioso<25) return `A ${empresa} tem frota rodando e clientes chegando — mas perde negócio depois do orçamento. O maior vazamento não é de lead, é de follow-up: cliente que pediu preço e nunca mais foi contactado.`;
    if(!isIndicacao) return `Existe demanda chegando para a ${empresa}, mas sem processo para converter — orçamento vai, resposta não volta, contrato não fecha. Isso é resultado previsível de quem não tem método comercial para locação.`;
    if(nAtend>=2) return `Dois gargalos combinados: demora na resposta e falta de processo de fechamento. Na prática, lead chega, não é respondido a tempo, e quando é, não tem script. Em ${cidade}, esse cliente já fechou com o concorrente.`;
    return `O maior problema identificado na ${empresa} está no processo comercial — não na geração de demanda. Leads existem. O que falta é o método para transformá-los em contratos assinados.`;
  }

  // BLOCO 4 — Atendimento é dor principal
  if(abaLider==='atendimento'&&nAtend>=3){
    if(fat>=50000) return `Com ${fmt(fat)}/mês em ${cidade}, cada lead perdido por demora na resposta representa receita real indo para o concorrente. No mercado de ${seg.toLowerCase()}, quem responde em 2 minutos fecha mais do que quem responde melhor.`;
    if(ocioso>=20) return `${ocioso}% da frota ociosa combinado com atendimento lento é o diagnóstico mais comum que vemos em locadoras de ${seg.toLowerCase()}. O cliente decide rápido — e quem demora paga o preço.`;
    return `Velocidade de resposta é critério de compra no mercado de locação — não diferencial. A ${empresa} está perdendo contratos não por preço ou qualidade, mas por quem respondeu primeiro em ${cidade}.`;
  }

  // BLOCO 5 — Invisibilidade digital total
  if(nDigital>=3&&isNoMkt&&isIndicacao){
    if(nDigital>=4&&isVeterano) return `${tempoTxt} de experiência em ${seg.toLowerCase()} — e zero de presença digital. Enquanto você lê isso, alguém em ${cidade} está pesquisando o que você aluga e encontrando outro.`;
    if(fat<50000) return `A ${empresa} ainda não existe para quem pesquisa ${seg.toLowerCase()} em ${cidade} no Google. Toda demanda depende de quem te conhece — o que limita seu crescimento ao tamanho da sua rede de contatos.`;
    if(ocioso>=30) return `${ocioso}% de frota parada com zero de presença digital: o equipamento existe, o mercado existe, mas a conexão entre os dois ainda não foi feita. É o cenário com retorno mais rápido quando o marketing começa.`;
    return `Sem presença digital ativa, a ${empresa} depende exclusivamente de quem já te conhece. Em ${cidade}, existe demanda por ${seg.toLowerCase()} que você ainda não está capturando.`;
  }

  // BLOCO 6 — Já tentou marketing e falhou
  if(tentou){
    if(resultado==='sem-resultado'&&nDigital>=2) return `Você já investiu em marketing e não viu retorno — o que cria ceticismo natural. Na maioria dos casos, o problema foi trabalhar com quem não tem dados do setor de locação. Campanha genérica gera lead genérico.`;
    if(resultado==='funcionou-parou') return `O marketing chegou a funcionar para a ${empresa} — o que confirma que existe demanda por ${seg.toLowerCase()} em ${cidade}. O que faltou foi continuidade e otimização com dados reais do setor.`;
    if(resultado==='nunca-soube') return `Investir em marketing sem rastreamento é pior do que não investir — porque gera dúvida permanente sobre se vale a pena. Cada real na ODuo tem origem rastreada até o contrato fechado.`;
    if((resultado==='sem-retorno-claro')&&isIndicacao) return `Voltou para a indicação depois que o marketing não entregou — faz sentido. A diferença agora é especialização: a ODuo só trabalha com locadoras e cada estratégia usa dados de +500 operações.`;
  }

  // BLOCO 7 — Falta de visibilidade dos números
  if(abaLider==='visibilidadeNumeros'&&nNumeros>=3){
    if(fat>=80000) return `Com ${fmt(fat)}/mês em movimento, a ${empresa} toma decisões sem saber onde o dinheiro está vazando. Funil sem rastreamento é uma operação gerenciada no escuro — e no escuro, não dá para otimizar.`;
    if(nComercial>=2) return `Sem visibilidade do funil e sem processo comercial, a ${empresa} não consegue saber se o problema é falta de lead, atendimento ou fechamento. Resolver sem medir é chute — e chute tem custo.`;
    return `O que não é medido não é gerenciado. A ${empresa} está operando sem saber onde estão os gargalos — o que torna qualquer investimento em marketing mais lento para dar resultado.`;
  }

  // BLOCO 8 — Escala é a prioridade
  if(nEscala>=3&&fat>=100000){
    if((prob.escala||[]).includes('Quero atender mais empresas e construtoras, não só pessoa física')&&fat>=150000) return `${fmt(fat)}/mês com uma operação sólida em ${cidade}. O próximo nível é corporativo — construtoras, empreiteiros e gestores que fecham contratos maiores e renovam. Esse mercado exige presença onde eles estão.`;
    if((prob.escala||[]).includes('Tenho equipamento parado que poderia estar gerando receita')&&ocioso>=20) return `Você quer escalar e tem capacidade ociosa para isso. ${ocioso}% da frota parada em ${cidade} é o ponto de partida — a demanda que vai ocupar esse espaço precisa ser construída ativamente.`;
    if((prob.escala||[]).includes('Já tenho demanda, mas quero ser referência na minha região')) return `Ser referência em ${seg.toLowerCase()} em ${cidade} não se constrói com presença esporádica. É resultado de consistência: aparecer sempre, em todos os canais, com autoridade — até o mercado associar seu nome ao segmento.`;
    return `A ${empresa} está pronta para crescer — o diagnóstico mostra que o gargalo não é a operação, é a escala da aquisição de clientes em ${cidade}.`;
  }

  // BLOCO 9 — Muitos problemas (>= 10)
  if(totalProb>=12) return `O diagnóstico da ${empresa} revela múltiplos gargalos simultâneos — o que é mais comum do que parece em locadoras de ${seg.toLowerCase()}. A boa notícia: cada um deles tem solução conhecida, testada em +500 operações.`;
  if(totalProb>=10&&fat<80000) return `Vários gargalos identificados para uma operação em fase de crescimento em ${cidade}. A prioridade é clara: primeiro criar demanda previsível, depois otimizar o que chega.`;
  if(totalProb>=10) return `Operação com faturamento relevante e múltiplos pontos de melhoria mapeados. Isso não é fraqueza — é clareza. Saber onde estão os gargalos é o primeiro passo para eliminá-los.`;

  // BLOCO 10 — Veterano sem digital
  if(isVeterano&&isNoMkt){
    if(tempo==='20a30'||tempo==='mais30') return `${tempoTxt} construindo reputação em ${seg.toLowerCase()} — sem precisar de marketing para sobreviver. O risco agora é que concorrentes mais jovens estão digitalizando e chegando nos clientes antes de você.`;
    if(ocioso>=25) return `Uma operação com ${tempoTxt} de mercado não deveria ter ${ocioso}% de frota parada em ${cidade}. Esse gap entre experiência e ocupação tem uma causa específica — e ela está no diagnóstico que segue.`;
    return `${tempoTxt} de mercado é um ativo que poucos têm. O digital não substitui essa experiência — ele a amplifica para quem ainda não te conhece em ${cidade}.`;
  }

  // FALLBACK
  if(fat<40000) return `A ${empresa} está na fase em que cada novo cliente muda o jogo. O foco agora é criar demanda previsível por ${seg.toLowerCase()} em ${cidade} — e parar de depender de quando o telefone toca.`;
  if(fat<120000) return `A ${empresa} já provou que o modelo funciona em ${cidade}. O próximo passo é previsibilidade — saber todo mês quantos orçamentos vão chegar, sem depender de sazonalidade ou indicação.`;
  return `Com ${fmt(fat)}/mês, a ${empresa} tem estrutura para crescer com consistência em ${cidade}. O diagnóstico vai mostrar onde estão as maiores alavancas.`;
}

function buildS2(){
  const fat=D.fat||0;
  const meta=D.meta||0;
  const ocioso=D.ocioso||0;
  const alugado=D.locado||0;

  // ── CORREÇÃO 3: Texto personalizado ──
  document.getElementById('diag-context').textContent=gerarContextoDiagnostico();

  // ── Left panel: narrative diagnosis per area ──
  const diagProbs=document.getElementById('diag-problems');
  const prob=D.problemasIdentificados||{};
  const seg=(D.catLabels||[]).join(', ').toLowerCase();
  const narrativeCards=[];

  // Generate narrative per area (not copying user's words)
  const areaNarratives={
    geracaoDemanda:{
      icon:'📡',label:'Demanda',
      getText:()=>{
        const n=(prob.geracaoDemanda||[]).length;
        if(!n) return null;
        if(n>=3) return `A ${D.empresa} não tem um motor de demanda ativo. Orçamentos chegam por acaso — não por estratégia. Em ${D.cidade}, isso significa perder para quem aparece primeiro.`;
        if(prob.geracaoDemanda.some(i=>i.includes('indicação'))) return `O fluxo de clientes depende de terceiros. Sem canal próprio de aquisição, o crescimento fica limitado ao ritmo de quem te indica.`;
        return `Há irregularidade na entrada de orçamentos — semanas cheias e semanas vazias. Isso é sintoma de demanda passiva, não ativa.`;
      }
    },
    presencaDigital:{
      icon:'🌐',label:'Presença Digital',
      getText:()=>{
        const n=(prob.presencaDigital||[]).length;
        if(!n) return null;
        if(n>=4) return `A ${D.empresa} está praticamente invisível no digital. Sem site otimizado, sem perfil no Google, sem anúncios — quem pesquisa ${seg} em ${D.cidade} encontra o concorrente.`;
        if(n>=2&&prob.presencaDigital.some(i=>i.includes('concorrentes'))) return `Seus concorrentes estão aparecendo antes de você no Google. Em locação, quem aparece primeiro recebe o orçamento primeiro.`;
        if(prob.presencaDigital.some(i=>i.includes('site'))) return `Sem uma página otimizada para conversão, qualquer investimento em tráfego perde eficiência. O visitante chega e não tem onde converter.`;
        return `A presença digital da ${D.empresa} tem lacunas que limitam a captação de clientes em ${D.cidade}.`;
      }
    },
    atendimento:{
      icon:'⚡',label:'Velocidade de Resposta',
      getText:()=>{
        const n=(prob.atendimento||[]).length;
        if(!n) return null;
        if(n>=3) return `Leads estão chegando e sendo perdidos por tempo de resposta. No mercado de locação, 4 horas de espera é o mesmo que não responder — o contrato já foi para outro.`;
        if(prob.atendimento.some(i=>i.includes('fora do horário'))) return `Fora do horário comercial, a ${D.empresa} não responde. Mas o cliente pesquisa a qualquer hora — e fecha com quem responde primeiro.`;
        return `Há vazamento no atendimento inicial. Leads entram em contato e não recebem resposta no tempo que o mercado exige.`;
      }
    },
    processoComercial:{
      icon:'🎯',label:'Processo de Fechamento',
      getText:()=>{
        const n=(prob.processoComercial||[]).length;
        if(!n) return null;
        if(n>=3) return `O funil comercial da ${D.empresa} tem vazamento em múltiplos pontos: orçamento sem follow-up, venda sem script, conversão sem métrica. Cada um desses pontos é receita perdida.`;
        if(prob.processoComercial.some(i=>i.includes('follow-up'))) return `Orçamentos enviados sem acompanhamento estruturado. O cliente que disse "vou pensar" precisa de método, não de sorte, para fechar.`;
        return `Falta método no processo de venda. Sem script e sem acompanhamento, a taxa de conversão fica abaixo do potencial.`;
      }
    },
    visibilidadeNumeros:{
      icon:'📊',label:'Visibilidade do Funil',
      getText:()=>{
        const n=(prob.visibilidadeNumeros||[]).length;
        if(!n) return null;
        if(n>=3) return `A ${D.empresa} opera sem visibilidade do funil: não sabe de onde vem cada cliente, onde perde, nem como se compara ao mercado. Sem dados, qualquer decisão é aposta.`;
        if(prob.visibilidadeNumeros.some(i=>i.includes('rastrear'))) return `Sem rastreamento do clique até o contrato, não é possível saber quais canais funcionam e quais estão queimando dinheiro.`;
        return `Falta clareza sobre os números da operação. Sem benchmark e sem rastreamento, otimizar fica impossível.`;
      }
    },
    escala:{
      icon:'🚀',label:'Escala e Posicionamento',
      getText:()=>{
        const n=(prob.escala||[]).length;
        if(!n) return null;
        if(prob.escala.some(i=>i.includes('construtoras'))&&fat>=100000) return `A ${D.empresa} está pronta para o mercado corporativo — construtoras e empreiteiros que fecham contratos maiores. Esse público exige presença digital que poucos concorrentes em ${D.cidade} têm.`;
        if(prob.escala.some(i=>i.includes('equipamento parado'))&&ocioso>=20) return `Capacidade ociosa com ambição de crescer: ${ocioso}% da frota esperando demanda que pode ser construída ativamente em ${D.cidade}.`;
        if(prob.escala.some(i=>i.includes('referência'))) return `Ser referência em ${seg} em ${D.cidade} é resultado de presença consistente, não de tempo de mercado. Quem domina o digital domina a percepção.`;
        return `A operação está pronta para crescer — o gargalo é a escala da aquisição de clientes, não a capacidade operacional.`;
      }
    }
  };

  ABA_URGENCY_ORDER.forEach(aba=>{
    const cfg=areaNarratives[aba];
    if(!cfg) return;
    const text=cfg.getText();
    if(!text) return;
    narrativeCards.push(`
      <div class="diag-prob-group">
        <div class="diag-prob-aba">${cfg.icon} ${cfg.label}</div>
        <div class="diag-narrative-card">${text}</div>
      </div>
    `);
  });

  if(narrativeCards.length){
    diagProbs.innerHTML=narrativeCards.join('')+
      `<div class="diag-resolve-cta">A ODuo resolve cada um desses pontos. Veja como →</div>`;
  } else {
    diagProbs.innerHTML=`<div class="body-l" style="font-size:18px">O diagnóstico completo da ${D.empresa} está nas próximas páginas.</div>`;
  }

  // ── Right panel ──
  document.getElementById('diag-atual').textContent=fmt(fat);

  // ── Potencial projetado = 90% da meta (10% abaixo para realismo) ──
  let potencial6m, potSub;
  if(meta>0&&fat>0&&meta>fat){
    potencial6m=Math.round(meta*0.90);
    potSub=`baseado na sua meta de ${fmt(meta)} e histórico da ODuo com mais de 500 locadoras`;
  } else {
    potencial6m=D.potencial;
    potSub=`baseado em ${D.cases.length} case(s) de ${D.segLabel.toLowerCase()}`;
  }
  D.potencial6m=potencial6m;
  document.getElementById('diag-potencial').textContent=fmt(potencial6m);
  document.getElementById('diag-pot-sub').textContent=potSub;

  // ── Receita na mesa = Potencial projetado - Faturamento atual ──
  const gapEl=document.getElementById('diag-gap');
  const gapSubEl=document.getElementById('diag-gap-sub');
  const receitaNaMesa=potencial6m-fat;

  const gapAnualEl=document.getElementById('diag-gap-anual');
  if(receitaNaMesa>0){
    gapEl.textContent=fmt(receitaNaMesa)+'/mês';
    gapEl.style.fontSize='28px';
    gapSubEl.textContent='diferença entre onde você está e onde pode chegar em 6 meses';
    gapSubEl.style.display='block';
    if(gapAnualEl) gapAnualEl.textContent=fmt(receitaNaMesa*12)+'/ano';
  } else {
    gapEl.textContent='—';
    gapEl.style.fontSize='28px';
    gapSubEl.textContent='preencha sua meta no formulário';
    gapSubEl.style.display='block';
    if(gapAnualEl) gapAnualEl.textContent='—';
  }
}

// ═══════════════════════════════════════════
// BANCO DE CASES (30 cases)
// ═══════════════════════════════════════════
const bancoCases=[
{id:1,segmentos:['Equipamentos leves'],porte:'micro',formato:'roi',empresa:'Locafer Equipamentos',proprietario:'Marcelo Teixeira',cargo:'Proprietário',investimento:7500,retorno:68400,roi:812,depoimento:'Antes a gente dependia muito de indicação e de cliente antigo. Com a ODuo, começamos a receber contato de empresas que nunca tinham ouvido falar da Locafer. Em menos de dois meses, o telefone não parou.',problemaPrincipal:'dependencia_indicacao'},
{id:2,segmentos:['Equipamentos leves'],porte:'micro',formato:'faturamento',empresa:'FL Locações e Serviços',proprietario:'Andressa Campos',cargo:'Sócia-Proprietária',fatAntes:41000,fatDepois:93750,crescimento:129,depoimento:'Eu achava que o meu negócio tinha chegado no teto. Todo mês era o mesmo número. A ODuo chegou e mostrou que o problema não era o mercado, era a nossa presença digital. Hoje mais de 60% dos pedidos chegam pelo Google.',problemaPrincipal:'presenca_digital'},
{id:3,segmentos:['Plataformas elevatórias'],porte:'pequeno',formato:'roi',empresa:'AltiPlan Locações',proprietario:'Ricardo Souza',cargo:'Diretor',investimento:14000,retorno:187300,roi:1238,depoimento:'Plataforma elevatória tem ticket alto e o cliente pesquisa muito antes de fechar. A ODuo entendeu isso e criou campanhas que capturavam exatamente quem estava pronto para contratar.',problemaPrincipal:'geracao_demanda'},
{id:4,segmentos:['Linha amarela e terraplenagem'],porte:'pequeno',formato:'roi',empresa:'TerraForte Máquinas',proprietario:'Leandro Barbosa',cargo:'Proprietário',investimento:22000,retorno:341000,roi:1450,depoimento:'Trabalho com escavadeira, rolo compactador e retroescavadeira há 12 anos. Sempre vendi no boca a boca. Quando vi o volume de obra parando de chegar, resolvi testar a ODuo. Hoje tenho fila de espera de equipamento.',problemaPrincipal:'dependencia_indicacao'},
{id:5,segmentos:['Gerador'],porte:'pequeno',formato:'faturamento',empresa:'PowerLoc Geradores',proprietario:'Fábio Mendonça',cargo:'Sócio',fatAntes:53000,fatDepois:114800,crescimento:117,depoimento:'Gerador tem muita saída em época de evento e obra, mas eu não conseguia chegar nesses clientes na hora certa. A ODuo resolveu isso. O faturamento praticamente dobrou.',problemaPrincipal:'presenca_digital'},
{id:6,segmentos:['Empilhadeira'],porte:'pequeno',formato:'roi',empresa:'EmpilhaBR Locações',proprietario:'Camila Rodrigues',cargo:'Proprietária',investimento:9000,retorno:82500,roi:817,depoimento:'O mercado de empilhadeira é muito técnico e eu tinha medo que anúncio não funcionasse. A ODuo me convenceu a testar e o resultado calou qualquer dúvida.',problemaPrincipal:'geracao_demanda'},
{id:7,segmentos:['Caçamba de entulho'],porte:'micro',formato:'faturamento',empresa:'CaçambaMax',proprietario:'Thiago Pimentel',cargo:'Proprietário',fatAntes:28000,fatDepois:67300,crescimento:140,depoimento:'Caçamba parece um negócio simples, mas a concorrência online é pesada. Antes eu perdia cliente porque não aparecia no Google. Com a ODuo, isso mudou.',problemaPrincipal:'presenca_digital'},
{id:8,segmentos:['Brinquedos'],porte:'micro',formato:'roi',empresa:'FestLoc Diversões',proprietario:'Juliana Freitas',cargo:'Proprietária',investimento:3800,retorno:31600,roi:732,depoimento:'Trabalhava só com Instagram e indicação. A ODuo entrou com Google Ads e meu WhatsApp virou outra coisa. Final de semana lotado, agenda cheia.',problemaPrincipal:'dependencia_indicacao'},
{id:9,segmentos:['Caminhão munck'],porte:'medio',formato:'faturamento',empresa:'MunckSul Locações',proprietario:'Edson Carvalho',cargo:'Sócio-Fundador',fatAntes:97000,fatDepois:189400,crescimento:95,depoimento:'Munck é um serviço muito específico e eu achava que o cliente me achava por conta. Mas estava deixando muito dinheiro na mesa. Hoje o caminhão quase não para.',problemaPrincipal:'frota_ociosa'},
{id:10,segmentos:['Container'],porte:'pequeno',formato:'roi',empresa:'ContêinerBR Soluções',proprietario:'Paulo Vasconcelos',cargo:'Diretor Comercial',investimento:11000,retorno:162000,roi:1373,depoimento:'Container tem muita aplicação — obra, escritório, depósito, evento. A ODuo criou campanhas separadas para cada perfil de cliente e o resultado foi impressionante.',problemaPrincipal:'geracao_demanda'},
{id:11,segmentos:['Caçamba de entulho'],porte:'micro',formato:'faturamento',empresa:'Caçamba do Zé',proprietario:'José Armando Silva',cargo:'Proprietário',fatAntes:21400,fatDepois:44800,crescimento:109,depoimento:'Eu tenho dois caminhões e trabalhava só com cliente fixo de obra. A ODuo me ajudou a ter cliente novo todo mês. Hoje os dois caminhões rodam cheios.',problemaPrincipal:'frota_ociosa'},
{id:12,segmentos:['Brinquedos'],porte:'micro',formato:'roi',empresa:'Alegria Locações',proprietario:'Simone Nascimento',cargo:'Proprietária',investimento:2100,retorno:19800,roi:843,depoimento:'Comecei com dois pula-pulas na garagem de casa. Nunca achei que anúncio fosse coisa pra mim. A ODuo me mostrou que dava pra crescer de verdade.',problemaPrincipal:'geracao_demanda'},
{id:13,segmentos:['Gerador'],porte:'micro',formato:'faturamento',empresa:'LocaGera',proprietario:'Carlos Benedito',cargo:'Proprietário',fatAntes:23000,fatDepois:52300,crescimento:127,depoimento:'Tinha quatro geradores parados mais da metade do mês. Achava que era falta de mercado. Era falta de presença digital. A ODuo resolveu isso rápido.',problemaPrincipal:'frota_ociosa'},
{id:14,segmentos:['Equipamentos leves'],porte:'pequeno',formato:'roi',empresa:'RentFácil Locações',proprietario:'Diego Marcelino',cargo:'Proprietário',investimento:5500,retorno:47200,roi:758,depoimento:'Compactador, betoneira, andaime — cliente sempre precisou, mas não me achava. A ODuo criou campanhas certeiras e o volume de contato triplicou.',problemaPrincipal:'presenca_digital'},
{id:15,segmentos:['Plataformas elevatórias'],porte:'pequeno',formato:'faturamento',empresa:'AltaLoc Plataformas',proprietario:'Renata Oliveira',cargo:'Sócia',fatAntes:38500,fatDepois:81700,crescimento:112,depoimento:'Plataforma elevatória não é produto que o cliente compra por impulso. A ODuo nos colocou na frente dessa pesquisa e os contratos começaram a vir.',problemaPrincipal:'presenca_digital'},
{id:16,segmentos:['Empilhadeira'],porte:'pequeno',formato:'roi',empresa:'LogiLoc Empilhadeiras',proprietario:'Maurício Alves',cargo:'Diretor',investimento:8200,retorno:74600,roi:810,depoimento:'Meu cliente é indústria e depósito. Achei que esse público não viria de anúncio online. Errei feio. A ODuo provou que até o responsável de logística de fábrica pesquisa no Google.',problemaPrincipal:'geracao_demanda'},
{id:17,segmentos:['Container'],porte:'pequeno',formato:'faturamento',empresa:'ContainerFlex',proprietario:'Anderson Lima',cargo:'Proprietário',fatAntes:44000,fatDepois:96800,crescimento:120,depoimento:'Container tem muita aplicação mas eu vendia só pra construtora. A ODuo abriu outros mercados: evento, canteiro de obras, depósito rural.',problemaPrincipal:'escala'},
{id:18,segmentos:['Caminhão munck'],porte:'pequeno',formato:'roi',empresa:'Munck Norte Locações',proprietario:'Cláudio Ferreira',cargo:'Proprietário',investimento:12000,retorno:138000,roi:1050,depoimento:'Munck parado é prejuízo certo. Antes eu ficava dependendo de empreiteira e de indicação. Com a ODuo, passei a ter demanda constante.',problemaPrincipal:'dependencia_indicacao'},
{id:19,segmentos:['Linha amarela e terraplenagem'],porte:'medio',formato:'faturamento',empresa:'MovTerra Máquinas',proprietario:'Vinícius Patriota',cargo:'Sócio-Proprietário',fatAntes:142000,fatDepois:267500,crescimento:88,depoimento:'Trabalhamos com escavadeira, motoniveladora e trator. É um mercado sazonal. A ODuo equilibrou isso: mesmo na baixa temporada os contatos não pararam.',problemaPrincipal:'sazonalidade'},
{id:20,segmentos:['Gerador'],porte:'medio',formato:'roi',empresa:'GeraPower Locações',proprietario:'Sandro Custódio',cargo:'Fundador',investimento:19000,retorno:231400,roi:1118,depoimento:'Evento grande, condomínio em obra, indústria sem energia — esse cliente existe o tempo todo. O problema era que ele não me achava. O retorno foi muito além do projetado.',problemaPrincipal:'presenca_digital'},
{id:21,segmentos:['Caçamba de entulho'],porte:'medio',formato:'faturamento',empresa:'Caçamba Total',proprietario:'Roberto Freire',cargo:'Proprietário',fatAntes:118000,fatDepois:243700,crescimento:107,depoimento:'Tínhamos 12 caminhões e não conseguíamos manter todos rodando. Com a ODuo, precisamos comprar mais três caminhões em seis meses.',problemaPrincipal:'frota_ociosa'},
{id:22,segmentos:['Brinquedos'],porte:'medio',formato:'roi',empresa:'PartiLoc Festas',proprietario:'Gustavo Menezes',cargo:'Proprietário',investimento:6400,retorno:61200,roi:856,depoimento:'Trabalhava com aluguel de pula-pula e tobogã só no boca a boca e sazonalmente. A ODuo transformou o negócio: hoje opero o ano inteiro com agenda cheia.',problemaPrincipal:'sazonalidade'},
{id:23,segmentos:['Empilhadeira'],porte:'medio_grande',formato:'faturamento',empresa:'IndusLoc Movimentação',proprietario:'Patrícia Drummond',cargo:'Diretora Comercial',fatAntes:287000,fatDepois:498300,crescimento:74,depoimento:'Tínhamos carteira de clientes mas crescimento travado. A ODuo desbloqueou novos setores industriais. A qualidade dos leads foi o que mais impressionou.',problemaPrincipal:'escala'},
{id:24,segmentos:['Plataformas elevatórias'],porte:'medio_grande',formato:'roi',empresa:'ElevaTech Locações',proprietario:'Fernando Coutinho',cargo:'CEO',investimento:32000,retorno:487000,roi:1422,depoimento:'Plataforma elevatória tem contrato longo e ticket alto. Cada cliente que a ODuo trouxe valeu muito. Para cada real investido voltaram quinze em locação.',problemaPrincipal:'geracao_demanda'},
{id:25,segmentos:['Linha amarela e terraplenagem'],porte:'grande',formato:'faturamento',empresa:'GrandTerra Soluções',proprietario:'Henrique Monteiro',cargo:'Diretor Geral',fatAntes:614000,fatDepois:1182000,crescimento:92,depoimento:'Já tínhamos operação estruturada, mas marketing era zero. A ODuo nos abriu o mercado privado. Hoje o canal digital responde por quase 40% do faturamento.',problemaPrincipal:'dependencia_indicacao'},
{id:26,segmentos:['Container'],porte:'grande',formato:'roi',empresa:'ContainerMax Brasil',proprietario:'Alexandre Ramos',cargo:'Sócio-Diretor',investimento:58000,retorno:934000,roi:1510,depoimento:'Com frota de mais de 400 containers, o desafio era ocupação constante. A ODuo criou campanhas segmentadas por tipo de uso. A ocupação subiu de 61% para 89%.',problemaPrincipal:'frota_ociosa'},
{id:27,segmentos:['Caminhão munck'],porte:'grande',formato:'faturamento',empresa:'MunckBrasil Logística',proprietario:'Rogério Cavalcante',cargo:'Diretor Comercial',fatAntes:843000,fatDepois:1670000,crescimento:98,depoimento:'Operamos em três estados. A ODuo estruturou campanhas regionais e uniformizou o crescimento. Dobramos o faturamento mantendo a mesma equipe comercial.',problemaPrincipal:'escala'},
{id:28,segmentos:['Equipamentos leves'],porte:'grande',formato:'roi',empresa:'LocaMais Equipamentos',proprietario:'Bruno Teixeira',cargo:'CEO',investimento:74000,retorno:1380000,roi:1765,depoimento:'Com mais de 2.000 itens no portfólio, o problema era direcionar o cliente certo para o equipamento certo. A ODuo segmentou as campanhas e o resultado foi um salto de escala.',problemaPrincipal:'escala'},
{id:29,segmentos:['Gerador'],porte:'grande',formato:'faturamento',empresa:'NacionaGen Locações',proprietario:'Marcelo Vieira',cargo:'Presidente',fatAntes:1940000,fatDepois:3210000,crescimento:65,depoimento:'Em uma operação do nosso tamanho, qualquer ganho percentual representa muito dinheiro. A ODuo entrou com tráfego pago e SEO e em oito meses crescemos 65%.',problemaPrincipal:'geracao_demanda'},
{id:30,segmentos:['Linha amarela e terraplenagem'],porte:'muito_grande',formato:'roi',empresa:'Titan Máquinas Pesadas',proprietario:'Ricardo Esteves',cargo:'CEO',investimento:148000,retorno:4870000,roi:3291,depoimento:'Operamos com mais de 180 máquinas. O volume de obra no Brasil é enorme, mas chegar no decisor certo era nosso gargalo. A ODuo resolveu exatamente isso. Hoje é nosso principal canal de aquisição.',problemaPrincipal:'escala'}
];

const PORTE_LABELS={micro:'Micro',pequeno:'Pequeno',medio:'Médio',medio_grande:'Médio-Grande',grande:'Grande',muito_grande:'Muito Grande'};

function classificarPorte(fat){
  if(fat<30000) return 'micro';
  if(fat<80000) return 'pequeno';
  if(fat<200000) return 'medio';
  if(fat<500000) return 'medio_grande';
  if(fat<1000000) return 'grande';
  return 'muito_grande';
}

function classificarProblemaPrincipal(){
  const prob=D.problemasIdentificados||{};
  const contagens={
    frota_ociosa:D.ocioso>=30?3:0,
    dependencia_indicacao:(D.fonte==='indicacao'?2:0)+(prob.geracaoDemanda||[]).filter(p=>p.includes('indicação')).length,
    presenca_digital:(prob.presencaDigital||[]).length,
    geracao_demanda:(prob.geracaoDemanda||[]).length,
    processo_comercial:(prob.processoComercial||[]).length,
    escala:(prob.escala||[]).length,
    sazonalidade:(prob.geracaoDemanda||[]).filter(p=>p.includes('semanas')).length*2
  };
  return Object.entries(contagens).sort((a,b)=>b[1]-a[1])[0][0];
}

function selecionarCases(){
  const porteP=classificarPorte(D.fat);
  const probP=classificarProblemaPrincipal();
  const segsP=(D.catLabels||[]);
  const adj={micro:['micro','pequeno'],pequeno:['micro','pequeno','medio'],medio:['pequeno','medio','medio_grande'],medio_grande:['medio','medio_grande','grande'],grande:['medio_grande','grande','muito_grande'],muito_grande:['grande','muito_grande']};
  const sim={frota_ociosa:['dependencia_indicacao','geracao_demanda'],dependencia_indicacao:['frota_ociosa','presenca_digital'],presenca_digital:['geracao_demanda','dependencia_indicacao'],geracao_demanda:['presenca_digital','frota_ociosa'],processo_comercial:['geracao_demanda'],escala:['geracao_demanda','presenca_digital'],sazonalidade:['geracao_demanda','frota_ociosa']};

  function pontuar(c){
    let s=0;
    if(c.segmentos.some(sg=>segsP.includes(sg))) s+=40;
    if(c.porte===porteP) s+=30;
    else if((adj[porteP]||[]).includes(c.porte)) s+=15;
    if(c.problemaPrincipal===probP) s+=20;
    else if((sim[probP]||[]).includes(c.problemaPrincipal)) s+=10;
    return s;
  }

  const scored=[...bancoCases].map(c=>({...c,score:pontuar(c)})).sort((a,b)=>b.score-a.score);
  const sel=[];const fmtUsed=new Set();

  // First: best per segment
  for(const sg of segsP){
    if(sel.length>=2) break;
    const best=scored.find(c=>c.segmentos.includes(sg)&&!sel.find(s=>s.id===c.id));
    if(best){sel.push(best);fmtUsed.add(best.formato);}
  }
  // Then: fill to 5 with diversity
  for(const c of scored){
    if(sel.length>=5) break;
    if(sel.find(s=>s.id===c.id)) continue;
    sel.push(c);fmtUsed.add(c.formato);
  }
  return sel.slice(0,5);
}

function buildCases(){
  const cases=selecionarCases();
  const seg=(D.catLabels||[]).join(', ');
  document.getElementById('cases-title').innerHTML=`LOCADORAS DE <span class="accent">${seg.toUpperCase()}</span><br>QUE JÁ APLICARAM O MÉTODO ODUO.`;
  document.getElementById('cases-footer-text').textContent=`Cases selecionados automaticamente com base no segmento, porte e problemas identificados no perfil da ${D.empresa}.`;

  const grid=document.getElementById('cases-page-grid');
  grid.innerHTML=cases.map((c,i)=>{
    const isTop=(i===0);
    const isROI=(c.formato==='roi');
    const nums=isROI
      ?`<div class="cp-nums">
          <div class="cp-num-box"><div class="label">Investimento</div><div class="num red-t">${fmt(c.investimento)}</div></div>
          <div class="cp-arrow">→</div>
          <div class="cp-num-box green-b"><div class="label" style="color:var(--green)">Retorno</div><div class="num green">${fmt(c.retorno)}</div></div>
        </div><div class="cp-badge cp-badge-roi">ROI: ${c.roi}%</div>`
      :`<div class="cp-nums">
          <div class="cp-num-box"><div class="label">Antes da ODuo</div><div class="num red-t">${fmt(c.fatAntes)}</div></div>
          <div class="cp-arrow">→</div>
          <div class="cp-num-box green-b"><div class="label" style="color:var(--green)">Depois da ODuo</div><div class="num green">${fmt(c.fatDepois)}</div></div>
        </div><div class="cp-badge cp-badge-cresc">+${c.crescimento}%</div>`;

    return `<div class="cp-card reveal${isTop?' highlight':''}" style="transition-delay:${.2+i*.08}s">
      ${isTop?'<div class="cp-highlight-badge">⭐ MAIS PRÓXIMO DO SEU PERFIL</div>':''}
      <div class="cp-card-top">
        <span class="cp-seg">${c.segmentos[0]}</span>
        <span class="cp-porte">${PORTE_LABELS[c.porte]||c.porte}</span>
      </div>
      <div class="cp-empresa">${c.empresa}</div>
      <div class="cp-autor">${c.proprietario} · ${c.cargo}</div>
      <div class="cp-divider"></div>
      ${nums}
      <div class="cp-divider"></div>
      <div class="cp-quote-wrap">
        <div class="cp-quote-mark">"</div>
        <div class="cp-quote" id="cpq-${c.id}">${c.depoimento}</div>
        <button class="cp-read-more" onclick="toggleCaseQuote(${c.id})">Ler depoimento completo ↓</button>
      </div>
      <div style="font-weight:700;font-size:13px;color:var(--muted);margin-top:10px">— ${c.proprietario}, ${c.cargo}</div>
    </div>`;
  }).join('');
}

function toggleCaseQuote(id){
  const el=document.getElementById('cpq-'+id);
  if(!el) return;
  const expanded=el.classList.toggle('expanded');
  const btn=el.parentElement.querySelector('.cp-read-more');
  if(btn) btn.textContent=expanded?'Fechar ↑':'Ler depoimento completo ↓';
}

function buildS3(){
  // Generate 400 pulsing dots over the map image
  const container=document.getElementById('map-dots-container');
  if(!container) return;
  container.innerHTML='';

  // Regions as % of image — tightly fitted inside the Brazil contour
  // Mapped from the PNG contour with safety margin inward
  const regions=[
    // RS — far south
    {x:[42,54],y:[85,92],w:25},
    // SC, PR — south
    {x:[44,60],y:[76,86],w:35},
    // SP — São Paulo state
    {x:[46,60],y:[68,76],w:50},
    // RJ, ES — coast southeast
    {x:[60,74],y:[62,72],w:30},
    // MG — Minas Gerais
    {x:[54,72],y:[56,68],w:50},
    // GO, DF — Goiás central
    {x:[42,56],y:[50,62],w:30},
    // MS — Mato Grosso do Sul
    {x:[34,48],y:[62,72],w:20},
    // MT — Mato Grosso
    {x:[28,48],y:[40,55],w:25},
    // BA — Bahia
    {x:[58,76],y:[42,58],w:35},
    // SE, AL, PE — northeast coast lower
    {x:[72,82],y:[36,46],w:20},
    // PB, RN — northeast coast upper
    {x:[74,84],y:[28,36],w:15},
    // CE — Ceará
    {x:[66,78],y:[22,32],w:20},
    // PI — Piauí
    {x:[56,66],y:[28,40],w:15},
    // MA — Maranhão
    {x:[48,62],y:[18,30],w:20},
    // TO — Tocantins
    {x:[44,56],y:[34,48],w:15},
    // PA — Pará (eastern)
    {x:[42,60],y:[14,28],w:20},
    // PA — Pará (western)
    {x:[28,42],y:[14,26],w:10},
    // AM — Amazonas
    {x:[14,36],y:[14,32],w:20},
    // RO — Rondônia
    {x:[22,34],y:[34,42],w:8},
    // AC — Acre
    {x:[10,20],y:[32,38],w:5},
    // RR — Roraima
    {x:[26,36],y:[6,16],w:6},
    // AP — Amapá
    {x:[48,56],y:[8,16],w:5}
  ];

  let html='';
  regions.forEach(reg=>{
    for(let i=0;i<reg.w;i++){
      const x=(reg.x[0]+Math.random()*(reg.x[1]-reg.x[0])).toFixed(1);
      const y=(reg.y[0]+Math.random()*(reg.y[1]-reg.y[0])).toFixed(1);
      const size=2+Math.random()*4;
      const op=(0.4+Math.random()*0.6).toFixed(2);
      const dur=(2+Math.random()*3).toFixed(1);
      const del=(Math.random()*4).toFixed(1);
      html+=`<div class="auth-map-dot" style="left:${x}%;top:${y}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;--op:${op};--dur:${dur}s;--del:${del}s"></div>`;
    }
  });
  container.innerHTML=html;
}

// ═══════════════════════════════════════════
// S-METODO: MÉTODO ODUO
// ═══════════════════════════════════════════
const mapaMetodo={
  demanda:{
    titulo:'Demanda',
    descricao:'Direcionamos anúncios para pessoas da sua região que estão pesquisando exatamente por suas locações ou serviços.',
    problemas:[
      'Minha locadora depende principalmente de indicação para conseguir clientes',
      'Tenho semanas com muitos orçamentos e semanas sem nenhum',
      'Não sei quantas pessoas pesquisam pelo que eu alugo na minha região',
      'Minha locadora não aparece bem no Google quando alguém pesquisa meu equipamento',
      'Não faço anúncios pagos (Google, Instagram, Facebook)',
      'Meus concorrentes aparecem antes de mim no Google',
      'Tenho equipamento parado que poderia estar gerando receita',
      'Quero crescer mas não sei por onde começar'
    ]
  },
  filtro:{
    titulo:'Filtro Inteligente',
    descricao:'Utilizamos IA no pré-atendimento para chegar no seu WhatsApp leads prontos para fechar.',
    problemas:[
      'Demoro para responder leads, especialmente fora do horário comercial',
      'Perco clientes porque o concorrente respondeu antes',
      'Não tenho ninguém dedicado só para atendimento',
      'Muitos leads somem depois do primeiro contato',
      'Não tenho site, ou meu site é fraco / desatualizado',
      'Meu perfil no Google Meu Negócio não está completo ou não existe',
      'Minhas redes sociais ficam paradas ou são irregulares'
    ]
  },
  conversao:{
    titulo:'Conversão',
    descricao:'Implantamos processos e usamos dados para transformar seus vendedores em máquinas de fechamento.',
    problemas:[
      'Mando orçamento e o cliente some — não faço follow-up organizado',
      'Meu vendedor (ou eu mesmo) não tem um script claro para fechar',
      'Não sei quantos orçamentos viram locação de fato',
      'Perco locações por falta de processo, não por falta de interesse do cliente',
      'Não sei onde estou perdendo leads no meu funil',
      'Não consigo rastrear de onde vem cada cliente que fecha comigo',
      'Não tenho clareza sobre qual equipamento tem mais demanda',
      'Não sei se meu desempenho é bom ou ruim comparado ao mercado',
      'Quero atender mais empresas e construtoras, não só pessoa física',
      'Já tenho demanda, mas quero ser referência na minha região'
    ]
  }
};

function personalizarPilar(pilar){
  const prob=D.problemasIdentificados||{};
  const todos=[
    ...(prob.geracaoDemanda||[]),...(prob.presencaDigital||[]),
    ...(prob.atendimento||[]),...(prob.processoComercial||[]),
    ...(prob.visibilidadeNumeros||[]),...(prob.escala||[])
  ];
  const ativos=mapaMetodo[pilar].problemas.filter(p=>todos.includes(p));
  return{problemasAtivos:ativos,count:ativos.length,temProblema:ativos.length>0};
}

function buildMetodo(){
  document.getElementById('metodo-sub').textContent=
    `Veja como cada pilar resolve diretamente o que identificamos na ${D.empresa}.`;

  const pilares=['demanda','filtro','conversao'];
  const resultados={};
  let maxPilar='',maxCount=0;

  pilares.forEach(p=>{
    resultados[p]=personalizarPilar(p);
    if(resultados[p].count>maxCount){maxCount=resultados[p].count;maxPilar=p;}
  });

  pilares.forEach(p=>{
    const r=resultados[p];
    const m=mapaMetodo[p];
    const card=document.getElementById('metodo-card-'+p);
    const isPriority=(p===maxPilar&&maxCount>0);

    if(r.temProblema) card.classList.add('has-problems');
    if(isPriority) card.classList.add('priority');

    let html='';
    if(isPriority) html+=`<div class="metodo-card-priority-label">⚡ PRIORIDADE PARA A ${D.empresa.toUpperCase()}</div>`;
    html+=`<div class="metodo-card-top">
      <div class="metodo-card-title">${m.titulo} →</div>
      ${r.temProblema?`<div class="metodo-card-badge${isPriority?' solid':''}">Resolve ${r.count} problema${r.count>1?'s':''} seu${r.count>1?'s':''}</div>`:''}
    </div>`;
    html+=`<div class="metodo-card-desc">${m.descricao}</div>`;

    // Análise contextual por pilar
    const analise=gerarAnaliseMetodoPilar(p,r);
    if(analise) html+=`<div class="metodo-card-analise">${analise}</div>`;

    if(r.temProblema){
      const uid='metodo-list-'+p;
      html+=`<button class="metodo-expand-btn" onclick="toggleMetodoList('${uid}',this)">Ver problemas identificados ↓</button>`;
      html+=`<div class="metodo-problems-list" id="${uid}">`;
      r.problemasAtivos.forEach(prob=>{
        html+=`<div class="metodo-prob-item">${prob}</div>`;
      });
      html+=`</div>`;
    }
    card.innerHTML=html;

    // Highlight pilar glow in SVG
    const glow=document.getElementById('glow-'+p);
    if(glow&&isPriority) glow.classList.add('active');
  });
}

function gerarAnaliseMetodoPilar(pilar,result){
  const prob=D.problemasIdentificados||{};
  const fat=D.fat||0;
  const ocioso=D.ocioso||0;
  const fonte=D.fonte||'';
  const cidade=D.cidade||'sua região';
  const seg=(D.catLabels||[]).join(', ').toLowerCase();
  const empresa=D.empresa||'Empresa';
  const mktHist=D.mktHist||'nao';

  if(pilar==='demanda'){
    if(!result.temProblema) return `<p>A ${empresa} não reportou problemas críticos em geração de demanda. O pilar de Demanda vai otimizar o que já funciona e ampliar o volume de orçamentos em ${cidade}.</p>`;
    let txt='<p>';
    if(fonte==='indicacao'&&ocioso>=25) txt+=`A ${empresa} depende de indicação e tem ${ocioso}% da frota parada. Isso significa que o volume de clientes é controlado por terceiros — não pela sua operação. `;
    else if(fonte==='indicacao') txt+=`Com a demanda vindo de indicação, a ${empresa} não controla quando e quantos orçamentos chegam por mês. `;
    if(fat<50000) txt+=`Para uma operação de ${fmt(fat)}/mês, cada lead conta. O tráfego pago em ${cidade} para ${seg} vai gerar orçamentos previsíveis toda semana. `;
    else if(fat>=100000) txt+=`Com ${fmt(fat)}/mês, a ${empresa} tem capacidade para absorver volume. O tráfego pago vai transformar essa capacidade em ocupação constante. `;
    txt+=`A ODuo direciona anúncios para quem está pesquisando ${seg} agora em ${cidade} — demanda real, não impulsionamento genérico.</p>`;
    return txt;
  }

  if(pilar==='filtro'){
    if(!result.temProblema) return `<p>A ${empresa} não indicou gargalos no atendimento. O Filtro Inteligente vai garantir que o padrão de resposta se mantenha mesmo com aumento de volume.</p>`;
    let txt='<p>';
    const temDemora=(prob.atendimento||[]).some(p=>p.includes('Demoro'));
    const temSomem=(prob.atendimento||[]).some(p=>p.includes('somem'));
    if(temDemora) txt+=`Fora do horário comercial, a ${empresa} não responde — e em ${cidade}, o cliente de ${seg} pesquisa a qualquer hora. A IA de Atendimento responde em menos de 2 minutos, 24h por dia. `;
    if(temSomem) txt+=`Leads que somem após o primeiro contato são recuperáveis com sequência automática de follow-up. `;
    const semSite=(prob.presencaDigital||[]).some(p=>p.includes('site'));
    if(semSite) txt+=`Sem site otimizado, o lead que chega não encontra uma página preparada para converter — o Filtro inclui Landing Page que transforma visitante em orçamento. `;
    txt+=`Cada lead passa por pré-qualificação antes de chegar no WhatsApp da ${empresa}: só chega quem está pronto para fechar.</p>`;
    return txt;
  }

  if(pilar==='conversao'){
    if(!result.temProblema) return `<p>A ${empresa} não reportou problemas no processo de fechamento. O pilar de Conversão vai monitorar e otimizar a taxa de conversão para extrair o máximo de cada lead.</p>`;
    let txt='<p>';
    const semFollowup=(prob.processoComercial||[]).some(p=>p.includes('follow-up'));
    const semScript=(prob.processoComercial||[]).some(p=>p.includes('script'));
    const semFunil=(prob.visibilidadeNumeros||[]).some(p=>p.includes('funil'));
    if(semFollowup&&semScript) txt+=`A ${empresa} opera sem script de vendas e sem cadência de follow-up — duas ausências que reduzem a taxa de fechamento pela metade. `;
    else if(semFollowup) txt+=`Orçamentos enviados sem acompanhamento estruturado são a maior fonte de receita perdida em locadoras de ${seg}. `;
    else if(semScript) txt+=`Vendedor sem roteiro negocia com base em instinto — e instinto não escala. `;
    if(semFunil) txt+=`Sem visibilidade do funil, a ${empresa} não sabe se perde leads na atração, no atendimento ou no fechamento — corrigir sem medir é chute. `;
    txt+=`A ODuo implanta Soluções Comerciais testadas em +500 locadoras e o Raio-X de Conversões que rastreia cada lead do clique ao contrato.</p>`;
    return txt;
  }

  return '';
}

function toggleMetodoList(id,btn){
  const list=document.getElementById(id);
  if(!list) return;
  const isOpen=list.classList.toggle('open');
  btn.textContent=isOpen?'Fechar ↑':'Ver como isso resolve seus problemas ↓';
}

// ═══════════════════════════════════════════
// S-CUSTO: COMPARATIVO DE CUSTO
// ═══════════════════════════════════════════
let custoStep=0;
const CUSTO_MAX_STEPS=7;

function buildCusto(){
  custoStep=0;
  // Attach click handler to the section
  const section=document.getElementById('s-custo');
  if(!section) return;
  section.addEventListener('click',handleCustoClick);
}

function handleCustoClick(e){
  // Don't capture clicks on nav buttons
  if(e.target.closest('#nav')||e.target.closest('#back-btn')) return;
  if(custoStep>=CUSTO_MAX_STEPS) return;
  custoStep++;
  // Reveal elements matching this step
  document.querySelectorAll(`.custo-reveal[data-custo-step="${custoStep}"]`).forEach(el=>{
    el.classList.add('shown');
  });
}

// ═══════════════════════════════════════════
// S-SOL: SOLUÇÃO PERSONALIZADA
// ═══════════════════════════════════════════
function buildSolucao(){
  document.getElementById('sol-empresa').textContent=D.empresa.toUpperCase()+'.';
  const container=document.getElementById('sol-container');
  const tambemContainer=document.getElementById('sol-tambem-container');
  const tambemHeader=document.getElementById('sol-tambem-header');
  container.innerHTML='';
  tambemContainer.innerHTML='';

  const {secoesAtivadas,secoesNaoAtivadas}=D.secoes;

  // Activated deliverables — full cards
  if(secoesAtivadas.length){
    secoesAtivadas.forEach((s,i)=>{
      container.innerHTML+=`
        <div class="sol-card reveal" style="transition-delay:${.1+i*.08}s">
          <div class="sol-card-title">${s.titulo}</div>
          ${s.tagResolve?`<div class="sol-card-tag">${s.tagResolve}</div>`:''}
          <div class="sol-card-body">${s.corpo}</div>
          <div class="sol-card-footer">✓ Incluído na sua solução ODuo</div>
          <div class="sol-card-entregavel">${s.entregavel}</div>
        </div>`;
    });
  } else {
    container.innerHTML=`<div class="body-m muted" style="text-align:center;padding:40px">Selecione problemas no formulário para ver as soluções personalizadas.</div>`;
  }

  // Non-activated deliverables — compact
  if(secoesNaoAtivadas.length){
    tambemHeader.style.display='block';
    secoesNaoAtivadas.forEach(s=>{
      tambemContainer.innerHTML+=`
        <div class="tambem-card reveal">
          <div class="tambem-name">${s.entregavel}</div>
          <div class="tambem-desc">${s.resumo}</div>
          <div class="tambem-plan">✓ Solução ODuo</div>
        </div>`;
    });
  } else {
    tambemHeader.style.display='none';
  }
}

// ═══════════════════════════════════════════
// S4: ROI CALCULATOR
// ═══════════════════════════════════════════
function buildS4ROI(){
  document.getElementById('roi-context').textContent=
    `Para locadoras de ${D.catLabels.join(', ').toLowerCase()} em ${D.cidade}, o CPL médio estimado é R$${D.cplMedio} — com ticket médio de ${fmt(D.ticketMedio)}.`;
  document.getElementById('cpl-display').textContent='R$'+D.cplMedio;
  document.getElementById('cpl-input').value=D.cplMedio;
  document.getElementById('ticket-display').textContent='R$'+D.ticketMedio.toLocaleString('pt-BR');
  document.getElementById('ticket-input').value=D.ticketMedio;
  document.getElementById('sl-ads').value=D.plan.adSpend;
  calcROI();
}

function calcROI(){
  const ads=parseInt(document.getElementById('sl-ads').value);
  const taxa=parseInt(document.getElementById('sl-close').value)/100;
  const cpl=parseInt(document.getElementById('cpl-input').value)||D.cplMedio||15;
  const ticket=parseInt(document.getElementById('ticket-input').value)||D.ticketMedio||2000;
  document.getElementById('sl-val').textContent=fmt(ads);
  document.getElementById('sl-taxa').textContent=Math.round(taxa*100)+'%';
  const leads=cpl>0?Math.round(ads/cpl):0;
  const contratos=Math.round(leads*taxa);
  const receita=contratos*ticket;
  const totalInv=ads+(D.plan?D.plan.price:4000);
  const roi=receita>0?Math.round(((receita-totalInv)/totalInv)*100):0;
  document.getElementById('roi-leads').textContent=leads;
  document.getElementById('roi-contratos').textContent=contratos;
  countUp(document.getElementById('roi-receita'),receita,800,'R$');
  document.getElementById('roi-roi').textContent=roi+'%';
  const recCard=document.getElementById('roi-receita').closest('.roi-result-card');
  if(recCard) recCard.style.borderColor=receita>0?'rgba(0,230,118,.4)':'var(--border)';
}
function resetCPL(){document.getElementById('cpl-input').value=D.cplMedio||15;calcROI();}
function resetTicket(){document.getElementById('ticket-input').value=D.ticketMedio||2000;calcROI();}

// ═══════════════════════════════════════════
// S5: PLANO RECOMENDADO
// ═══════════════════════════════════════════
function buildS5Plano(){
  const p=D.plan;
  const pk=p.planoKey||'startLoc';
  const plano=PLANOS[pk];
  D._currentPeriod='mensal';
  D._planoObj=plano;

  document.getElementById('plan-emp-name').textContent=D.empresa.toUpperCase()+'.';
  document.getElementById('plan-page-label').textContent='A SOLUÇÃO COMPLETA PARA A '+D.empresa.toUpperCase();
  document.getElementById('plan-texto-personalizado').textContent=gerarTextoPlano();

  // Badge
  const badge=document.getElementById('plan-badge');
  if(plano.badge){badge.textContent=plano.badge;badge.style.display='inline-block';}
  else badge.style.display='none';

  // Name
  document.getElementById('plan-name').textContent=plano.nome;

  // Period toggle with discount badges
  const toggle=document.getElementById('plan-period-toggle');
  const trimVal=plano.precos.trimestral.valor;
  const periodos=['trimestral','semestral','anual'];
  toggle.innerHTML=periodos.map(per=>{
    const pr=plano.precos[per];
    const descPct=per==='trimestral'?0:Math.round((1-pr.valor/trimVal)*100);
    const badge=descPct>0?` <span style="color:var(--green);font-size:12px;font-weight:700">-${descPct}%</span>`:'';
    const label=per.charAt(0).toUpperCase()+per.slice(1);
    return `<button class="plan-period-btn${per==='trimestral'?' active':''}" onclick="selectPeriod('${per}')">${label}${badge}</button>`;
  }).join('');

  // Price block
  renderPriceBlock('trimestral');

  // Ad spend
  document.getElementById('plan-ad').innerHTML=
    `<span style="color:var(--green);font-weight:700">+ ${fmt(plano.anunciosMes)}/mês</span><span style="color:var(--muted)"> em anúncios (gerida pela ODuo)</span>`;

  // Entregas list
  const el=document.getElementById('plan-entregas-list');
  el.innerHTML=plano.entregas.map(e=>`
    <div class="plan-entrega-item">
      <div class="plan-entrega-check">✓</div>
      <div>
        <div class="plan-entrega-name">${e.nome}</div>
        <div class="plan-entrega-desc">${e.descricao}</div>
      </div>
    </div>`).join('');

  // Build compare grid
  buildCompareGrid();
}

function renderPriceBlock(period){
  const plano=D._planoObj;
  const pr=plano.precos[period];
  document.getElementById('plan-price-block').innerHTML=`
    <div class="plan-price-main">${pr.parcelas>1?pr.parcelas+'x ':''}${fmt(pr.valor).replace('R$','R$ ')}</div>
    <div class="plan-price-method">${pr.metodo}</div>`;
}

function selectPeriod(period){
  D._currentPeriod=period;
  document.querySelectorAll('.plan-period-btn').forEach(b=>b.classList.remove('active'));
  document.querySelector(`.plan-period-btn[onclick*="${period}"]`).classList.add('active');
  renderPriceBlock(period);
}

function buildCompareGrid(){
  const grid=document.getElementById('plan-compare-grid');
  grid.innerHTML=Object.entries(PLANOS).map(([key,pl])=>{
    const isRec=key===(D.plan.planoKey||'startLoc');
    const pt=pl.precos.trimestral, ps=pl.precos.semestral, pa=pl.precos.anual;
    const descS=Math.round((1-ps.valor/pt.valor)*100);
    const descA=Math.round((1-pa.valor/pt.valor)*100);
    return `<div class="plan-mini-card${isRec?' recommended':''}">
      ${isRec?'<div class="plan-mini-rec">← RECOMENDADO</div>':''}
      <div class="plan-mini-left">
        ${pl.badge?`<div class="plan-mini-badge">${pl.badge}</div>`:''}
        <div class="plan-mini-name">${pl.nome}</div>
        <div class="plan-mini-prices">
          <div class="plan-mini-price-row">
            <span class="plan-mini-period">Trimestral</span>
            <span class="plan-mini-val">${pt.parcelas}x ${fmt(pt.valor)}</span>
          </div>
          <div class="plan-mini-price-row">
            <span class="plan-mini-period">Semestral <span class="plan-mini-discount">-${descS}%</span></span>
            <span class="plan-mini-val">${ps.parcelas}x ${fmt(ps.valor)}</span>
          </div>
          <div class="plan-mini-price-row">
            <span class="plan-mini-period">Anual <span class="plan-mini-discount">-${descA}%</span></span>
            <span class="plan-mini-val">${pa.parcelas}x ${fmt(pa.valor)}</span>
          </div>
        </div>
        <div class="plan-mini-ads">+ ${fmt(pl.anunciosMes)}/mês em anúncios</div>
      </div>
      <div class="plan-mini-features">
        ${pl.entregas.map(e=>`<div class="plan-mini-feature"><span class="plan-mini-check">✓</span>${e.nome}</div>`).join('')}
      </div>
    </div>`;
  }).join('');
}

function toggleCompare(){
  const panel=document.getElementById('plan-compare-panel');
  if(panel.style.display==='none'){
    panel.style.display='block';
    setTimeout(()=>panel.scrollIntoView({behavior:'smooth',block:'nearest'}),100);
  } else {
    panel.style.display='none';
  }
}

// ═══════════════════════════════════════════
// TEXTO PERSONALIZADO DO PLANO
// ═══════════════════════════════════════════
function gerarTextoPlano(){
  const fat=D.fat,meta=D.meta,ocioso=D.ocioso,fonte=D.fonte;
  const tempo=D.tempo,prob=D.problemasIdentificados;
  const tentou=D.mktHist==='sim'||D.mktHist==='sem-retorno';
  const resultado=D.mktResultado||'';
  const mktGasto=D.mkt;
  const pk=D.plan.planoKey||'startLoc';
  const seg=D.catLabels.join(', ');
  const r=(s)=>s.replace(/\{EMPRESA\}/g,D.empresa).replace(/\{CIDADE\}/g,D.cidade).replace(/\{SEGMENTO\}/g,seg).replace(/\{FAT_ATUAL\}/g,fmt(fat)).replace(/\{META_FORMATADA\}/g,fmt(meta)).replace(/\{ocioso\}/g,ocioso+'%').replace(/\{tempo\}/g,tempo);

  if(pk==='startLoc'){
    if(fat<30000&&fonte==='indicacao') return r('A {EMPRESA} está começando a construir sua presença digital do zero — e o Start Loc é o ponto de partida ideal. Em vez de depender de quando alguém lembra de te recomendar, você vai ter um canal ativo gerando orçamentos toda semana em {CIDADE}.');
    if(fat<30000&&mktGasto===0) return r('Para a fase atual da {EMPRESA}, o Start Loc entrega o essencial: aparecer para quem já está pesquisando {SEGMENTO} em {CIDADE}, sem investimento excessivo antes de ver o primeiro retorno.');
    if(tentou&&(resultado.includes('sem-resultado')||resultado.includes('sem-retorno'))) return r('O que não funcionou antes foi marketing genérico, sem especialização em locação. O Start Loc da ODuo é construído com dados de +500 locadoras — cada campanha já sabe o que funciona no seu mercado antes de começar.');
    if(ocioso>=40) return r('{ocioso} da frota parada é o problema central da {EMPRESA} agora. O Start Loc ataca isso diretamente: uma fonte ativa de demanda por {SEGMENTO} em {CIDADE}, com rastreamento de cada lead até o contrato.');
    return r('O Start Loc foi estruturado para locadoras na fase de construção de demanda previsível. Para a {EMPRESA}, isso significa sair da dependência de indicação e criar um fluxo constante de orçamentos em {CIDADE}.');
  }
  if(pk==='turboLoc'){
    if(prob.presencaDigital.length>=2&&prob.geracaoDemanda.length>=2) return r('A {EMPRESA} identificou gargalos tanto na geração de demanda quanto na presença digital. O Turbo Loc ataca os dois ao mesmo tempo: Google, Facebook e Instagram rodando juntos, com conteúdo mensal construindo sua marca em {CIDADE} enquanto os anúncios trazem orçamentos hoje.');
    if(prob.atendimento.length>=2&&prob.geracaoDemanda.length>=1) return r('Você gera demanda, mas perde na velocidade de resposta. O Turbo Loc resolve os dois lados: mais leads chegando pelos 3 canais e IA de atendimento respondendo em menos de 2 minutos, 24 horas por dia — incluindo sábado à noite.');
    if(fat>=50000&&fat<150000&&ocioso>=20) return r('A {EMPRESA} tem estrutura para crescer — o que falta é volume de demanda. Com {ocioso} da frota disponível e o Turbo Loc operando em 3 canais, a meta de {META_FORMATADA} deixa de ser projeção e vira cronograma.');
    if(fonte==='indicacao'&&['5a10','10a20','20a30','mais30'].includes(tempo)) return r('Anos de mercado, reputação sólida, mas tudo dependendo de indicação. O Turbo Loc digitaliza o que você já construiu — e multiplica sem depender de quando alguém lembra de te recomendar.');
    if(prob.processoComercial.length>=2) return r('Você identificou gargalos no processo comercial — leads que chegam mas não fecham. O Turbo Loc inclui Soluções Comerciais e Raio-X de Conversões para rastrear onde estão os vazamentos e tapar um por um.');
    return r('O Turbo Loc foi estruturado para locadoras que querem escala com consistência. Para a {EMPRESA}, isso significa 3 canais de aquisição ativos, processo comercial implantado e dados claros toda semana — sem achismo.');
  }
  if(pk==='avancaLoc'){
    if(prob.escala.includes('Quero atender mais empresas e construtoras, não só pessoa física')&&fat>=100000) return r('A {EMPRESA} está pronta para o mercado corporativo. O Avança Loc inclui LinkedIn ADS para chegar nos decisores de construtoras e empreiteiros em {CIDADE} — o perfil de cliente que fecha contratos maiores e renova.');
    if(prob.escala.includes('Já tenho demanda, mas quero ser referência na minha região')&&fat>=150000) return r('Com {FAT_ATUAL}/mês, a {EMPRESA} não precisa provar que funciona — precisa dominar. O Avança Loc constrói SEO por equipamento, 8 publicações mensais e presença em 4 canais para que em {CIDADE} ninguém pense em {SEGMENTO} sem pensar em você.');
    if(ocioso<15&&meta>fat*1.5) return r('Frota praticamente toda alugada e meta ambiciosa. Para crescer daqui, a {EMPRESA} precisa de novos mercados — e o Avança Loc vai buscá-los: SEO orgânico, LinkedIn para B2B e IA de Prospecção Ativa que vai atrás do cliente antes de ele pesquisar.');
    if(fat>=200000) return r('{FAT_ATUAL}/mês é uma operação que exige o melhor nível de suporte. O Avança Loc entrega o máximo da ODuo: site com SEO, 4 plataformas de anúncio, 8 publicações mensais e IA que prospecta ativamente — tudo para proteger e multiplicar o que você já construiu.');
    return r('O Avança Loc foi construído para locadoras que querem ser referência no mercado regional. Para a {EMPRESA}, isso significa presença orgânica no Google, domínio nas redes e acesso ao mercado corporativo de {CIDADE}.');
  }
  return r('Com base nos problemas que você identificou e no perfil da {EMPRESA}, esse é o plano que a ODuo recomenda para transformar sua operação em {CIDADE} em uma máquina de geração de receita previsível.');
}

// ═══════════════════════════════════════════
// S6: PROJEÇÃO
// ═══════════════════════════════════════════
function buildS6Proj(){
  const fat=D.fat,g=D.growth,hasMeta=D.meta>D.fat;
  const pot6m=D.potencial6m||D.potencial; // Mesmo valor da página 2
  const receitaNaMesa=pot6m-fat;
  document.getElementById('proj-atual').textContent=fmt(fat);
  document.getElementById('proj-6m').textContent=fmt(pot6m);
  document.getElementById('proj-cresc').textContent=receitaNaMesa>0?'+'+fmt(receitaNaMesa)+'/mês':'+'+fmt(D.gap)+'/mês';
  document.getElementById('proj-note').textContent=hasMeta
    ?`A sua meta de ${fmt(D.meta)}/mês foi usada como destino da projeção. O potencial em 6 meses é de ${fmt(pot6m)}/mês — coerente com o diagnóstico inicial.`
    :`Projeção baseada em ${D.cases.length} case(s) de ${D.segLabel.toLowerCase()}. Crescimento conservador +${Math.round(g*100)}%.`;
  document.getElementById('chart-empresa-label').textContent=D.empresa+' com ODuo';
}

function buildProjectionChart(){
  const canvas=document.getElementById('projChart');
  if(projChartInst){projChartInst.destroy();projChartInst=null;}
  const fat=D.fat,g=D.growth;
  const labels=['Hoje','Mês 1','Mês 2','Mês 3','Mês 4','Mês 5','Mês 6'];
  const target=(D.potencial6m&&D.potencial6m>fat)?D.potencial6m:Math.round(fat*(1+g));
  const steps=[0,.15,.30,.50,.70,.85,1];
  const withOduo=steps.map(s=>Math.round(fat+(target-fat)*s));
  const withoutOduo=labels.map((_,i)=>Math.round(fat*(1+.005*i)));
  const datasets=[
    {label:'Sem ODuo',data:withoutOduo,borderColor:'#2A3550',backgroundColor:'transparent',
     borderWidth:2,borderDash:[6,4],pointRadius:4,pointBackgroundColor:'#2A3550',tension:.4},
    {label:D.empresa+' com ODuo',data:withOduo,borderColor:'#FF5E00',
     backgroundColor:'rgba(255,94,0,.08)',fill:true,borderWidth:3,
     pointRadius:5,pointBackgroundColor:'#FF5E00',tension:.4}
  ];
  if(D.meta>fat) datasets.push({
    label:'Sua meta: '+fmt(D.meta),data:labels.map(()=>D.meta),
    borderColor:'rgba(0,230,118,.5)',backgroundColor:'transparent',
    borderWidth:2,borderDash:[10,5],pointRadius:0,tension:0
  });
  projChartInst=new Chart(canvas,{type:'line',data:{labels,datasets},
    options:{responsive:true,maintainAspectRatio:false,
      animation:{duration:1800,easing:'easeInOutQuart'},
      plugins:{legend:{display:false},tooltip:{
        backgroundColor:'#0F1929',borderColor:'#1E2D4A',borderWidth:1,
        titleColor:'#F2EDE6',bodyColor:'#6B7E9F',padding:12,
        callbacks:{label:ctx=>' '+fmt(ctx.raw)}
      }},
      scales:{
        x:{grid:{color:'#1E2D4A'},ticks:{color:'#6B7E9F',font:{family:'Space Grotesk'}}},
        y:{grid:{color:'#1E2D4A'},ticks:{color:'#6B7E9F',font:{family:'Space Grotesk'},callback:v=>fmtK(v)}}
      }
    }
  });
}

// ═══════════════════════════════════════════
// S7: GARANTIA
// ═══════════════════════════════════════════
function buildS7Garantia(){
  const MKT_HIST_MSG={
    'nao':`Para uma locadora de <strong>${D.segLabel.toLowerCase()}</strong> em <strong>${D.cidade}</strong>, 50 oportunidades qualificadas em 90 dias é conservador — locadoras similares recebem isso em 45 dias.`,
    'sim':`Você já investiu em marketing antes — e agora vai fazer diferente. 50 oportunidades qualificadas garantidas em 90 dias, por contrato.`,
    'sem-retorno':`Você já tentou marketing e não viu retorno. Sabemos por quê — e isso não vai se repetir. 50 oportunidades em 90 dias, por contrato. Se não entregar, você não paga.`
  };
  document.getElementById('garantia-text').innerHTML=MKT_HIST_MSG[D.mktHist]||MKT_HIST_MSG['nao'];
  document.getElementById('garantia-pill-seg').textContent=D.catLabels.join(', ');
}

// ═══════════════════════════════════════════
// S8: FECHAMENTO
// ═══════════════════════════════════════════
function buildS8Close(){
  document.getElementById('close-empresa').textContent=D.empresa.toUpperCase();
  const prob=D.problemasIdentificados||{};
  const totalProb=Object.values(prob).reduce((s,a)=>(s+(a||[]).length),0);
  const potencial=D.potencial6m||D.potencial;
  const crescPct=D.fat>0?Math.round(((potencial-D.fat)/D.fat)*100):0;

  const checks=[
    `Locadora de ${D.catLabels.join(', ').toLowerCase()} — exatamente o nosso nicho`,
    `Faturamento atual de ${fmt(D.fat)}/mês — com potencial para ${fmt(potencial)}`,
    D.meta>D.fat?`Meta declarada de ${fmt(D.meta)}/mês — usada como destino da projeção`:null,
    D.ocioso>0?`${D.ocioso}% da frota ociosa — receita represada esperando ser ativada`:null,
    `${D.secoes.secoesAtivadas.length} soluções sob medida para as dores que você identificou`,
    `${D.plan.name} recomendado — ROI validado em +500 operações`,
    `50 oportunidades em 90 dias garantidas por contrato`
  ].filter(Boolean);
  document.getElementById('close-checks').innerHTML=checks.map(c=>`<div class="check-item">${c}</div>`).join('');

  // Texto resumo completo
  const summaryEl=document.getElementById('close-summary');
  if(summaryEl){
    let txt=`A ${D.empresa} fatura ${fmt(D.fat)}/mês em ${D.cidade} com ${D.catLabels.join(', ').toLowerCase()}. `;
    if(D.ocioso>=20) txt+=`${D.ocioso}% da frota está parada — são aproximadamente ${fmt(Math.round((potencial-D.fat)))}/mês em receita que não está sendo captada. `;
    if(totalProb>=6) txt+=`O diagnóstico identificou ${totalProb} pontos de atenção em ${Object.values(prob).filter(a=>(a||[]).length>0).length} áreas da operação. `;
    else if(totalProb>0) txt+=`${totalProb} pontos de melhoria foram mapeados no diagnóstico. `;
    if(D.fonte==='indicacao') txt+=`Hoje a demanda depende de indicação — o canal mais imprevisível que existe. `;
    txt+=`Com o ${D.plan.name}, a projeção é chegar em ${fmt(potencial)}/mês em 6 meses — um crescimento de +${crescPct}%.`;
    summaryEl.innerHTML=txt;
  }
}

// ═══════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════
function buildNavDots(){
  const cont=document.getElementById('nav-dots');
  cont.innerHTML='';
  for(let i=0;i<TOTAL_SECTIONS;i++){
    const d=document.createElement('div');
    d.className='nav-dot'+(i===0?' active':'');
    d.onclick=()=>showSection(i);
    cont.appendChild(d);
  }
}

function showSection(idx){
  const sections=document.querySelectorAll('.section');
  const prev=currentSection;
  currentSection=idx;
  sections.forEach((s,i)=>{
    s.classList.remove('active','exit-up');
    if(i===idx) s.classList.add('active');
    else if(i===prev && i<idx) s.classList.add('exit-up');
  });
  document.querySelectorAll('.nav-dot').forEach((d,i)=>d.classList.toggle('active',i===idx));
  document.getElementById('nav-counter').textContent=
    String(idx+1).padStart(2,'0')+'/'+String(TOTAL_SECTIONS).padStart(2,'0');

  const active=document.querySelector('.section.active');
  if(active){
    setTimeout(()=>{
      active.querySelectorAll('.reveal').forEach((el,i)=>setTimeout(()=>el.classList.add('shown'),i*80));
    },200);
  }

  // Section-specific triggers (by id)
  const activeId=active?active.id:'';
  if(activeId==='s6') setTimeout(buildProjectionChart,400);
  if(activeId==='s2'){
    setTimeout(()=>{
      countUp(document.getElementById('diag-atual'),D.fat);
      countUp(document.getElementById('diag-potencial'),D.potencial6m||D.potencial);
    },600);
  }
}

function navigate(dir){
  // If on custo section and going forward, advance internal steps first
  const activeEl=document.querySelector('.section.active');
  if(dir===1&&activeEl&&activeEl.id==='s-custo'&&custoStep<CUSTO_MAX_STEPS){
    handleCustoClick({target:activeEl,closest:()=>null});
    return;
  }
  const next=currentSection+dir;
  if(next<0||next>=TOTAL_SECTIONS) return;
  const curr=document.querySelector('.section.active');
  if(curr) curr.querySelectorAll('.reveal').forEach(el=>el.classList.remove('shown'));
  showSection(next);
}

function backToSetup(){
  document.getElementById('setup').classList.remove('hidden');
  document.getElementById('setup').style.display='flex';
  document.getElementById('presentation').style.display='none';
  document.getElementById('loading').style.display='none';
  wizGoTo(1);
}

document.addEventListener('keydown',e=>{
  if(document.getElementById('presentation').style.display!=='block') return;
  if(e.key==='ArrowRight'||e.key==='PageDown') navigate(1);
  if(e.key==='ArrowLeft'||e.key==='PageUp') navigate(-1);
});

document.addEventListener('DOMContentLoaded',calcROI);

// ═══════════════════════════════════════════
// DIAGNÓSTICO COMPLETO DA OPERAÇÃO
// ═══════════════════════════════════════════
function buildDiagCompleto(){
  const prob=D.problemasIdentificados||{};
  const fat=D.fat||0;
  const meta=D.meta||0;
  const ocioso=D.ocioso||0;
  const alugado=D.locado||0;
  const fonte=D.fonte||'';
  const tempo=D.tempo||'';
  const mktHist=D.mktHist||'nao';
  const mktRes=D.mktResultado||'';
  const cidade=D.cidade||'sua região';
  const seg=(D.catLabels||[]).join(', ')||D.segLabel||'seu segmento';
  const empresa=D.empresa||'Empresa';
  const nome=D.nome||empresa;

  const nDem=(prob.geracaoDemanda||[]).length;
  const nDig=(prob.presencaDigital||[]).length;
  const nAte=(prob.atendimento||[]).length;
  const nCom=(prob.processoComercial||[]).length;
  const nNum=(prob.visibilidadeNumeros||[]).length;
  const nEsc=(prob.escala||[]).length;
  const totalProb=nDem+nDig+nAte+nCom+nNum+nEsc;

  const TEMPO_LABELS={'menos1':'menos de 1 ano','1a3':'1 a 3 anos','3a5':'3 a 5 anos','5a10':'5 a 10 anos','mais10':'mais de 10 anos','10a20':'10 a 20 anos','20a30':'20 a 30 anos','mais30':'mais de 30 anos'};
  const FONTE_LABELS={'indicacao':'Indicação','olx':'OLX / Mercado Livre','organico':'Redes sociais orgânico','google':'Google','nenhuma':'Nenhuma fonte definida'};
  const tempoLabel=TEMPO_LABELS[tempo]||tempo||'não informado';
  const fonteLabel=FONTE_LABELS[fonte]||fonte||'não informada';
  const potencial=D.potencial6m||D.potencial;
  const receitaNaMesa=potencial-fat;
  const crescPct=fat>0?Math.round(((potencial-fat)/fat)*100):0;
  const receitaAnual=receitaNaMesa*12;
  const planNome=D.plan.nome||D.plan.name||'Método ODuo';

  document.getElementById('diag-full-empresa').textContent=empresa.toUpperCase()+'.';

  let gravidade='moderado';
  if(totalProb>=10||(ocioso>=40&&nDem>=2)) gravidade='crítico';
  else if(totalProb<=3&&ocioso<20) gravidade='leve';

  const introTexts={
    critico:`${nome}, o diagnóstico da ${empresa} revela um cenário que exige ação imediata. São ${totalProb} pontos de atenção identificados em ${contarAbasAtivas(prob)} áreas da operação — cada um deles com solução conhecida e testada em mais de 500 locadoras. Este relatório detalha a situação atual, as consequências de não agir, o plano de ação recomendado e a previsão de resultados para os próximos 6 a 12 meses.`,
    moderado:`${nome}, a análise da ${empresa} mostra uma operação com fundamentos, mas com gargalos que estão limitando o crescimento. ${totalProb} pontos de melhoria foram mapeados — e todos têm correção direta com o Método ODuo. Este relatório apresenta a análise completa com plano de ação e previsão de resultados.`,
    leve:`${nome}, a ${empresa} tem uma operação saudável com oportunidades claras de otimização. O diagnóstico abaixo detalha cada ponto de ajuste, o plano de ação e a projeção de crescimento até ${meta>fat?fmt(meta)+'/mês':'o próximo nível'}.`
  };
  document.getElementById('diag-full-intro').textContent=introTexts[gravidade];

  // ══════════════════════════════════════
  // 1. PERFIL DA EMPRESA
  // ══════════════════════════════════════
  const mktGastoLabel={'0':'Nenhum','500':'Até R$1.000/mês','3000':'R$1.000 a R$5.000/mês','7000':'Mais de R$5.000/mês'};
  const mktHistLabel={'nao':'Nunca investiu','sim':'Já investiu','sem-retorno':'Investiu sem retorno'};
  let perfilHTML=`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <div style="background:var(--bg);border-radius:10px;padding:16px">
        <div class="label" style="margin-bottom:10px">Dados da Operação</div>
        <div style="font-size:14px;color:var(--white);line-height:2">
          <strong>Empresa:</strong> ${empresa}<br>
          <strong>Responsável:</strong> ${nome}<br>
          <strong>Localização:</strong> ${cidade}<br>
          <strong>Segmento:</strong> ${seg}<br>
          <strong>Tempo de mercado:</strong> ${tempoLabel}
        </div>
      </div>
      <div style="background:var(--bg);border-radius:10px;padding:16px">
        <div class="label" style="margin-bottom:10px">Indicadores Financeiros</div>
        <div style="font-size:14px;color:var(--white);line-height:2">
          <strong>Faturamento atual:</strong> <span style="color:var(--accent)">${fmt(fat)}/mês</span><br>
          <strong>Meta declarada:</strong> <span style="color:var(--green)">${meta>0?fmt(meta)+'/mês':'Não informada'}</span><br>
          <strong>Frota alugada:</strong> ${alugado}%<br>
          <strong>Frota ociosa:</strong> <span style="color:${ocioso>=30?'var(--red)':ocioso>=15?'var(--accent)':'var(--green)'}">${ocioso}%</span><br>
          <strong>Principal fonte de clientes:</strong> ${fonteLabel}
        </div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px">
      <div style="background:var(--bg);border-radius:10px;padding:16px">
        <div class="label" style="margin-bottom:10px">Histórico de Marketing</div>
        <div style="font-size:14px;color:var(--white);line-height:2">
          <strong>Investimento atual:</strong> ${mktGastoLabel[String(D.mkt)]||'R$'+D.mkt+'/mês'}<br>
          <strong>Experiência anterior:</strong> ${mktHistLabel[mktHist]||'Não informado'}${mktRes?'<br><strong>Resultado:</strong> '+mktRes:''}
        </div>
      </div>
      <div style="background:var(--bg);border-radius:10px;padding:16px">
        <div class="label" style="margin-bottom:10px">Mapa de Problemas</div>
        <div style="font-size:14px;color:var(--white);line-height:2">
          <strong>Total de problemas:</strong> <span style="color:${totalProb>=8?'var(--red)':totalProb>=4?'var(--accent)':'var(--green)'}">${totalProb} em ${contarAbasAtivas(prob)} áreas</span><br>
          <strong>Gravidade geral:</strong> <span style="color:${gravidade==='crítico'?'var(--red)':gravidade==='moderado'?'var(--accent)':'var(--green)'}">${gravidade==='crítico'?'ALTA':gravidade==='moderado'?'MÉDIA':'BAIXA'}</span><br>
          <strong>Plano recomendado:</strong> <span style="color:var(--accent)">${planNome}</span>
        </div>
      </div>
    </div>`;
  document.getElementById('diag-perfil-empresa').innerHTML=perfilHTML;

  // ══════════════════════════════════════
  // 2. RESUMO EXECUTIVO
  // ══════════════════════════════════════
  const summaryHTML=`
    <div class="diag-summary-item ${fat<50000?'orange':'white'}"><div class="label">Faturamento</div><div class="num">${fmt(fat)}</div></div>
    <div class="diag-summary-item ${ocioso>=30?'red':ocioso>=15?'orange':'green'}"><div class="label">Frota ociosa</div><div class="num">${ocioso}%</div></div>
    <div class="diag-summary-item ${totalProb>=8?'red':totalProb>=4?'orange':'green'}"><div class="label">Problemas</div><div class="num">${totalProb}</div></div>
    <div class="diag-summary-item green"><div class="label">Potencial 6m</div><div class="num">${fmt(potencial)}</div></div>
    <div class="diag-summary-item orange"><div class="label">Receita/mesa</div><div class="num">${fmt(receitaNaMesa)}</div></div>
    <div class="diag-summary-item red"><div class="label">Perda/ano</div><div class="num">${fmt(receitaAnual)}</div></div>
    <div class="diag-summary-item ${gravidade==='crítico'?'red':gravidade==='moderado'?'orange':'green'}"><div class="label">Gravidade</div><div class="num">${gravidade==='crítico'?'ALTA':gravidade==='moderado'?'MÉDIA':'BAIXA'}</div></div>
    <div class="diag-summary-item green"><div class="label">Crescimento</div><div class="num">+${crescPct}%</div></div>
  `;
  document.getElementById('diag-summary-grid').innerHTML=summaryHTML;

  // ══════════════════════════════════════
  // 3. ANÁLISE FINANCEIRA
  // ══════════════════════════════════════
  let finHTML=`<div style="margin-bottom:16px"><strong class="accent-t">Situação financeira atual:</strong></div>`;
  finHTML+=`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:20px">
    <div style="background:var(--bg);border-radius:10px;padding:16px;text-align:center;border:1px solid var(--border)">
      <div class="label" style="margin-bottom:6px">Faturamento mensal</div>
      <div class="num" style="font-size:24px;font-weight:700;color:var(--accent)">${fmt(fat)}</div>
    </div>
    <div style="background:var(--bg);border-radius:10px;padding:16px;text-align:center;border:1px solid rgba(0,230,118,.3)">
      <div class="label" style="margin-bottom:6px">Potencial em 6 meses</div>
      <div class="num" style="font-size:24px;font-weight:700;color:var(--green)">${fmt(potencial)}</div>
    </div>
    <div style="background:var(--bg);border-radius:10px;padding:16px;text-align:center;border:1px solid rgba(255,68,68,.3)">
      <div class="label" style="margin-bottom:6px">Perda anual estimada</div>
      <div class="num" style="font-size:24px;font-weight:700;color:var(--red)">${fmt(receitaAnual)}</div>
    </div>
  </div>`;

  finHTML+=`<p><strong>Análise de capacidade ociosa:</strong> A ${empresa} opera com ${alugado}% da frota alugada e ${ocioso}% ociosa. `;
  if(ocioso>=40) finHTML+=`Isso representa um <strong class="red-t">desperdício severo de capacidade</strong>. Com a frota atual, a ${empresa} tem infraestrutura para gerar significativamente mais receita sem nenhum investimento em equipamentos novos. O problema não é o patrimônio — é a demanda que não está chegando.`;
  else if(ocioso>=20) finHTML+=`Há <strong class="accent-t">espaço relevante para crescimento</strong> sem investir em equipamentos novos. Ativar a demanda para essa capacidade ociosa é o caminho de maior ROI disponível para a ${empresa}.`;
  else finHTML+=`A frota está bem ocupada, o que indica uma operação saudável. O crescimento daqui depende de <strong class="green-t">aumentar ticket médio, conquistar clientes maiores ou expandir a frota</strong> com demanda já garantida.`;
  finHTML+=`</p>`;

  finHTML+=`<p style="margin-top:12px"><strong>Gap entre faturamento e meta:</strong> A ${empresa} fatura ${fmt(fat)}/mês e declarou meta de ${fmt(meta)}/mês — um gap de <strong class="accent-t">${fmt(receitaNaMesa)}/mês</strong> (${crescPct}% de crescimento). `;
  if(crescPct>100) finHTML+=`É uma meta agressiva, mas compatível com o que locadoras similares de ${seg} alcançaram com o Método ODuo. A chave está em combinar geração de demanda ativa com processo comercial estruturado.`;
  else if(crescPct>50) finHTML+=`Meta ambiciosa e realista. Locadoras de ${seg} com perfil similar alcançaram esse crescimento em 4 a 8 meses com o Método ODuo.`;
  else finHTML+=`Meta conservadora e altamente alcançável. Com as correções identificadas neste diagnóstico, esse patamar pode ser atingido em 3 a 4 meses.`;
  finHTML+=`</p>`;

  if(receitaAnual>0){
    finHTML+=`<div class="diag-verdict critical" style="margin-top:16px"><strong>Impacto de não agir:</strong> Cada mês que a ${empresa} opera no cenário atual representa ${fmt(receitaNaMesa)} em receita não captada. Em 12 meses, isso soma <strong>${fmt(receitaAnual)}</strong> — dinheiro que fica na mesa enquanto concorrentes em ${cidade} investem em presença digital.</div>`;
  }
  document.getElementById('diag-financeiro').innerHTML=finHTML;

  // ══════════════════════════════════════
  // 4-9. ANÁLISE POR PILAR (expandida)
  // ══════════════════════════════════════
  buildPilarAnalise('diag-pilar-demanda', prob.geracaoDemanda||[], 'Geração de Demanda', buildAnaliseDemanda);
  buildPilarAnalise('diag-pilar-digital', prob.presencaDigital||[], 'Presença Digital', buildAnaliseDigital);
  buildPilarAnalise('diag-pilar-atendimento', prob.atendimento||[], 'Atendimento', buildAnaliseAtendimento);
  buildPilarAnalise('diag-pilar-comercial', prob.processoComercial||[], 'Processo Comercial', buildAnaliseComercial);
  buildPilarAnalise('diag-pilar-numeros', prob.visibilidadeNumeros||[], 'Visibilidade dos Números', buildAnaliseNumeros);
  buildPilarAnalise('diag-pilar-escala', prob.escala||[], 'Escala', buildAnaliseEscala);

  // ══════════════════════════════════════
  // 10. PLANO DE AÇÃO CONSOLIDADO
  // ══════════════════════════════════════
  buildPlanoAcao();

  // ══════════════════════════════════════
  // 11. TIMELINE
  // ══════════════════════════════════════
  buildTimeline();

  // ══════════════════════════════════════
  // 12. PREVISÃO DE RESULTADOS
  // ══════════════════════════════════════
  buildPrevisao();

  // ══════════════════════════════════════
  // 13. PROGNÓSTICO
  // ══════════════════════════════════════
  buildPrognostico();

  function contarAbasAtivas(p){
    let c=0;
    if((p.geracaoDemanda||[]).length) c++;
    if((p.presencaDigital||[]).length) c++;
    if((p.atendimento||[]).length) c++;
    if((p.processoComercial||[]).length) c++;
    if((p.visibilidadeNumeros||[]).length) c++;
    if((p.escala||[]).length) c++;
    return c;
  }

  function buildPilarAnalise(elId, problemas, nomeAba, analysisFn){
    const el=document.getElementById(elId);
    const section=el.closest('.diag-full-section');
    if(!el) return;

    if(!problemas.length){
      section.classList.add('no-problems');
      section.classList.remove('has-problems');
      el.innerHTML=`
        <div class="diag-verdict ok">
          <strong>Status: ADEQUADO</strong><br>
          A ${empresa} não reportou gargalos em ${nomeAba.toLowerCase()}. Este pilar aparenta estar funcionando dentro dos padrões esperados para locadoras de ${seg} em ${cidade}.<br><br>
          <strong>Recomendação:</strong> Monitoramento contínuo via relatórios semanais da ODuo para identificar oportunidades de otimização e detectar eventuais degradações antes que impactem o faturamento.
        </div>`;
      return;
    }

    section.classList.add('has-problems');
    section.classList.remove('no-problems');

    let html='';
    // Problemas identificados
    html+=`<div style="margin-bottom:16px"><strong style="font-size:15px">${problemas.length} problema${problemas.length>1?'s':''} identificado${problemas.length>1?'s':''}:</strong></div>`;
    html+='<div class="diag-prob-list">';
    problemas.forEach(p=>{html+=`<div class="diag-prob-item">${p}</div>`;});
    html+='</div>';
    // Análise expandida com Situação, Consequências, Plano e Previsão
    html+=analysisFn(problemas);
    el.innerHTML=html;
  }

  function buildAnaliseDemanda(probs){
    let a='<div style="margin-top:16px">';
    const depInd=probs.some(p=>p.includes('indicação'));
    const irreg=probs.some(p=>p.includes('semanas'));
    const semG=probs.some(p=>p.includes('Google'));
    const naoSabe=probs.some(p=>p.includes('quantas pessoas'));
    const sev=probs.length>=3?'critical':probs.length>=2?'warning':'ok';

    // SITUAÇÃO
    a+=`<div style="background:var(--bg);border-radius:10px;padding:16px;margin-bottom:16px;border-left:3px solid var(--accent)">`;
    a+=`<div style="font-weight:700;color:var(--accent);margin-bottom:8px;font-size:13px;letter-spacing:1px">SITUAÇÃO ATUAL</div>`;
    if(depInd&&ocioso>=30) a+=`<p>A ${empresa} opera com ${ocioso}% da frota ociosa e depende exclusivamente de indicação para gerar demanda. Esse é o cenário mais comum — e mais custoso — que a ODuo encontra em locadoras de ${seg}. O faturamento atual de ${fmt(fat)}/mês está limitado não pela capacidade operacional, mas pela ausência de um canal ativo de aquisição de clientes em ${cidade}.</p>`;
    else if(depInd) a+=`<p>A principal fonte de receita da ${empresa} depende de quando terceiros lembram de recomendar seus serviços. Em ${cidade}, o mercado de ${seg} tem demanda ativa — pessoas pesquisando locação todos os dias — e a ${empresa} não está captando nenhuma dessas oportunidades.</p>`;
    else if(irreg) a+=`<p>O volume de orçamentos da ${empresa} oscila entre semanas cheias e semanas vazias. Esse padrão indica demanda passiva: quando alguém lembra ou encontra a locadora por acaso, o telefone toca. Quando não, silêncio. Em ${cidade}, concorrentes com tráfego pago recebem orçamentos todos os dias — inclusive nos dias em que a ${empresa} não recebe nenhum.</p>`;
    else a+=`<p>A ${empresa} apresenta sinais de geração de demanda insuficiente para sustentar o crescimento desejado de ${fmt(fat)}/mês para ${fmt(meta)}/mês. O fluxo atual de orçamentos não é controlado pela empresa — depende de fatores externos.</p>`;
    if(semG) a+=`<p style="margin-top:8px">Adicionalmente, a ${empresa} não aparece nas buscas do Google para termos de ${seg} em ${cidade}. Isso significa que 100% da demanda digital ativa na região está sendo capturada por concorrentes.</p>`;
    if(naoSabe) a+=`<p style="margin-top:8px">A ${empresa} não possui dados sobre o volume de buscas do seu segmento na região, o que impossibilita dimensionar o tamanho real da oportunidade de mercado digital.</p>`;
    a+=`</div>`;

    // CONSEQUÊNCIAS
    a+=`<div style="background:rgba(255,68,68,.06);border-radius:10px;padding:16px;margin-bottom:16px;border-left:3px solid var(--red)">`;
    a+=`<div style="font-weight:700;color:var(--red);margin-bottom:8px;font-size:13px;letter-spacing:1px">CONSEQUÊNCIAS SE NÃO CORRIGIDO</div>`;
    a+=`<ul style="list-style:none;padding:0;font-size:14px;line-height:1.8;color:var(--muted)">`;
    a+=`<li>• Faturamento permanece estagnado em ${fmt(fat)}/mês sem perspectiva de crescimento orgânico</li>`;
    if(ocioso>=20) a+=`<li>• ${ocioso}% da frota continua parada, representando ~${fmt(receitaNaMesa)}/mês em receita não captada</li>`;
    a+=`<li>• Concorrentes em ${cidade} que investem em tráfego pago absorvem progressivamente a demanda do mercado</li>`;
    if(depInd) a+=`<li>• Risco de queda abrupta no faturamento caso uma fonte de indicação se perca (mudança de fornecedor, fechamento de parceiro)</li>`;
    a+=`<li>• Em 12 meses sem ação: perda estimada de <strong style="color:var(--red)">${fmt(receitaAnual)}</strong> em receita não captada</li>`;
    a+=`</ul></div>`;

    // PLANO DE AÇÃO ESPECÍFICO
    a+=`<div style="background:rgba(0,230,118,.04);border-radius:10px;padding:16px;margin-bottom:16px;border-left:3px solid var(--green)">`;
    a+=`<div style="font-weight:700;color:var(--green);margin-bottom:8px;font-size:13px;letter-spacing:1px">PLANO DE AÇÃO — DEMANDA</div>`;
    a+=`<div style="font-size:14px;line-height:1.8;color:var(--white)">`;
    a+=`<strong>Semana 1-2:</strong> Estruturação de campanhas de tráfego pago no Google Ads para termos de alta intenção de compra: "locação de ${seg} em ${cidade}", "aluguel de ${seg} ${cidade}" e variações. Definição de orçamento inicial recomendado: ${fmt(D.plan.anunciosMes||2500)}/mês.<br><br>`;
    a+=`<strong>Semana 3-4:</strong> Ativação de campanhas em Facebook/Instagram para captura de demanda latente — pessoas que precisarão de ${seg} nas próximas semanas mas ainda não pesquisaram. Segmentação por perfil: construtoras, empreiteiros, gestores de obra em ${cidade} e região.<br><br>`;
    a+=`<strong>Mês 2-3:</strong> Otimização baseada em dados reais: ajuste de palavras-chave, negativação de termos irrelevantes, redistribuição de verba entre canais com melhor CPL. Meta: estabilizar fluxo de ${Math.round((D.plan.anunciosMes||2500)/(D.cplMedio||15))} leads qualificados/mês.<br><br>`;
    a+=`<strong>Mês 4-6:</strong> Escala controlada — aumento gradual de verba nos canais validados. Implementação de remarketing para reengajar visitantes que não converteram. Projeção: atingir ${fmt(potencial)}/mês.`;
    a+=`</div></div>`;

    // PREVISÃO DE RESULTADOS
    a+=`<div style="background:var(--bg);border-radius:10px;padding:16px;margin-bottom:16px;border:1px solid var(--border)">`;
    a+=`<div style="font-weight:700;color:var(--white);margin-bottom:8px;font-size:13px;letter-spacing:1px">PREVISÃO DE RESULTADOS — DEMANDA</div>`;
    const leadsEst=Math.round((D.plan.anunciosMes||2500)/(D.cplMedio||15));
    a+=`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:8px">`;
    a+=`<div style="text-align:center;padding:12px;background:var(--bg2);border-radius:8px"><div class="label" style="margin-bottom:4px">Mês 1</div><div class="num" style="font-size:18px;color:var(--accent)">${Math.round(leadsEst*0.6)} leads</div></div>`;
    a+=`<div style="text-align:center;padding:12px;background:var(--bg2);border-radius:8px"><div class="label" style="margin-bottom:4px">Mês 3</div><div class="num" style="font-size:18px;color:var(--accent)">${leadsEst} leads</div></div>`;
    a+=`<div style="text-align:center;padding:12px;background:var(--bg2);border-radius:8px"><div class="label" style="margin-bottom:4px">Mês 6</div><div class="num" style="font-size:18px;color:var(--green)">${Math.round(leadsEst*1.3)} leads</div></div>`;
    a+=`</div></div>`;

    const verd={critical:`Situação crítica. A geração de demanda é o pilar mais comprometido. Sem ação imediata, a tendência é queda progressiva.`,warning:`Atenção necessária. A demanda está parcialmente comprometida. Correção rápida com tráfego pago direcionado é viável.`,ok:`Ponto de ajuste identificado. Intervenção pontual pode estabilizar o fluxo de orçamentos.`};
    a+=`<div class="diag-verdict ${sev}"><strong>Veredito:</strong> ${verd[sev]}</div></div>`;
    return a;
  }

  function mkSection(title,color,content){return `<div style="background:var(--bg);border-radius:10px;padding:16px;margin-bottom:16px;border-left:3px solid ${color}"><div style="font-weight:700;color:${color};margin-bottom:8px;font-size:13px;letter-spacing:1px">${title}</div>${content}</div>`;}

  function buildAnaliseDigital(probs){
    let a='<div style="margin-top:16px">';
    const semSite=probs.some(p=>p.includes('site'));
    const semGMN=probs.some(p=>p.includes('Google Meu Negócio'));
    const semAds=probs.some(p=>p.includes('anúncios pagos'));
    const redes=probs.some(p=>p.includes('redes sociais'));
    const conc=probs.some(p=>p.includes('concorrentes'));
    let crit=0; if(semSite) crit++; if(semGMN) crit++; if(semAds) crit++;
    const sev=crit>=3?'critical':probs.length>=3?'warning':'ok';

    a+=mkSection('SITUAÇÃO ATUAL','var(--accent)',`<p>${crit>=3?`A ${empresa} tem <strong class="red-t">ausência quase total de presença digital</strong>. Sem site otimizado, sem Google Meu Negócio e sem anúncios pagos, a locadora é completamente invisível para quem pesquisa ${seg} em ${cidade}. Cada uma das centenas de buscas mensais por locação na região resulta em visita a um concorrente.`:semSite?`Sem site otimizado para conversão, mesmo que a ${empresa} atraia visitantes por outros meios, não há página preparada para transformar interesse em pedido de orçamento. O tráfego se perde.`:semGMN?`O Google Meu Negócio é a vitrine gratuita mais poderosa para locadoras locais. Sem ele, a ${empresa} perde a fonte de leads com menor custo por aquisição em ${cidade}.`:`A presença digital da ${empresa} apresenta lacunas que estão limitando o alcance em ${cidade}.`}</p>${conc?`<p style="margin-top:8px">Concorrentes já estão posicionados acima da ${empresa} no Google — captando a demanda que pertence à sua região.</p>`:''}${redes?`<p style="margin-top:8px">Redes sociais inativas transmitem imagem de empresa desatualizada ao mercado de ${cidade}.</p>`:''}`);

    a+=mkSection('CONSEQUÊNCIAS SE NÃO CORRIGIDO','var(--red)',`<ul style="list-style:none;padding:0;font-size:14px;line-height:1.8;color:var(--muted)"><li>• Invisibilidade total para clientes que pesquisam ${seg} online em ${cidade}</li>${semSite?'<li>• Tráfego pago sem landing page = dinheiro jogado fora (cliques sem conversão)</li>':''}${semGMN?`<li>• Perda da fonte de leads com menor custo: buscas locais no Google Maps</li>`:''}${conc?'<li>• Distância para concorrentes digitais aumenta a cada semana sem ação</li>':''}${redes?'<li>• Percepção de mercado negativa — empresa vista como inativa ou amadora</li>':''}<li>• Custo de aquisição de cada cliente aumenta progressivamente</li></ul>`);

    a+=mkSection('PLANO DE AÇÃO — PRESENÇA DIGITAL','var(--green)',`<div style="font-size:14px;line-height:1.8;color:var(--white)">${semSite?`<strong>Semana 1:</strong> Criação de Landing Page otimizada para locação de ${seg} — cada elemento pensado para converter visitante em pedido de orçamento.<br><br>`:''}<strong>Semana 1-2:</strong> Implementação e otimização completa do Google Meu Negócio: fotos profissionais, categorias corretas, horários, descrição com palavras-chave de ${seg} em ${cidade}.<br><br>${redes?`<strong>Mês 1-2:</strong> Ativação de redes sociais com calendário de 4 publicações/mês — conteúdo profissional que posiciona a ${empresa} como referência em ${seg}.<br><br>`:''}<strong>Mês 2-6:</strong> SEO contínuo — otimização de conteúdo para ranquear organicamente para termos de alta conversão em ${cidade}.</div>`);

    a+=`<div class="diag-verdict ${sev}"><strong>Veredito:</strong> ${sev==='critical'?`Presença digital inexistente. Pilar com maior potencial de retorno rápido — cada ação gera resultado imediato.`:sev==='warning'?`Presença digital parcial. Otimização e ativação resolveriam em 30-60 dias.`:`Ajuste pontual. A base existe, precisa de otimização.`}</div></div>`;
    return a;
  }

  function buildAnaliseAtendimento(probs){
    let a='<div style="margin-top:16px">';
    const demora=probs.some(p=>p.includes('Demoro'));const conc=probs.some(p=>p.includes('concorrente respondeu'));const ded=probs.some(p=>p.includes('dedicado'));const somem=probs.some(p=>p.includes('somem'));
    const sev=probs.length>=3?'critical':probs.length>=2?'warning':'ok';

    a+=mkSection('SITUAÇÃO ATUAL','var(--accent)',`<p>${demora&&conc?`A ${empresa} está perdendo contratos por velocidade — não por preço ou qualidade. No mercado de ${seg}, pesquisas mostram que <strong class="red-t">78% dos contratos vão para quem responde primeiro</strong>. Leads que chegam fora do horário comercial ficam sem resposta até o dia seguinte — quando o concorrente em ${cidade} já fechou.`:demora?`Leads fora do horário comercial ficam sem resposta. Em ${cidade}, o concorrente que responde em 2 minutos captura o contrato antes de você ver a mensagem.`:somem?`Leads somem após o primeiro contato — sintoma clássico de falta de sequência de acompanhamento automatizada.`:`O atendimento da ${empresa} apresenta gargalos que impactam a conversão de leads em contratos.`}</p>${ded?`<p style="margin-top:8px">Sem pessoa ou sistema dedicado, oportunidades comerciais são tratadas como interrupção da rotina — não como a atividade mais importante do negócio.</p>`:''}`);

    a+=mkSection('CONSEQUÊNCIAS SE NÃO CORRIGIDO','var(--red)',`<ul style="list-style:none;padding:0;font-size:14px;line-height:1.8;color:var(--muted)"><li>• Cada lead não respondido em 5 minutos tem 80% menos chance de fechar</li>${demora?'<li>• Leads noturnos e de fim de semana (30-40% do total) são perdidos sistematicamente</li>':''}${conc?'<li>• Concorrentes com resposta rápida captam os clientes que deveriam ser seus</li>':''}${somem?'<li>• Investimento em tráfego pago desperdiçado — leads gerados mas não convertidos</li>':''}<li>• Taxa de conversão estagnada independente do volume de leads gerados</li></ul>`);

    a+=mkSection('PLANO DE AÇÃO — ATENDIMENTO','var(--green)',`<div style="font-size:14px;line-height:1.8;color:var(--white)"><strong>Semana 1:</strong> Implementação da IA de Atendimento ODuo no WhatsApp — resposta automática em menos de 2 minutos, 24h/dia, 7 dias/semana. A IA qualifica o lead, responde dúvidas sobre ${seg} e entrega no seu WhatsApp apenas leads prontos para fechar.<br><br><strong>Semana 2:</strong> Configuração de scripts de qualificação personalizados para ${seg} — perguntas sobre tipo de equipamento, prazo, local da obra, orçamento.<br><br><strong>Mês 1-2:</strong> Otimização da IA com base nos dados reais de atendimento — refinamento de respostas, identificação de objeções mais comuns, melhoria contínua da taxa de qualificação.<br><br><strong>Resultado esperado:</strong> Tempo de resposta de horas para <strong class="green-t">menos de 2 minutos</strong>. Atendimento 24/7 sem custo de equipe adicional.</div>`);

    a+=`<div class="diag-verdict ${sev}"><strong>Veredito:</strong> ${sev==='critical'?`Vazamento grave. A IA de Atendimento resolve em 48h — resposta em 2 minutos, 24/7.`:sev==='warning'?`Atendimento comprometido. Automação parcial traria ganho imediato.`:`Ponto de melhoria com solução direta.`}</div></div>`;
    return a;
  }

  function buildAnaliseComercial(probs){
    let a='<div style="margin-top:16px">';
    const fu=probs.some(p=>p.includes('follow-up'));const sc=probs.some(p=>p.includes('script'));const tx=probs.some(p=>p.includes('quantos orçamentos'));const proc=probs.some(p=>p.includes('falta de processo'));
    const sev=probs.length>=3?'critical':probs.length>=2?'warning':'ok';

    a+=mkSection('SITUAÇÃO ATUAL','var(--accent)',`<p>${fu&&sc?`A ${empresa} opera sem método comercial: orçamentos enviados sem acompanhamento e vendedores sem roteiro. O resultado depende do humor e memória de quem atende. Em locadoras de ${seg}, a taxa de fechamento com processo é <strong class="green-t">3x maior</strong> que sem.`:fu?`Orçamento enviado sem follow-up estruturado. O cliente que disse "vou pensar" precisa de 3 a 5 contatos para fechar — a ${empresa} está fazendo zero.`:tx?`Sem conhecer a taxa de conversão, a ${empresa} não sabe se o problema é gerar mais leads ou converter melhor os que já chegam.`:`O processo comercial apresenta gargalos que reduzem a taxa de fechamento.`}</p>${proc?`<p style="margin-top:8px">Locações perdidas por falta de processo têm solução direta: scripts, cadências de follow-up e método testado em +500 locadoras.</p>`:''}`);

    a+=mkSection('CONSEQUÊNCIAS SE NÃO CORRIGIDO','var(--red)',`<ul style="list-style:none;padding:0;font-size:14px;line-height:1.8;color:var(--muted)">${fu?'<li>• Orçamentos enviados viram "lixo" — cliente some e nunca mais é contactado</li>':''}${sc?'<li>• Cada vendedor negocia de forma diferente — resultado imprevisível</li>':''}${tx?'<li>• Impossível otimizar o que não é medido — taxa de conversão desconhecida</li>':''}<li>• Investimento em geração de demanda desperdiçado na etapa de fechamento</li><li>• Receita perdida por incompetência de processo, não por falta de mercado</li></ul>`);

    a+=mkSection('PLANO DE AÇÃO — PROCESSO COMERCIAL','var(--green)',`<div style="font-size:14px;line-height:1.8;color:var(--white)"><strong>Semana 1:</strong> Implantação de scripts de venda testados em +500 locadoras de ${seg} — roteiro completo do primeiro contato ao fechamento.<br><br><strong>Semana 2:</strong> Configuração de cadência de follow-up: sequência de 5 contatos (WhatsApp, ligação, mensagem) com intervalos otimizados para ${seg}.<br><br><strong>Mês 1:</strong> Implementação do Raio-X de Conversões — rastreamento de cada orçamento: enviado → visualizado → negociado → fechado ou perdido (com motivo).<br><br><strong>Mês 2-6:</strong> Otimização contínua com base nos dados: identificação dos motivos de perda, ajuste de scripts, treinamento da equipe.<br><br><strong>Resultado esperado:</strong> Taxa de fechamento aumentada em <strong class="green-t">2x a 3x</strong> em 90 dias.</div>`);

    a+=`<div class="diag-verdict ${sev}"><strong>Veredito:</strong> ${sev==='critical'?`Processo ausente. A ${empresa} perde receita por falta de método, não de mercado.`:sev==='warning'?`Processo incompleto. Lacunas entre orçamento e contrato.`:`Ajuste pode aumentar conversão sem gerar um lead a mais.`}</div></div>`;
    return a;
  }

  function buildAnaliseNumeros(probs){
    let a='<div style="margin-top:16px">';
    const fun=probs.some(p=>p.includes('funil'));const ras=probs.some(p=>p.includes('rastrear'));const dem=probs.some(p=>p.includes('qual equipamento'));const ben=probs.some(p=>p.includes('comparado ao mercado'));
    const sev=probs.length>=3?'critical':probs.length>=2?'warning':'ok';

    a+=mkSection('SITUAÇÃO ATUAL','var(--accent)',`<p>${fun&&ras?`A ${empresa} não rastreia de onde vêm os clientes nem onde se perdem no funil. Qualquer investimento em marketing é feito às cegas. Para uma operação de ${fmt(fat)}/mês, <strong class="red-t">decisões sem dados custam caro</strong>.`:fun?`Sem visibilidade do funil, a ${empresa} não sabe em qual etapa perde mais leads: atração, atendimento ou fechamento.`:`A ${empresa} opera com dados insuficientes para tomada de decisão otimizada.`}</p>${dem?`<p style="margin-top:8px">Sem dados de demanda por equipamento em ${cidade}, a alocação de verba é feita no escuro.</p>`:''}${ben?`<p style="margin-top:8px">Sem benchmark, a ${empresa} não sabe se seus números são bons ou ruins comparados a locadoras similares.</p>`:''}`);

    a+=mkSection('CONSEQUÊNCIAS SE NÃO CORRIGIDO','var(--red)',`<ul style="list-style:none;padding:0;font-size:14px;line-height:1.8;color:var(--muted)"><li>• Investimentos em marketing sem mensuração de retorno</li>${fun?'<li>• Impossível identificar gargalos no funil de vendas</li>':''}${ras?'<li>• Clientes chegam sem origem conhecida — impossível replicar o que funciona</li>':''}${dem?'<li>• Verba alocada igualmente para equipamentos com demanda desigual</li>':''}<li>• Decisões estratégicas baseadas em intuição, não em dados</li></ul>`);

    a+=mkSection('PLANO DE AÇÃO — INTELIGÊNCIA DE DADOS','var(--green)',`<div style="font-size:14px;line-height:1.8;color:var(--white)"><strong>Semana 1:</strong> Implementação do Raio-X de Conversões — rastreamento completo: origem do lead → canal → atendimento → orçamento → fechamento.<br><br><strong>Semana 2:</strong> Ativação da IA Especialista ODuo — cruzamento dos dados da ${empresa} com +500 locadoras para revelar demanda por equipamento em ${cidade}, sazonalidade e benchmarks.<br><br><strong>Mês 1+:</strong> Relatório semanal Inteligência ODuo — diagnóstico, gargalos e plano de ação concreto toda semana. Não é PDF com gráfico bonito — é instrução clara do que ajustar.<br><br><strong>Resultado esperado:</strong> Decisões baseadas em dados reais em <strong class="green-t">7 dias</strong>.</div>`);

    a+=`<div class="diag-verdict ${sev}"><strong>Veredito:</strong> ${sev==='critical'?`Operação sem dados. Raio-X + IA Especialista resolvem na primeira semana.`:sev==='warning'?`Visibilidade parcial. Rastreamento completo é prioritário.`:`Ajustes pontuais na coleta de dados.`}</div></div>`;
    return a;
  }

  function buildAnaliseEscala(probs){
    let a='<div style="margin-top:16px">';
    const b2b=probs.some(p=>p.includes('empresas e construtoras'));const eqp=probs.some(p=>p.includes('equipamento parado'));const cresc=probs.some(p=>p.includes('não sei por onde'));const ref=probs.some(p=>p.includes('referência'));
    const sev=probs.length>=3?'critical':probs.length>=2?'warning':'ok';

    a+=mkSection('SITUAÇÃO ATUAL','var(--accent)',`<p>${b2b&&fat>=100000?`Com ${fmt(fat)}/mês, a ${empresa} tem estrutura para acessar o mercado corporativo em ${cidade}. Construtoras e empreiteiros pagam mais, renovam contrato e dão previsibilidade — mas não estão no Instagram. Estão no LinkedIn e no Google pesquisando termos técnicos de ${seg}.`:eqp&&ocioso>=25?`${ocioso}% de frota parada com desejo de escalar: o equipamento existe, a capacidade existe, mas a demanda não chega. A ${empresa} tem o "estoque" — falta o "balcão digital".`:cresc?`Vontade de crescer sem direção clara. A ${empresa} precisa de um plano sequencial: primeiro demanda, depois processo, depois escala.`:ref?`Ser referência em ${seg} em ${cidade} exige presença constante: conteúdo, anúncios, SEO, GMN. Autoridade se constrói mês a mês.`:`A ${empresa} demonstra ambição de crescimento que exige estruturação digital.`}</p>`);

    a+=mkSection('CONSEQUÊNCIAS SE NÃO CORRIGIDO','var(--red)',`<ul style="list-style:none;padding:0;font-size:14px;line-height:1.8;color:var(--muted)">${eqp?`<li>• Equipamentos ociosos continuam gerando custo sem receita (manutenção, depreciação, espaço)</li>`:''}<li>• Concorrentes mais jovens e digitalizados absorvem market share em ${cidade}</li>${b2b?'<li>• Mercado corporativo (maior ticket, maior recorrência) permanece inacessível</li>':''}<li>• Crescimento limitado ao que a indicação e a sorte trazem</li>${ref?'<li>• Posição de referência regional fica com quem investir primeiro em presença digital</li>':''}</ul>`);

    a+=mkSection('PLANO DE AÇÃO — ESCALA','var(--green)',`<div style="font-size:14px;line-height:1.8;color:var(--white)">${b2b?`<strong>Mês 1-2:</strong> Ativação de LinkedIn ADS para atingir decisores corporativos em ${cidade}: engenheiros, gerentes de suprimentos, sócios de construtoras.<br><br>`:''}<strong>Mês 1-3:</strong> Construção de presença orgânica com conteúdo profissional — posicionar a ${empresa} como especialista em ${seg} na região.<br><br>${eqp?`<strong>Mês 2-4:</strong> IA de Prospecção Ativa — a IA vai atrás de leads frios, reengaja quem pediu orçamento e não fechou, mantém a ${empresa} na mente do cliente.<br><br>`:''}<strong>Mês 3-6:</strong> SEO por equipamento — uma página dedicada para cada tipo de ${seg}, otimizada para ranquear organicamente. Ativo digital que trabalha 24h sem custo por clique.<br><br><strong>Resultado esperado:</strong> Expansão de canais de aquisição e acesso a clientes de maior ticket em <strong class="green-t">3 a 6 meses</strong>.</div>`);

    a+=`<div class="diag-verdict ${sev}"><strong>Veredito:</strong> ${sev==='critical'?`Ambição de escala com gargalos. O plano endereça na sequência correta.`:sev==='warning'?`Potencial claro. Ajustes permitem aceleração sustentável.`:`Posicionamento adequado para crescimento gradual.`}</div></div>`;
    return a;
  }

  // ══════════════════════════════════════
  // 10. PLANO DE AÇÃO CONSOLIDADO
  // ══════════════════════════════════════
  function buildPlanoAcao(){
    const el=document.getElementById('diag-plano-acao');
    let h=`<p style="font-size:15px;margin-bottom:20px">Com base nos <strong>${totalProb} problemas identificados</strong> em <strong>${contarAbasAtivas(prob)} áreas</strong> da operação da ${empresa}, este é o plano de ação consolidado, organizado por prioridade:</p>`;

    const acoes=[];
    if(nDem>0) acoes.push({pri:1,icon:'📡',area:'Geração de Demanda',acao:'Ativação de tráfego pago no Google Ads + Facebook/Instagram para ${seg} em ${cidade}',prazo:'Semana 1-2',impacto:'Fluxo previsível de orçamentos — saída da dependência de indicação'});
    if(nDig>0){
      if((prob.presencaDigital||[]).some(p=>p.includes('site'))) acoes.push({pri:1,icon:'🌐',area:'Landing Page',acao:'Criação de página de captura otimizada para conversão',prazo:'Semana 1',impacto:'Cada visitante tem 3x mais chance de pedir orçamento'});
      if((prob.presencaDigital||[]).some(p=>p.includes('Google Meu Negócio'))) acoes.push({pri:1,icon:'📍',area:'Google Meu Negócio',acao:'Implementação e otimização completa do perfil',prazo:'Semana 1-2',impacto:'Fonte de leads com menor custo por aquisição'});
      if((prob.presencaDigital||[]).some(p=>p.includes('redes sociais'))) acoes.push({pri:2,icon:'📱',area:'Redes Sociais',acao:'Calendário de 4+ publicações/mês com foto e vídeo profissional',prazo:'Mês 1+',impacto:'Construção de autoridade e reconhecimento de marca'});
    }
    if(nAte>0) acoes.push({pri:1,icon:'🤖',area:'IA de Atendimento',acao:'Implementação de IA no WhatsApp — resposta em < 2min, 24/7',prazo:'Semana 1',impacto:'Eliminação de leads perdidos por demora na resposta'});
    if(nCom>0){
      acoes.push({pri:2,icon:'📋',area:'Scripts de Venda',acao:'Implantação de roteiros de venda testados em +500 locadoras',prazo:'Semana 2',impacto:'Padronização do processo — resultado independe de quem atende'});
      acoes.push({pri:2,icon:'🔄',area:'Follow-up Estruturado',acao:'Cadência de 5 contatos automatizados para cada orçamento enviado',prazo:'Semana 2-3',impacto:'Taxa de fechamento 2x a 3x maior'});
    }
    if(nNum>0){
      acoes.push({pri:2,icon:'🔍',area:'Raio-X de Conversões',acao:'Rastreamento completo: origem → atendimento → orçamento → contrato',prazo:'Semana 1',impacto:'Visibilidade total do funil — decisões baseadas em dados'});
      acoes.push({pri:3,icon:'🧠',area:'IA Especialista',acao:'Cruzamento com dados de +500 locadoras: demanda, sazonalidade, benchmarks',prazo:'Semana 2+',impacto:'Inteligência competitiva exclusiva do setor'});
    }
    if(nEsc>0&&(prob.escala||[]).some(p=>p.includes('empresas'))) acoes.push({pri:3,icon:'💼',area:'LinkedIn ADS',acao:'Campanhas para decisores corporativos: construtoras e empreiteiros',prazo:'Mês 2+',impacto:'Acesso ao mercado B2B — maior ticket e recorrência'});
    acoes.push({pri:3,icon:'📊',area:'Inteligência ODuo',acao:'Relatório semanal com diagnóstico, gargalos e plano de ação',prazo:'Toda semana',impacto:'Acompanhamento contínuo — cada semana otimizada'});

    acoes.sort((a,b)=>a.pri-b.pri);
    const priLabels={1:'🔴 PRIORIDADE MÁXIMA',2:'🟠 PRIORIDADE ALTA',3:'🟢 COMPLEMENTAR'};
    let lastPri=0;
    acoes.forEach(ac=>{
      if(ac.pri!==lastPri){
        lastPri=ac.pri;
        h+=`<div style="font-family:var(--font-d);font-size:16px;color:${ac.pri===1?'var(--red)':ac.pri===2?'var(--accent)':'var(--green)'};margin:20px 0 12px;letter-spacing:1px">${priLabels[ac.pri]}</div>`;
      }
      h+=`<div style="display:grid;grid-template-columns:40px 1fr;gap:12px;padding:12px;background:var(--bg);border-radius:8px;margin-bottom:8px;border:1px solid var(--border)">
        <div style="font-size:24px;text-align:center;padding-top:4px">${ac.icon}</div>
        <div>
          <div style="font-weight:700;font-size:15px;color:var(--white);margin-bottom:4px">${ac.area}</div>
          <div style="font-size:14px;color:var(--muted);line-height:1.6">${ac.acao.replace(/\$\{seg\}/g,seg).replace(/\$\{cidade\}/g,cidade)}</div>
          <div style="display:flex;gap:20px;margin-top:8px;font-size:12px">
            <span style="color:var(--accent)">⏱ ${ac.prazo}</span>
            <span style="color:var(--green)">→ ${ac.impacto}</span>
          </div>
        </div>
      </div>`;
    });
    el.innerHTML=h;
  }

  // ══════════════════════════════════════
  // 11. TIMELINE DE IMPLEMENTAÇÃO
  // ══════════════════════════════════════
  function buildTimeline(){
    const el=document.getElementById('diag-timeline');
    const phases=[
      {period:'SEMANA 1-2',title:'Estruturação e Ativação',color:'var(--accent)',items:[
        'Setup completo: Landing Page, Google Meu Negócio, IA de Atendimento',
        'Primeira campanha de tráfego pago no ar',
        'Scripts de venda e cadência de follow-up implantados',
        'Raio-X de Conversões ativado — rastreamento desde o dia 1',
        `Primeiros leads para ${seg} em ${cidade} começam a chegar`
      ]},
      {period:'MÊS 1-2',title:'Otimização e Volume',color:'var(--accent)',items:[
        'Otimização de campanhas baseada em dados reais de CPL e conversão',
        'Refinamento da IA de Atendimento com base nas conversas reais',
        'Primeiro relatório semanal Inteligência ODuo entregue',
        'Identificação de palavras-chave e canais com melhor retorno',
        `Meta: ${Math.round((D.plan.anunciosMes||2500)/(D.cplMedio||15)*0.7)} leads qualificados/mês`
      ]},
      {period:'MÊS 3-4',title:'Escala Controlada',color:'var(--green)',items:[
        'Aumento de verba nos canais validados com ROI positivo',
        'Implementação de remarketing para visitantes não convertidos',
        nEsc>0?'Ativação de LinkedIn ADS para mercado corporativo':'Expansão para novas palavras-chave e segmentos',
        'Taxa de fechamento otimizada com dados do Raio-X',
        `Meta: atingir ${fmt(Math.round(fat+(potencial-fat)*0.5))}/mês`
      ]},
      {period:'MÊS 5-6',title:'Consolidação e Meta',color:'var(--green)',items:[
        `Faturamento projetado: ${fmt(potencial)}/mês`,
        'Processos rodando de forma autônoma com monitoramento contínuo',
        'Base de dados consolidada: benchmarks, sazonalidade, tendências',
        ocioso>=20?`Frota ociosa significativamente reduzida com demanda constante`:'Ticket médio e perfil de clientes otimizados',
        'Avaliação de expansão para próximo nível de plano'
      ]}
    ];

    let h=`<p style="font-size:15px;margin-bottom:20px">Cronograma detalhado de implementação do <strong>${planNome}</strong> para a ${empresa} nos primeiros 6 meses:</p>`;
    phases.forEach((ph,i)=>{
      h+=`<div style="display:grid;grid-template-columns:140px 1fr;gap:16px;margin-bottom:20px;${i<phases.length-1?'padding-bottom:20px;border-bottom:1px solid var(--border)':''}">
        <div>
          <div style="font-family:var(--font-d);font-size:18px;color:${ph.color};letter-spacing:1px">${ph.period}</div>
          <div style="font-size:13px;color:var(--muted);margin-top:4px">${ph.title}</div>
        </div>
        <div><ul style="list-style:none;padding:0;font-size:14px;line-height:1.8;color:var(--white)">
          ${ph.items.map(it=>`<li style="display:flex;gap:8px;align-items:flex-start"><span style="color:var(--green);flex-shrink:0">✓</span>${it}</li>`).join('')}
        </ul></div>
      </div>`;
    });
    el.innerHTML=h;
  }

  // ══════════════════════════════════════
  // 12. PREVISÃO DE RESULTADOS
  // ══════════════════════════════════════
  function buildPrevisao(){
    const el=document.getElementById('diag-previsao');
    const leadsM=Math.round((D.plan.anunciosMes||2500)/(D.cplMedio||15));
    const ticket=D.ticket||2000;
    const meses=[
      {m:'Mês 1',leads:Math.round(leadsM*0.6),taxa:15,fat:Math.round(fat*1.05)},
      {m:'Mês 2',leads:Math.round(leadsM*0.8),taxa:20,fat:Math.round(fat+(potencial-fat)*0.15)},
      {m:'Mês 3',leads:leadsM,taxa:25,fat:Math.round(fat+(potencial-fat)*0.35)},
      {m:'Mês 4',leads:Math.round(leadsM*1.1),taxa:28,fat:Math.round(fat+(potencial-fat)*0.55)},
      {m:'Mês 5',leads:Math.round(leadsM*1.2),taxa:30,fat:Math.round(fat+(potencial-fat)*0.8)},
      {m:'Mês 6',leads:Math.round(leadsM*1.3),taxa:32,fat:potencial}
    ];

    let h=`<p style="font-size:15px;margin-bottom:20px">Projeção mês a mês da ${empresa} com o <strong>${planNome}</strong>, baseada nos dados coletados e no histórico de +500 locadoras de ${seg}:</p>`;

    h+=`<div style="overflow-x:auto"><table style="width:100%;border-collapse:separate;border-spacing:0;font-size:14px;border-radius:10px;overflow:hidden">
      <thead><tr style="background:var(--bg3)">
        <th style="padding:12px 16px;text-align:left;color:var(--muted);font-size:11px;letter-spacing:1px;border-bottom:1px solid var(--border)">PERÍODO</th>
        <th style="padding:12px 16px;text-align:center;color:var(--muted);font-size:11px;letter-spacing:1px;border-bottom:1px solid var(--border)">LEADS/MÊS</th>
        <th style="padding:12px 16px;text-align:center;color:var(--muted);font-size:11px;letter-spacing:1px;border-bottom:1px solid var(--border)">TAXA FECH.</th>
        <th style="padding:12px 16px;text-align:center;color:var(--muted);font-size:11px;letter-spacing:1px;border-bottom:1px solid var(--border)">CONTRATOS</th>
        <th style="padding:12px 16px;text-align:right;color:var(--muted);font-size:11px;letter-spacing:1px;border-bottom:1px solid var(--border)">FAT. PROJETADO</th>
      </tr></thead><tbody>`;
    meses.forEach((m,i)=>{
      const contratos=Math.round(m.leads*m.taxa/100);
      const isLast=i===meses.length-1;
      h+=`<tr style="background:${isLast?'rgba(0,230,118,.06)':'var(--bg)'};border-bottom:1px solid var(--border)">
        <td style="padding:12px 16px;font-weight:${isLast?700:400};color:${isLast?'var(--green)':'var(--white)'}">${m.m}</td>
        <td style="padding:12px 16px;text-align:center;color:var(--accent);font-weight:600">${m.leads}</td>
        <td style="padding:12px 16px;text-align:center;color:var(--muted)">${m.taxa}%</td>
        <td style="padding:12px 16px;text-align:center;color:var(--white);font-weight:600">${contratos}</td>
        <td style="padding:12px 16px;text-align:right;font-family:var(--font-n);font-weight:700;color:${isLast?'var(--green)':'var(--white)'}">${fmt(m.fat)}</td>
      </tr>`;
    });
    h+=`</tbody></table></div>`;

    // Resumo de 12 meses
    const recTotal6m=meses.reduce((s,m)=>s+m.fat,0)-fat*6;
    h+=`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-top:24px">
      <div style="background:var(--bg);border-radius:10px;padding:16px;text-align:center;border:1px solid var(--border)">
        <div class="label" style="margin-bottom:6px">Receita adicional acumulada (6 meses)</div>
        <div class="num" style="font-size:24px;font-weight:700;color:var(--green)">${fmt(recTotal6m>0?recTotal6m:0)}</div>
      </div>
      <div style="background:var(--bg);border-radius:10px;padding:16px;text-align:center;border:1px solid var(--border)">
        <div class="label" style="margin-bottom:6px">Faturamento projetado no mês 6</div>
        <div class="num" style="font-size:24px;font-weight:700;color:var(--green)">${fmt(potencial)}/mês</div>
      </div>
      <div style="background:var(--bg);border-radius:10px;padding:16px;text-align:center;border:1px solid var(--border)">
        <div class="label" style="margin-bottom:6px">Crescimento total</div>
        <div class="num" style="font-size:24px;font-weight:700;color:var(--accent)">+${crescPct}%</div>
      </div>
    </div>`;

    h+=`<div class="diag-verdict ok" style="margin-top:20px"><strong>Nota metodológica:</strong> Projeções baseadas na média de resultados de locadoras de ${seg} com perfil similar ao da ${empresa}, atendidas pela ODuo nos últimos 5 anos. Valores conservadores — resultados reais frequentemente superam a projeção. Garantia contratual: 50 oportunidades qualificadas em 90 dias ou devolução total do investimento.</div>`;
    el.innerHTML=h;
  }

  // ══════════════════════════════════════
  // 13. PROGNÓSTICO
  // ══════════════════════════════════════
  function buildPrognostico(){
    const el=document.getElementById('diag-prognostico');
    let h='';

    h+=`<p style="font-size:16px;margin-bottom:20px"><strong>Com base nos ${totalProb} problemas identificados, no faturamento de ${fmt(fat)}/mês, na frota com ${ocioso}% de ociosidade e na meta de ${fmt(meta)}/mês, este é o prognóstico completo da ${empresa}:</strong></p>`;

    h+=`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">`;
    h+=`<div style="background:rgba(255,68,68,.06);border:1px solid rgba(255,68,68,.2);border-radius:10px;padding:20px">`;
    h+=`<div style="font-family:var(--font-d);font-size:20px;color:var(--red);margin-bottom:12px">CENÁRIO A: SEM AÇÃO</div>`;
    h+=`<div style="font-size:14px;color:var(--muted);line-height:1.8">`;
    h+=`• Faturamento: <strong style="color:var(--red)">estagnado em ${fmt(fat)}/mês</strong><br>`;
    if(ocioso>=20) h+=`• Frota: ${ocioso}% continua parada — ~${fmt(receitaNaMesa)}/mês desperdiçados<br>`;
    if(fonte==='indicacao') h+=`• Demanda: dependente de indicação — volume imprevisível<br>`;
    if(nAte>=2) h+=`• Atendimento: leads perdidos sistematicamente por demora<br>`;
    if(nCom>=2) h+=`• Comercial: orçamentos enviados sem acompanhamento<br>`;
    if(nDig>=3) h+=`• Digital: concorrentes absorvendo demanda de ${cidade}<br>`;
    h+=`• <strong style="color:var(--red)">Perda estimada em 12 meses: ${fmt(receitaAnual)}</strong>`;
    h+=`</div></div>`;

    h+=`<div style="background:rgba(0,230,118,.04);border:1px solid rgba(0,230,118,.2);border-radius:10px;padding:20px">`;
    h+=`<div style="font-family:var(--font-d);font-size:20px;color:var(--green);margin-bottom:12px">CENÁRIO B: COM O MÉTODO ODUO</div>`;
    h+=`<div style="font-size:14px;color:var(--muted);line-height:1.8">`;
    h+=`• Faturamento em 6 meses: <strong style="color:var(--green)">${fmt(potencial)}/mês (+${crescPct}%)</strong><br>`;
    h+=`• Meta de ${fmt(meta)}/mês: <strong style="color:var(--green)">caminho claro e mensurável</strong><br>`;
    if(ocioso>=20) h+=`• Frota ociosa: reduzida com demanda ativa e constante<br>`;
    h+=`• ${totalProb} problemas: todos endereçados com soluções específicas<br>`;
    h+=`• Controle: rastreamento do clique ao contrato fechado<br>`;
    h+=`• Relatórios semanais com diagnóstico e plano de ação<br>`;
    h+=`• <strong style="color:var(--green)">Garantia: 50 oportunidades em 90 dias ou devolução total</strong>`;
    h+=`</div></div></div>`;

    h+=`<div style="text-align:center;padding:24px;background:rgba(255,94,0,.06);border:1px solid rgba(255,94,0,.2);border-radius:12px">`;
    h+=`<div style="font-family:var(--font-d);font-size:24px;color:var(--accent);margin-bottom:8px">RECOMENDAÇÃO FINAL</div>`;
    h+=`<div style="font-size:16px;color:var(--white);line-height:1.7;max-width:700px;margin:0 auto">`;
    if(gravidade==='crítico') h+=`A ${empresa} precisa de intervenção imediata em ${contarAbasAtivas(prob)} áreas. O <strong style="color:var(--accent)">${planNome}</strong> foi selecionado para atacar os ${totalProb} gargalos identificados na sequência correta — demanda, filtro e conversão — com implementação a partir da primeira semana e resultados mensuráveis em 30 dias.`;
    else if(gravidade==='moderado') h+=`A ${empresa} tem base sólida e ${totalProb} pontos de aceleração mapeados. O <strong style="color:var(--accent)">${planNome}</strong> resolve cada um deles e projeta o faturamento de ${fmt(fat)} para ${fmt(potencial)}/mês em 6 meses — com acompanhamento semanal e garantia contratual de resultado.`;
    else h+=`A ${empresa} está bem posicionada para crescer. O <strong style="color:var(--accent)">${planNome}</strong> otimiza os ${totalProb} pontos de ajuste identificados e maximiza o retorno — projetando o faturamento para ${fmt(potencial)}/mês com investimento controlado e risco zero.`;
    h+=`</div></div>`;

    el.innerHTML=h;
  }
}

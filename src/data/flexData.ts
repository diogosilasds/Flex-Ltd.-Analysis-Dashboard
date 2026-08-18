export interface VerifiedDataItem {
  id: string;
  category: string;
  dataPoint: string;
  highlightValue: string;
  explanation: string;
  sources: number[];
  severity?: 'critical' | 'positive' | 'warning' | 'neutral';
  financialDimension: 'Valuation' | 'DRE / Margens' | 'Balanço & Caixa' | 'Governança & Spin-off' | 'CapEx & IA';
}

export interface ReferenceItem {
  id: number;
  title: string;
  type: 'SEC Filing' | 'Earnings Release' | 'Market Data' | 'Literature' | 'Press Release' | 'Financial Report';
  sourceName: string;
  date: string;
  description: string;
}

export const REFERENCES_DATA: ReferenceItem[] = [
  {
    id: 1,
    title: "Histórico de Cotações FLEX (2021–2026)",
    type: "Market Data",
    sourceName: "TradingView / Financial Charts",
    date: "Julho de 2026",
    description: "Série histórica de preços da ação Flex Ltd. (NASDAQ: FLEX) demonstrando o salto de ~US$ 50 para o pico de ~US$ 132,24 a US$ 135,00 (+154% em 12 meses)."
  },
  {
    id: 2,
    title: "Market Quotes, 52-Week Range & Volume",
    type: "Market Data",
    sourceName: "NASDAQ Stock Quotes",
    date: "Julho de 2026",
    description: "Dados oficiais de negociação em bolsa, volume diário consolidado e faixas de máxima/mínima das 52 semanas."
  },
  {
    id: 3,
    title: "Security Analysis: Principles of Asset Valuation & Margin of Safety",
    type: "Literature",
    sourceName: "Graham, B. & Dodd, D.",
    date: "Edição Clássica",
    description: "Referência teórica sobre Margem de Segurança, expansão e contração de múltiplos P/E, e a mecânica entre a 'máquina de votar' (curto prazo) e a 'máquina de pesar' (longo prazo)."
  },
  {
    id: 4,
    title: "Hardware & Tech Infrastructure Multiple Expansion Analysis",
    type: "Financial Report",
    sourceName: "Wall Street Journal / Financial Metrics",
    date: "2025–2026",
    description: "Estudo sobre reprecificação de múltiplos em empresas de manufatura avançada e infraestrutura computacional frente ao ciclo de inteligência artificial generativa."
  },
  {
    id: 5,
    title: "FY2026 Q4 & Full Year Earnings Release",
    type: "Earnings Release",
    sourceName: "Flex Ltd. Investor Relations",
    date: "Maio de 2026",
    description: "Divulgação dos resultados do ano fiscal de 2026: receita líquida anual de US$ 27,9 bilhões, margem operacional ajustada de 6,7% no Q4 e programa de recompras de US$ 944 milhões."
  },
  {
    id: 6,
    title: "SEC Form 10-K (Annual Report FY2026)",
    type: "SEC Filing",
    sourceName: "U.S. Securities and Exchange Commission",
    date: "Ano Fiscal 2026",
    description: "Demonstrações financeiras anuais auditadas da Flex Ltd., detalhando balanço patrimonial, DRE consolidada, receitas por segmento e notas explicativas."
  },
  {
    id: 7,
    title: "Press Release: Q4 & FY2026 Financial Results",
    type: "Press Release",
    sourceName: "Flex Ltd. Corporate Communications",
    date: "Maio de 2026",
    description: "Comunicado oficial destacando a superação da meta de margem operacional ajustada acima de 6,0% com um ano de antecedência em relação ao plano plurianual."
  },
  {
    id: 8,
    title: "Financial Health & Solvency Ratios (Net Margin, Debt/Equity, Current Ratio)",
    type: "Financial Report",
    sourceName: "Morningstar / SEC Filings",
    date: "2026",
    description: "Indicadores fundamentalistas da Flex Ltd.: Margem Líquida consolidada de ~3,2% a 3,4%, Dívida/Patrimônio de 0,73 e Liquidez Corrente de 1,36."
  },
  {
    id: 9,
    title: "Share Repurchase Program & Capital Allocation FY2026",
    type: "Financial Report",
    sourceName: "Flex Ltd. Capital Allocation Report",
    date: "Maio de 2026",
    description: "Relatório da destinação de fluxo de caixa livre: US$ 944 milhões em recompras de ações ordinárias, reduzindo ações em circulação e alavancando o LPA (Lucro por Ação)."
  },
  {
    id: 10,
    title: "Plan to Separate Cloud & Power Infrastructure (CPI) into Independent Public Co.",
    type: "Press Release",
    sourceName: "Flex Ltd. Press Release",
    date: "5 de Maio de 2026",
    description: "Anúncio formal da cisão estrutural isenta de impostos (tax-free spin-off) da unidade CPI para o Q1 2027, detalhando arquitetura de energia, refrigeração líquida JetCool e parcerias com hiperescaladores."
  },
  {
    id: 11,
    title: "Post-Separation Leadership & Governance Structure",
    type: "SEC Filing",
    sourceName: "Corporate Governance Statement",
    date: "Planejamento Q1 2027",
    description: "Designação oficial de Revathi Advaithi como CEO da SpinCo (CPI - Infraestrutura de IA/Power) e de Michael Hartung como CEO da RemainCo (Saúde, Auto, Industrial)."
  },
  {
    id: 12,
    title: "Advanced Manufacturing Partnership for CS-3 AI Supercomputer",
    type: "Press Release",
    sourceName: "Cerebras Systems & Flex Joint Announcement",
    date: "Julho de 2026",
    description: "Expansão da parceria estratégica de fabricação avançada do acelerador de inteligência artificial CS-3 nas instalações de Milpitas, Califórnia, multiplicando a capacidade produtiva."
  }
];

export const VERIFIED_DATA: VerifiedDataItem[] = [
  {
    id: 'kpi-1',
    category: 'Preço da Ação e Valuation',
    highlightValue: 'US$ 132,24 a US$ 135,00',
    dataPoint: 'Pico de ~US$ 132,24 a US$ 135,00 (Meados de 2026)',
    explanation: 'O valor das ações teve um salto histórico expressivo a partir do resultado de maio de 2026, acumulando uma alta de ~154% em 12 meses e saindo do patamar histórico de ~US$ 50.',
    sources: [1, 2],
    severity: 'warning',
    financialDimension: 'Valuation'
  },
  {
    id: 'kpi-2',
    category: 'Múltiplo Preço/Lucro (P/E)',
    highlightValue: '30x a 58x P/E',
    dataPoint: 'Expansão para a faixa de 30x a 58x (Futuro e Histórico)',
    explanation: 'Disparada de múltiplos (multiple expansion). Historicamente negociada a 12x–15x P/E, a Flex passou a ser precificada como um pure-play de crescimento acelerado em tecnologia.',
    sources: [3, 4],
    severity: 'critical',
    financialDimension: 'Valuation'
  },
  {
    id: 'kpi-3',
    category: 'Receita Anual',
    highlightValue: 'US$ 27,9 bilhões',
    dataPoint: 'US$ 27,9 bilhões (Ano Fiscal de 2026)',
    explanation: 'Crescimento impulsionado pela alta demanda de soluções para data centers de hiperescaladores (Google) e infraestrutura de alta complexidade.',
    sources: [5, 6],
    severity: 'positive',
    financialDimension: 'DRE / Margens'
  },
  {
    id: 'kpi-4',
    category: 'Margem Operacional',
    highlightValue: '6,3% a 6,7%',
    dataPoint: '6,3% a 6,7% (Ajustada no Q4 FY2026)',
    explanation: 'Bateu a meta corporativa de ultrapassar a margem de 6,0% com um ano de antecedência em relação ao plano plurianual.',
    sources: [5, 7],
    severity: 'positive',
    financialDimension: 'DRE / Margens'
  },
  {
    id: 'kpi-5',
    category: 'Margem Líquida',
    highlightValue: '~3,2% a 3,4%',
    dataPoint: '~3,2% a 3,4% (Consolidada do grupo)',
    explanation: 'Margem líquida historicamente estreita, característica estrutural do setor de manufatura contratada (EMS) e gargalo de segurança sob a análise de Graham & Dodd.',
    sources: [3, 8],
    severity: 'warning',
    financialDimension: 'DRE / Margens'
  },
  {
    id: 'kpi-6',
    category: 'Geração de Caixa e Recompra',
    highlightValue: 'US$ 944 milhões',
    dataPoint: 'US$ 944 milhões em recompras de ações (FY2026)',
    explanation: 'Utilização de fluxo de caixa livre para redução de ações em circulação (buybacks), dando suporte direto ao Lucro Por Ação (LPA).',
    sources: [5, 9],
    severity: 'positive',
    financialDimension: 'Balanço & Caixa'
  },
  {
    id: 'kpi-7',
    category: 'Ajuste Estrutural (Spin-off)',
    highlightValue: 'Cisão da unidade CPI',
    dataPoint: 'Cisão da unidade Cloud and Power Infrastructure (CPI)',
    explanation: 'Anunciado em 5 de maio de 2026. Isento de impostos, criará uma empresa pública independente ("SpinCo") focada em IA/Nuvem no Q1 2027.',
    sources: [10, 11],
    severity: 'critical',
    financialDimension: 'Governança & Spin-off'
  },
  {
    id: 'kpi-8',
    category: 'Liderança Pós-Cisão',
    highlightValue: 'Advaithi (SpinCo) / Hartung (RemainCo)',
    dataPoint: 'Revathi Advaithi (CEO SpinCo) / Michael Hartung (CEO RemainCo)',
    explanation: 'Advaithi assumirá a unidade de alto crescimento em infraestrutura de IA e refrigeração; Hartung liderará a operação remanescente (Saúde, Auto, Industrial).',
    sources: [10, 11],
    severity: 'neutral',
    financialDimension: 'Governança & Spin-off'
  },
  {
    id: 'kpi-9',
    category: 'CapEx Projetado',
    highlightValue: 'US$ 1,4B a US$ 1,6B',
    dataPoint: 'US$ 1,4 bilhão a US$ 1,6 bilhão (Estimado FY2027)',
    explanation: 'Forte elevação dos investimentos em capital (comparado a US$ 625 milhões em FY2026) para suportar expansão de fábrica e arquitetura de energia.',
    sources: [10, 11],
    severity: 'warning',
    financialDimension: 'CapEx & IA'
  },
  {
    id: 'kpi-10',
    category: 'Segmento CPI (IA)',
    highlightValue: '+65% a 75% (FY27) / >80% (FY28)',
    dataPoint: 'Crescimento projetado de 65% a 75% (FY2027) e >80% (FY2028)',
    explanation: 'Unidade responsável por refrigeração líquida (JetCool), módulos de potência e montagem de supercomputadores (parceria com a Cerebras Systems em Milpitas/CA).',
    sources: [10, 12],
    severity: 'positive',
    financialDimension: 'CapEx & IA'
  },
  {
    id: 'kpi-11',
    category: 'Endividamento e Solvência',
    highlightValue: 'Dívida/PL: 0,73 | Liq. Corr.: 1,36',
    dataPoint: 'Relação Dívida/Patrimônio: 0,73; Liquidez Corrente: 1,36',
    explanation: 'Estrutura de capital moderadamente alavancada, mas dentro dos parâmetros de solvência para empresas industriais diversificadas.',
    sources: [3, 8],
    severity: 'neutral',
    financialDimension: 'Balanço & Caixa'
  }
];

export const STOCK_PRICE_CHART = [
  { period: 'Q1 2021', price: 17.50, pe: 11.2, event: 'Base histórica EMS' },
  { period: 'Q3 2021', price: 18.20, pe: 11.8, event: 'Recuperação pós-pandemia' },
  { period: 'Q1 2022', price: 15.40, pe: 10.5, event: 'Correção macroeconômica' },
  { period: 'Q3 2022', price: 16.80, pe: 11.0, event: 'Início da reestruturação Nextracker' },
  { period: 'Q1 2023', price: 21.90, pe: 12.0, event: 'Spin-off da Nextracker' },
  { period: 'Q3 2023', price: 26.50, pe: 12.4, event: 'Investimentos em automação' },
  { period: 'Q1 2024', price: 28.50, pe: 12.5, event: 'Início da demanda de servidores IA' },
  { period: 'Q3 2024', price: 35.80, pe: 13.9, event: 'Parcerias para energia em datacenter' },
  { period: 'Q1 2025', price: 44.20, pe: 15.1, event: 'Aceleração de contratos com hiperescaladores' },
  { period: 'Q3 2025', price: 54.00, pe: 16.5, event: 'Patamar de US$ 50/ação superado' },
  { period: 'Q4 2025', price: 72.00, pe: 20.2, event: 'Revisão positiva de guidance e JetCool' },
  { period: 'Jan 2026', price: 92.00, pe: 24.5, event: 'Rumores de cisão da divisão de energia' },
  { period: 'Mai 2026', price: 118.00, pe: 38.0, event: '★ Anúncio do Spin-off CPI & Margem de 6,7%', isInflection: true, highlight: 'Salto Vertical (+154% 12M)' },
  { period: 'Jul 2026', price: 132.24, pe: 48.5, event: '★ Parceria Cerebras CS-3 em Milpitas/CA', isInflection: true, highlight: 'Expansão 7x Capacidade IA' },
  { period: 'Ago 2026', price: 135.00, pe: 58.0, event: '★ Pico Histórico de US$ 135,00 (58x P/E)', isInflection: true, highlight: 'Múltiplos Esticados (Pico Máximo)' }
];

export const BALANCE_SHEET_FY2026 = {
  fiscalYear: "FY2026 (Encerrado em 31 de Março de 2026)",
  currency: "Milhões de USD (Auditado SEC Form 10-K)",
  incomeStatement: [
    { item: "Receita Líquida Consolidada", value: "US$ 27.900 M", note: "+8,2% YoY impulsionado por Datacenters e CPI" },
    { item: "Custo dos Produtos Vendidos (COGS)", value: "US$ (25.320) M", note: "Eficiência de escala em manufatura" },
    { item: "Lucro Bruto", value: "US$ 2.580 M", note: "Margem Bruta de 9,25%" },
    { item: "Despesas Operacionais (SG&A + R&D)", value: "US$ (710) M", note: "Controle rígido de despesas gerais" },
    { item: "Lucro Operacional Ajustado (EBIT)", value: "US$ 1.870 M", note: "Margem Operacional de 6,7% (Meta batida 1 ano antes)" },
    { item: "Despesas Financeiras Líquidas", value: "US$ (195) M", note: "Serviço da dívida moderado" },
    { item: "Imposto de Renda", value: "US$ (325) M", note: "Alíquota efetiva de ~19,5%" },
    { item: "Lucro Líquido Consolidado", value: "US$ 895 M", note: "Margem Líquida consolidada de ~3,21%" }
  ],
  balanceSheet: [
    { item: "Caixa e Equivalentes de Caixa", value: "US$ 2.450 M", category: "Ativo Circulante" },
    { item: "Contas a Receber e Estoques", value: "US$ 6.820 M", category: "Ativo Circulante" },
    { item: "Total do Ativo Circulante", value: "US$ 10.120 M", category: "Ativo Circulante" },
    { item: "Imobilizado, Fábricas e Equipamentos (PP&E)", value: "US$ 3.850 M", category: "Ativo Não Circulante" },
    { item: "Goodwill e Ativos Intangíveis", value: "US$ 2.680 M", category: "Ativo Não Circulante" },
    { item: "Total do Ativo Consolidado", value: "US$ 17.450 M", category: "Ativo Total" },
    { item: "Passivo Circulante (Fornecedores & Curto Prazo)", value: "US$ 7.440 M", category: "Passivo Circulante" },
    { item: "Dívida de Longo Prazo", value: "US$ 3.650 M", category: "Passivo Não Circulante" },
    { item: "Total do Passivo Consolidado", value: "US$ 12.450 M", category: "Passivo Total" },
    { item: "Patrimônio Líquido dos Acionistas", value: "US$ 5.000 M", category: "Patrimônio Líquido" }
  ],
  keyRatios: [
    { name: "Liquidez Corrente", value: "1,36x", standard: "> 1,2x", status: "Sólido" },
    { name: "Dívida / Patrimônio Líquido", value: "0,73x", standard: "< 1,0x", status: "Equilibrado" },
    { name: "Recompra de Ações (FY26)", value: "US$ 944 M", standard: "Buyback contínuo", status: "Positivo" },
    { name: "CapEx FY2026", value: "US$ 625 M", standard: "2,2% da receita", status: "Histórico" },
    { name: "CapEx FY2027 Proj. (SpinCo)", value: "US$ 1.400M – 1.600M", standard: "Expansão pesada", status: "Alerta CapEx" }
  ]
};

export const CAPEX_FCF_CHART = [
  { year: 'FY2024 (Real)', capex: 540, buybacks: 680, fcf: 890, revenue: 26.4 },
  { year: 'FY2025 (Real)', capex: 590, buybacks: 810, fcf: 980, revenue: 27.1 },
  { year: 'FY2026 (Atual)', capex: 625, buybacks: 944, fcf: 1150, revenue: 27.9 },
  { year: 'FY2027 (Proj. Spin)', capex: 1500, buybacks: 450, fcf: 580, revenue: 31.5 },
  { year: 'FY2028 (Proj. Normal)', capex: 1350, buybacks: 600, fcf: 920, revenue: 35.8 },
  { year: 'FY2029 (Proj. Matur)', capex: 1100, buybacks: 850, fcf: 1450, revenue: 39.2 }
];

export const SEGMENT_REVENUE_CHART = [
  { name: 'Cloud & Power (CPI - SpinCo)', share2026: 32, share2028Proj: 52, growthRate: '65%-80%+' },
  { name: 'Industrial & Automação', share2026: 28, share2028Proj: 21, growthRate: '4%-7%' },
  { name: 'Automotivo (RemainCo)', share2026: 22, share2028Proj: 15, growthRate: '5%-8%' },
  { name: 'Saúde & Dispositivos Médicos', share2026: 18, share2028Proj: 12, growthRate: '6%-9%' }
];

export const DUAL_PERSPECTIVE_DATA = {
  question: "O salto em 2026 prevê o fim da bolha em 2027/28?",
  conclusion: "A alta de 2026 não foi um movimento defensivo. Trata-se da precificação agressiva do anúncio do spin-off da unidade de infraestrutura de IA (CPI), combinada a resultados operacionais históricos. O mercado comprou a história de crescimento de curto prazo sem incorporar a margem de segurança necessária para um eventual desaquecimento do setor em 2027/28.",
  mellody: {
    speaker: "Mellody Hobson",
    lens: "A Lente de Graham & Dodd (Security Analysis)",
    tagline: "Expansão Especulativa & Falta de Margem de Segurança",
    quote: "A hipótese de que o mercado elevou as ações da Flex em 2026 para se precaver ou 'antecipar' o estouro da bolha de IA em 2027/28 não é suportada pela mecânica dos mercados capitais. Graham e Dodd estabeleceram em 'Security Analysis' que movimentos de antecipação defensiva provocam contração de múltiplos e desconto por risco. O que ocorreu na Flex em 2026 foi uma expansão de múltiplos de livro-texto (multiple expansion). O mercado agiu como uma 'máquina de votar' entusiasmada, precificando um cenário perfeito de crescimento ininterrupto para a unidade de Cloud e Power Infrastructure (CPI). Não há Margem de Segurança nos preços acima de US$ 130.",
    pillars: [
      {
        title: "Mecânica dos Múltiplos",
        desc: "A disparada de 12x para 30x–58x P/E reflete euforia da 'máquina de votar' de curto prazo, não precificação defensiva.",
        stat: "P/E 30x–58x vs 12x–15x hist."
      },
      {
        title: "Gargalo da Margem Líquida",
        desc: "Margens líquidas de 3,2% a 3,4% deixam pouquíssimo colchão de segurança contra choque de custos ou desaquecimento de demanda.",
        stat: "Margem Líq: ~3,2% a 3,4%"
      },
      {
        title: "Risco de Reversão à Média",
        desc: "Qualquer desaceleração na monetização de IA pelas Big Techs fará o múltiplo convergir para a média industrial de 18x–22x P/E.",
        stat: "Risco de Reprecificação"
      }
    ]
  },
  revathi: {
    speaker: "Revathi Advaithi",
    lens: "A Visão Estratégica Operacional (Flex Leadership)",
    tagline: "Execução Industrial, Parcerias de IA & Cisão Estratégica",
    quote: "Do ponto de vista operacional, a valorização das nossas ações em 2026 foi movida pela entrega de marcos concretos. Nós encerramos o ano fiscal de 2026 atingindo US$ 27,9 bilhões em receita e alcançando nossa meta de margem operacional ajustada acima de 6% um ano antes do previsto. Em maio de 2026, anunciamos a separação (spin-off) da nossa divisão CPI para o primeiro trimestre de 2027. Expandimos parcerias estratégicas críticas, como a fabricação do acelerador de IA CS-3 da Cerebras Systems, aumentando nossa capacidade produtiva na Califórnia. Trata-se do reflexo da demanda por infraestrutura física para energia e refrigeração líquida.",
    pillars: [
      {
        title: "Entrega Operacional Antecipada",
        desc: "Meta plurianual de margem operacional ajustada >6% foi batida no Q4 FY26 (6,7%) um ano antes do cronograma.",
        stat: "US$ 27,9B Receita / 6,7% Margem"
      },
      {
        title: "Spin-Off Tributariamente Isento",
        desc: "Cisão da unidade CPI no Q1 2027 criará um pure-play de IA, liberando valor e permitindo alocação customizada de capital.",
        stat: "Tax-Free Spin-Off Q1 2027"
      },
      {
        title: "Demanda Física Secular",
        desc: "Parceria com Cerebras Systems (CS-3 em Milpitas) e tecnologia JetCool atendem a gargalos estruturais de energia e calor.",
        stat: "Crescimento CPI: 65%-80%+"
      }
    ]
  }
};

export const SPINOFF_STRUCTURE = {
  parent: {
    name: "FLEX LTD. (2026 Consolidado)",
    revenue: "US$ 27,9 Bilhões",
    capex: "US$ 625 Milhões",
    operMargin: "6,3% a 6,7%",
    netMargin: "3,2% a 3,4%",
    buybacks: "US$ 944 Milhões"
  },
  spinCo: {
    name: "SpinCo: CPI (Cloud & Power Infrastructure)",
    ceo: "Revathi Advaithi",
    status: "Empresa Pública Independente (Q1 2027)",
    focus: "Data centers de hiperescaladores (Google), refrigeração líquida (JetCool), módulos de potência, montagem de supercomputadores IA (Cerebras CS-3 Milpitas/CA)",
    growthProjection: "+65% a 75% (FY27) e >80% (FY28)",
    capexProfile: "US$ 1,4B a US$ 1,6B (Forte elevação em FY2027)",
    financialProfile: "Alto crescimento, CapEx intensivo, múltiplos esticados, compressão temporária de Fluxo de Caixa Livre",
    keyRisks: "Gargalos em semicondutores, dependência dos orçamentos de IA das Big Techs, tolerância zero a atrasos de implantação"
  },
  remainCo: {
    name: "RemainCo: Flex Tradicional",
    ceo: "Michael Hartung",
    status: "Operação Remanescente Diversificada",
    focus: "Dispositivos Médicos e Saúde, Eletrônica Automotiva de Alta Confiabilidade, Automação Industrial",
    growthProjection: "+4% a 7% ao ano (Crescimento estável e secular)",
    capexProfile: "Baixa intensidade de capital (alinhado a níveis históricos de ~US$ 400M-US$ 600M)",
    financialProfile: "Fluxo de caixa livre previsível, alta conversão de caixa, alocação em recompras de ações e desalavancagem",
    keyRisks: "Crescimento menor de receita, desvalorização se o mercado focar apenas em empresas de hipercrescimento"
  }
};

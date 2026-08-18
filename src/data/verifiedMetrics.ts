import { VerifiedDataItem } from '../types/financial';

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

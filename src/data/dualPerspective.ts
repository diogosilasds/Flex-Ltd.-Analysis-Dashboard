import { DualPerspectiveData } from '../types/spinoff';

export const DUAL_PERSPECTIVE_DATA: DualPerspectiveData = {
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

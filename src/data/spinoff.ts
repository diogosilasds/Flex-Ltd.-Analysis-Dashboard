import { SpinoffStructure } from '../types/spinoff';

export const SPINOFF_STRUCTURE: SpinoffStructure = {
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

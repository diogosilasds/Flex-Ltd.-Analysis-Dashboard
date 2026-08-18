import { BalanceSheetData } from '../types/financial';

export const BALANCE_SHEET_FY2026: BalanceSheetData = {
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

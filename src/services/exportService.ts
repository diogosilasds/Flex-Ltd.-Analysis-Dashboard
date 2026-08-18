import { VERIFIED_DATA } from '../data/verifiedMetrics';
import { REFERENCES_DATA } from '../data/references';
import { DUAL_PERSPECTIVE_DATA } from '../data/dualPerspective';
import { SPINOFF_STRUCTURE } from '../data/spinoff';

export interface ExportPayload {
  ticker: string;
  report_title: string;
  date: string;
  verified_table: typeof VERIFIED_DATA;
  dual_perspective: typeof DUAL_PERSPECTIVE_DATA;
  spinoff_architecture: typeof SPINOFF_STRUCTURE;
  references: typeof REFERENCES_DATA;
}

export function generateExportJSON(): void {
  const dataToExport: ExportPayload = {
    ticker: "NASDAQ: FLEX",
    report_title: "Disrupção em Infraestrutura de IA e Reestruturação Corporativa (Spin-off 2027)",
    date: "Ano Fiscal 2026 / Spin-off Q1 2027",
    verified_table: VERIFIED_DATA,
    dual_perspective: DUAL_PERSPECTIVE_DATA,
    spinoff_architecture: SPINOFF_STRUCTURE,
    references: REFERENCES_DATA
  };

  const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `FLEX_LTD_Relatorio_Spinoff_2027_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function generateExportCSV(): void {
  const headers = ["ID", "Categoria", "Dado / Informacao", "Destaque", "Explicacao", "Fontes", "Dimensao"];
  const rows = VERIFIED_DATA.map(d => [
    `"${d.id}"`,
    `"${d.category}"`,
    `"${d.dataPoint.replace(/"/g, '""')}"`,
    `"${d.highlightValue}"`,
    `"${d.explanation.replace(/"/g, '""')}"`,
    `"[${d.sources.join(', ')}]"`,
    `"${d.financialDimension}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `FLEX_LTD_Matriz_Dados_Auditados_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function getExecutiveMarkdownReport(): string {
  return `
# RELATÓRIO DO SPIN-OFF & IPO 2027 - FLEX LTD. (NASDAQ: FLEX)
## DISRUPÇÃO EM INFRAESTRUTURA DE IA E RESTRUTURAÇÃO CORPORATIVA

### 1. Métricas Financeiras Consolidadas (FY2026)
- Preço da Ação: US$ 132,24 a US$ 135,00 (+154% em 12 meses)
- Múltiplo P/E: 30x a 58x (Média histórica EMS: 12x–14x)
- Receita Líquida Anual: US$ 27,9 Bilhões
- Margem Operacional Ajustada: 6,7% (Meta batida 1 ano antes)
- Margem Líquida Consolidada: ~3,2% a 3,4%
- Recompra de Ações (FY26): US$ 944 Milhões

### 2. Separação Corporativa Estrutural (Q1 2027)
- **SpinCo: Cloud and Power Infrastructure (CPI)**
  - CEO: Revathi Advaithi
  - Foco: Data centers, refrigeração líquida JetCool, módulos de potência, supercomputadores Cerebras CS-3 em Milpitas/CA.
  - Projeção de Crescimento: +65% a 75% (FY27) e >80% (FY28).
  - CapEx FY2027: US$ 1,4B a US$ 1,6B.
- **RemainCo: Flex Tradicional (Saúde, Automotivo, Industrial)**
  - CEO: Michael Hartung
  - Crescimento estável: 4% a 7% a.a. | Gerador previsível de fluxo de caixa livre.

### 3. Debate Executivo vs. Investidor de Valor
- **Revathi Advaithi (Visão Operacional):** Execução histórica, demanda secular por infraestrutura física de IA, contratos com Google e Cerebras.
- **Mellody Hobson (Lente de Valor - Graham & Dodd):** Ausência de Margem de Segurança a 58x P/E, desmistificação da alta defensiva, risco de sobrecapacidade em 2027–2029.

### 4. Conclusões Finais do Diagnóstico
1. Ausência de caráter defensivo na alta de 2026.
2. Margem de segurança reduzida para compras no patamar de US$ 135,00.
3. Cenário para 2031 com assimetria favorável apenas pós-digerimento de capacidade e maturação da SpinCo.
  `.trim();
}

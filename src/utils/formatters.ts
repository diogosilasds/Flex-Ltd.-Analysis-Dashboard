export function formatCurrencyMillion(val: number): string {
  return `US$ ${val.toLocaleString('pt-BR')}M`;
}

export function formatStockPrice(val: number): string {
  return `US$ ${val.toFixed(2).replace('.', ',')}`;
}

export function formatPEMultiple(val: number): string {
  return `${val.toFixed(1).replace('.', ',')}x`;
}

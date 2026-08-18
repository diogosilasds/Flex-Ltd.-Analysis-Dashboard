export type HorizonOption = 'both' | '1yr' | '5yr';
export type StressScenarioOption = 'base' | 'stress' | 'bull';

export interface StressScenarioMetrics {
  multiple: string;
  multipleDesc: string;
  fcf: string;
  fcfDesc: string;
  remainCoStability: string;
  remainCoDesc: string;
}

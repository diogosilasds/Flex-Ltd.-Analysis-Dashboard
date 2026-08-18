export type ReferenceType = 
  | 'SEC Filing' 
  | 'Earnings Release' 
  | 'Market Data' 
  | 'Literature' 
  | 'Press Release' 
  | 'Financial Report';

export interface ReferenceItem {
  id: number;
  title: string;
  type: ReferenceType;
  sourceName: string;
  date: string;
  description: string;
  relevance?: string;
  url?: string;
}

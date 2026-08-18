export interface SpinoffParent {
  name: string;
  revenue: string;
  capex: string;
  operMargin: string;
  netMargin: string;
  buybacks: string;
}

export interface SpinoffEntity {
  name: string;
  ceo: string;
  status: string;
  focus: string;
  growthProjection: string;
  capexProfile: string;
  financialProfile: string;
  keyRisks: string;
}

export interface SpinoffStructure {
  parent: SpinoffParent;
  spinCo: SpinoffEntity;
  remainCo: SpinoffEntity;
}

export interface StrategicPillar {
  title: string;
  desc: string;
  stat: string;
}

export interface StrategicPersona {
  speaker: string;
  lens: string;
  tagline: string;
  quote: string;
  pillars: StrategicPillar[];
}

export interface DualPerspectiveData {
  question: string;
  conclusion: string;
  mellody: StrategicPersona;
  revathi: StrategicPersona;
}

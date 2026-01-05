
export interface LottoDraw {
  date: string;
  numbers: number[];
  jolly: number;
  superstar: number;
}

export interface PredictionResult {
  combination: number[];
  jolly: number;
  superstar: number;
  confidence: number;
  reasoning: string;
}

export interface StatsData {
  hotNumbers: { number: number; frequency: number }[];
  coldNumbers: { number: number; daysSince: number }[];
  evenOddRatio: string;
}

export enum AppView {
  DASHBOARD = 'dashboard',
  PREDICTOR = 'predictor',
  STATISTICS = 'statistics',
  GENERATOR = 'generator',
  MONTE_CARLO = 'monte_carlo',
  EDUCATION = 'education'
}

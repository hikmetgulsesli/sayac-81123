export interface CounterHistory {
  value: number;
  timestamp: number;
}

export interface CounterState {
  count: number;
  history: CounterHistory[];
}

export type Theme = 'dark' | 'light';

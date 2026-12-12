export type TabId = 'stories' | 'business' | 'learn' | 'sim';

export interface Story {
  id: string;
  title: string;
  tag: string;
  story: string;
  lesson: string;
  helpful: number;
  replies: { author: string; text: string }[];
  date: string;
}

export interface Breakdown {
  id: string;
  company: string;
  strengths: string;
  risks: string;
  insightful: number;
  date: string;
}

export interface Candle {
  o: number;
  c: number;
  h: number;
  l: number;
}

export interface DayPoint {
  label: string;
  value: number;
}

export interface Position {
  id: string;
  side: 'long' | 'short';
  qty: number;
  entry: number;
  asset: string;
}

export interface SimState {
  cash: number;
  positions: Position[];
  day: number;
  history: DayPoint[];
  emotions: number[][];
}

export interface Asset {
  name: string;
  price: number;
  beta: number;
}

export interface MoodEntry {
  mood: string;
  color: string;
}

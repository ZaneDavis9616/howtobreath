export type Language = 'en' | 'ja' | 'zh';

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  ENCYCLOPEDIA = 'ENCYCLOPEDIA',
  TRAINING_HUB = 'TRAINING_HUB',
  TRAINING_SESSION = 'TRAINING_SESSION',
  PHYSIOLOGY = 'PHYSIOLOGY',
  PROFILE = 'PROFILE'
}

export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  stage: number;
  durationMin: number;
  pattern?: {
    inhale: number;
    hold1: number;
    exhale: number;
    hold2: number;
  };
  technique: string;
  benefit: string;
}

export interface ArticleSection {
  title: string;
  content: string;
  subsections?: ArticleSection[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum BreathingPhase {
  IDLE = 'IDLE',
  INHALE = 'INHALE',
  HOLD_FULL = 'HOLD_FULL',
  EXHALE = 'EXHALE',
  HOLD_EMPTY = 'HOLD_EMPTY'
}
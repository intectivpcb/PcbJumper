export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER'
}

export interface Obstacle {
  id: number;
  text: string;
  x: number;
  width: number; // Approximate width for collision
  speed: number;
  passed: boolean;
}

export interface HighScore {
  score: number;
  date: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
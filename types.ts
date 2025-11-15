
export enum GameState {
  Start,
  Playing,
  GameOver,
}

export interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Player extends GameObject {
  velocityY: number;
}

export interface Obstacle extends GameObject {
  type: 'top' | 'bottom';
}

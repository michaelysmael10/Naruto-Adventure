export interface Position {
  x: number;
  y: number;
}

export interface Player {
  position: Position;
  health: number;
  maxHealth: number;
  chakra: number;
  maxChakra: number;
  isAttacking: boolean;
  direction: 'left' | 'right';
}

export interface Enemy {
  id: string;
  position: Position;
  health: number;
  type: 'basic' | 'fast' | 'strong';
}

export interface Item {
  id: string;
  position: Position;
  type: 'health' | 'chakra' | 'kunai' | 'scroll';
}

export interface Particle {
  id: string;
  position: Position;
  velocity: Position;
  life: number;
  type: 'hit' | 'collect' | 'explosion';
  color: string;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GameState {
  player: Player;
  enemies: Enemy[];
  items: Item[];
  particles: Particle[];
  score: number;
  level: number;
  gameOver: boolean;
  showPowerUpMessage: boolean;
}
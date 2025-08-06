import { Enemy, Item, Particle, BoundingBox } from '../types/gameTypes';
import { GAME_CONFIG } from './gameConfig';

export const checkCollision = (box1: BoundingBox, box2: BoundingBox): boolean => {
  return box1.x < box2.x + box2.width &&
         box1.x + box1.width > box2.x &&
         box1.y < box2.y + box2.height &&
         box1.y + box1.height > box2.y;
};

export const spawnEnemy = (): Enemy => {
  const side = Math.random() < 0.5 ? 'left' : 'right';
  const x = side === 'left' ? -40 : GAME_CONFIG.CANVAS_WIDTH;
  const y = Math.random() * (GAME_CONFIG.CANVAS_HEIGHT - 40);
  
  const types: Array<'basic' | 'fast' | 'strong'> = ['basic', 'fast', 'strong'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    position: { x, y },
    health: type === 'strong' ? 2 : 1,
    type
  };
};

export const spawnItem = (): Item => {
  const types: Array<'health' | 'chakra' | 'kunai' | 'scroll'> = ['health', 'chakra', 'kunai', 'scroll'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    position: {
      x: Math.random() * (GAME_CONFIG.CANVAS_WIDTH - 20),
      y: Math.random() * (GAME_CONFIG.CANVAS_HEIGHT - 20)
    },
    type
  };
};

export const createParticle = (x: number, y: number, type: 'hit' | 'collect' | 'explosion'): Particle => {
  const colors = {
    hit: '#ff4444',
    collect: '#44ff44',
    explosion: '#ffaa00'
  };
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    position: { x, y },
    velocity: {
      x: (Math.random() - 0.5) * 4,
      y: (Math.random() - 0.5) * 4
    },
    life: 30,
    type,
    color: colors[type]
  };
};
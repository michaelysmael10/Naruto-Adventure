import { useState, useCallback } from 'react';
import { GameState, Player, Enemy, Item, Particle } from '../types/gameTypes';
import { GAME_CONFIG } from '../utils/gameConfig';
import { checkCollision, spawnEnemy, spawnItem, createParticle } from '../utils/gameUtils';

const initialPlayer: Player = {
  position: { x: 100, y: 300 },
  health: 100,
  maxHealth: 100,
  chakra: 50,
  maxChakra: 50,
  isAttacking: false,
  direction: 'right'
};

const initialGameState: GameState = {
  player: initialPlayer,
  enemies: [],
  items: [],
  particles: [],
  score: 0,
  level: 1,
  gameOver: false,
  showPowerUpMessage: false
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  const updatePlayerPosition = useCallback((x: number, y: number) => {
    setGameState(prev => ({
      ...prev,
      player: {
        ...prev.player,
        position: { x, y },
        direction: x > prev.player.position.x ? 'right' : x < prev.player.position.x ? 'left' : prev.player.direction
      }
    }));
  }, []);

  const handleCombat = useCallback(() => {
    setGameState(prev => {
      const newState = { ...prev };
      const attackRange = 60;
      
      // Check for enemies in range
      const enemiesInRange = prev.enemies.filter(enemy => 
        checkCollision(
          { x: prev.player.position.x - 20, y: prev.player.position.y - 20, width: 80, height: 80 },
          { x: enemy.position.x, y: enemy.position.y, width: 40, height: 40 }
        )
      );

      if (enemiesInRange.length > 0 && prev.player.chakra >= 5) {
        // Attack enemies
        newState.enemies = prev.enemies.filter(enemy => !enemiesInRange.includes(enemy));
        newState.score += enemiesInRange.length * 10;
        newState.player = {
          ...prev.player,
          chakra: Math.max(0, prev.player.chakra - 5),
          isAttacking: true
        };

        // Add particles
        enemiesInRange.forEach(enemy => {
          newState.particles.push(createParticle(enemy.position.x, enemy.position.y, 'hit'));
        });

        // Reset attacking state after animation
        setTimeout(() => {
          setGameState(current => ({
            ...current,
            player: { ...current.player, isAttacking: false }
          }));
        }, 200);
      }

      return newState;
    });
  }, []);

  const collectItem = useCallback((itemIndex: number) => {
    setGameState(prev => {
      const item = prev.items[itemIndex];
      const newState = { ...prev };
      
      newState.items = prev.items.filter((_, index) => index !== itemIndex);
      
      switch (item.type) {
        case 'health':
          newState.player.health = Math.min(prev.player.maxHealth, prev.player.health + 20);
          break;
        case 'chakra':
          newState.player.chakra = Math.min(prev.player.maxChakra, prev.player.chakra + 15);
          break;
        case 'kunai':
          newState.score += 5;
          break;
        case 'scroll':
          newState.score += 20;
          newState.showPowerUpMessage = true;
          setTimeout(() => {
            setGameState(current => ({ ...current, showPowerUpMessage: false }));
          }, 2000);
          break;
      }

      newState.particles.push(createParticle(item.position.x, item.position.y, 'collect'));
      
      return newState;
    });
  }, []);

  const updateGameLoop = useCallback(() => {
    setGameState(prev => {
      if (prev.gameOver) return prev;

      const newState = { ...prev };

      // Spawn enemies
      if (Math.random() < 0.01 && prev.enemies.length < 5) {
        newState.enemies.push(spawnEnemy());
      }

      // Spawn items
      if (Math.random() < 0.008 && prev.items.length < 8) {
        newState.items.push(spawnItem());
      }

      // Move enemies towards player
      newState.enemies = prev.enemies.map(enemy => {
        const dx = prev.player.position.x - enemy.position.x;
        const dy = prev.player.position.y - enemy.position.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > 0) {
          const speed = 1;
          return {
            ...enemy,
            position: {
              x: enemy.position.x + (dx / distance) * speed,
              y: enemy.position.y + (dy / distance) * speed
            }
          };
        }
        return enemy;
      });

      // Check collisions with items
      prev.items.forEach((item, index) => {
        if (checkCollision(
          { x: prev.player.position.x, y: prev.player.position.y, width: 40, height: 40 },
          { x: item.position.x, y: item.position.y, width: 20, height: 20 }
        )) {
          collectItem(index);
        }
      });

      // Check collisions with enemies
      const hitByEnemy = prev.enemies.some(enemy =>
        checkCollision(
          { x: prev.player.position.x, y: prev.player.position.y, width: 40, height: 40 },
          { x: enemy.position.x, y: enemy.position.y, width: 40, height: 40 }
        )
      );

      if (hitByEnemy) {
        newState.player.health = Math.max(0, prev.player.health - 1);
        if (newState.player.health <= 0) {
          newState.gameOver = true;
        }
      }

      // Update particles
      newState.particles = prev.particles
        .map(particle => ({
          ...particle,
          life: particle.life - 1,
          position: {
            x: particle.position.x + particle.velocity.x,
            y: particle.position.y + particle.velocity.y
          }
        }))
        .filter(particle => particle.life > 0);

      // Level progression
      if (prev.score > prev.level * 100) {
        newState.level = prev.level + 1;
        newState.player.maxHealth += 10;
        newState.player.health = newState.player.maxHealth;
        newState.player.maxChakra += 5;
        newState.player.chakra = newState.player.maxChakra;
      }

      return newState;
    });
  }, [collectItem]);

  const resetGame = useCallback(() => {
    setGameState(initialGameState);
  }, []);

  return {
    gameState,
    updatePlayerPosition,
    handleCombat,
    collectItem,
    resetGame,
    updateGameLoop
  };
};
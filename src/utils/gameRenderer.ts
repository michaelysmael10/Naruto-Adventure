import { Player, Enemy, Item, Particle } from '../types/gameTypes';

export const drawBackground = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  // Draw grass background with subtle patterns
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, '#87CEEB'); // Sky blue
  gradient.addColorStop(0.7, '#90EE90'); // Light green
  gradient.addColorStop(1, '#228B22'); // Forest green
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // Draw some decorative elements
  ctx.fillStyle = '#8B4513';
  for (let i = 0; i < 5; i++) {
    const x = (i * width) / 5 + Math.sin(Date.now() * 0.001 + i) * 20;
    ctx.fillRect(x, height - 60, 30, 60); // Tree trunks
  }
};

export const drawPlayer = (ctx: CanvasRenderingContext2D, player: Player) => {
  const { x, y } = player.position;
  
  // Player shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.ellipse(x + 20, y + 35, 15, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Player body (Naruto orange)
  ctx.fillStyle = player.isAttacking ? '#ff6600' : '#ff8800';
  ctx.fillRect(x + 10, y + 10, 20, 25);
  
  // Player head
  ctx.fillStyle = '#ffdbac';
  ctx.beginPath();
  ctx.arc(x + 20, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();
  
  // Player hair (blonde)
  ctx.fillStyle = '#ffd700';
  ctx.beginPath();
  ctx.arc(x + 20, y + 5, 10, Math.PI, Math.PI * 2);
  ctx.fill();
  
  // Eyes
  ctx.fillStyle = '#0066cc';
  ctx.fillRect(x + 17, y + 8, 2, 2);
  ctx.fillRect(x + 21, y + 8, 2, 2);
  
  // Whiskers (Naruto's signature marks)
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 1;
  ctx.beginPath();
  // Left whiskers
  ctx.moveTo(x + 12, y + 12);
  ctx.lineTo(x + 16, y + 12);
  ctx.moveTo(x + 12, y + 14);
  ctx.lineTo(x + 16, y + 14);
  // Right whiskers
  ctx.moveTo(x + 24, y + 12);
  ctx.lineTo(x + 28, y + 12);
  ctx.moveTo(x + 24, y + 14);
  ctx.lineTo(x + 28, y + 14);
  ctx.stroke();
  
  // Arms
  ctx.fillStyle = '#ffdbac';
  ctx.fillRect(x + 5, y + 15, 8, 3);
  ctx.fillRect(x + 27, y + 15, 8, 3);
  
  // Legs
  ctx.fillStyle = '#000080'; // Navy blue pants
  ctx.fillRect(x + 12, y + 30, 6, 8);
  ctx.fillRect(x + 22, y + 30, 6, 8);
  
  // Attack effect
  if (player.isAttacking) {
    ctx.fillStyle = 'rgba(255, 255, 0, 0.6)';
    ctx.beginPath();
    ctx.arc(x + 20, y + 20, 25, 0, Math.PI * 2);
    ctx.fill();
  }
};

export const drawEnemies = (ctx: CanvasRenderingContext2D, enemies: Enemy[]) => {
  enemies.forEach(enemy => {
    const { x, y } = enemy.position;
    
    // Enemy shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.beginPath();
    ctx.ellipse(x + 20, y + 35, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Different colors for different enemy types
    let color = '#666666';
    if (enemy.type === 'fast') color = '#ff4444';
    if (enemy.type === 'strong') color = '#4444ff';
    
    // Enemy body
    ctx.fillStyle = color;
    ctx.fillRect(x + 8, y + 8, 24, 24);
    
    // Enemy head
    ctx.fillStyle = '#ffdbac';
    ctx.beginPath();
    ctx.arc(x + 20, y + 8, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Enemy eyes (red for hostile)
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(x + 17, y + 6, 2, 2);
    ctx.fillRect(x + 21, y + 6, 2, 2);
    
    // Ninja mask
    ctx.fillStyle = color;
    ctx.fillRect(x + 15, y + 10, 10, 4);
  });
};

export const drawItems = (ctx: CanvasRenderingContext2D, items: Item[]) => {
  items.forEach(item => {
    const { x, y } = item.position;
    
    // Item glow effect
    const glowTime = Date.now() * 0.005;
    const glowAlpha = 0.3 + Math.sin(glowTime) * 0.2;
    
    switch (item.type) {
      case 'health':
        // Health potion (red)
        ctx.fillStyle = `rgba(255, 0, 0, ${glowAlpha})`;
        ctx.beginPath();
        ctx.arc(x + 10, y + 10, 15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#ff0000';
        ctx.fillRect(x + 5, y + 5, 10, 10);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 8, y + 7, 4, 2);
        ctx.fillRect(x + 9, y + 6, 2, 4);
        break;
        
      case 'chakra':
        // Chakra orb (blue)
        ctx.fillStyle = `rgba(0, 0, 255, ${glowAlpha})`;
        ctx.beginPath();
        ctx.arc(x + 10, y + 10, 15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#0066ff';
        ctx.beginPath();
        ctx.arc(x + 10, y + 10, 8, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#88ccff';
        ctx.beginPath();
        ctx.arc(x + 8, y + 8, 3, 0, Math.PI * 2);
        ctx.fill();
        break;
        
      case 'kunai':
        // Kunai (gray/silver)
        ctx.fillStyle = `rgba(192, 192, 192, ${glowAlpha})`;
        ctx.beginPath();
        ctx.arc(x + 10, y + 10, 12, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#c0c0c0';
        ctx.fillRect(x + 8, y + 2, 4, 16);
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(x + 9, y + 12, 2, 6);
        break;
        
      case 'scroll':
        // Scroll (golden)
        ctx.fillStyle = `rgba(255, 215, 0, ${glowAlpha})`;
        ctx.beginPath();
        ctx.arc(x + 10, y + 10, 15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#ffd700';
        ctx.fillRect(x + 4, y + 6, 12, 8);
        ctx.fillStyle = '#b8860b';
        ctx.fillRect(x + 5, y + 7, 10, 1);
        ctx.fillRect(x + 5, y + 9, 10, 1);
        ctx.fillRect(x + 5, y + 11, 10, 1);
        break;
    }
  });
};

export const drawParticles = (ctx: CanvasRenderingContext2D, particles: Particle[]) => {
  particles.forEach(particle => {
    const { x, y } = particle.position;
    const alpha = particle.life / 30;
    
    ctx.fillStyle = particle.color.replace(')', `, ${alpha})`).replace('rgb', 'rgba');
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  });
};
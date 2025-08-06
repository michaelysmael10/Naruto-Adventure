# 🍃 2D Naruto Adventure Game

A fully-featured 2D adventure game built with React.js and HTML5 Canvas, featuring the beloved ninja Naruto Uzumaki. Experience smooth gameplay, combat mechanics, and collectible items in this production-ready web game.

![Naruto Adventure Game](https://img.shields.io/badge/Game-Naruto%20Adventure-orange?style=for-the-badge&logo=react)

## 🎮 Game Features

- **Smooth Character Movement**: Control Naruto with responsive WASD or arrow key controls
- **Combat System**: Attack enemies using chakra-powered abilities
- **Collectible Items**: Gather health potions, chakra orbs, kunai, and special scrolls
- **Progressive Difficulty**: Level up system with increasing challenges
- **Health & Chakra Management**: Strategic resource management gameplay
- **Particle Effects**: Visual feedback for attacks and item collection
- **Responsive Design**: Optimized for all screen sizes
- **Game Over & Restart**: Complete game loop with score tracking

## 🎯 How to Play

### Controls
- **Movement**: 
  - `W` / `↑` - Move Up
  - `A` / `←` - Move Left
  - `S` / `↓` - Move Down
  - `D` / `→` - Move Right
- **Action**:
  - `SPACEBAR` - Attack enemies / Collect items

### Game Mechanics

#### Player Stats
- **Health**: Your life force - avoid enemies to prevent damage
- **Chakra**: Energy required for attacks - manage wisely
- **Score**: Points earned by defeating enemies and collecting items
- **Level**: Increases every 100 points, boosting your stats

#### Items
- 🧪 **Health Potion** (Red) - Restores 20 health points
- ⚡ **Chakra Orb** (Blue) - Restores 15 chakra points
- 🗡️ **Kunai** (Silver) - Grants 5 points
- 📜 **Scroll** (Gold) - Grants 20 points and special power-up

#### Enemies
- **Basic Ninja** (Gray) - Standard enemy with normal speed
- **Fast Ninja** (Red) - Quick-moving enemy
- **Strong Ninja** (Blue) - Tough enemy requiring multiple hits

### Objective
Survive as long as possible while collecting items and defeating enemies to achieve the highest score!

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/michaelysmael10/naruto-adventure-game.git
cd naruto-adventure-game
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 🛠️ Technology Stack

- **React.js** - Frontend framework
- **TypeScript** - Type-safe JavaScript
- **HTML5 Canvas** - 2D graphics rendering
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server
- **Lucide React** - Beautiful icons

## 🎨 Game Architecture

### Components
- `Game.tsx` - Main game controller and state management
- `GameCanvas.tsx` - HTML5 Canvas rendering component
- `GameUI.tsx` - User interface overlay (health, score, etc.)
- `GameOverScreen.tsx` - End game screen with restart option

### Hooks
- `useGameState.ts` - Game state management and logic
- `useKeyboardControls.ts` - Keyboard input handling

### Utils
- `gameRenderer.ts` - Canvas drawing functions
- `gameUtils.ts` - Game mechanics and collision detection
- `gameConfig.ts` - Game configuration constants

## 🎯 Game Development Features

- **Modular Architecture**: Clean separation of concerns
- **Custom Hooks**: Reusable game logic
- **TypeScript**: Full type safety
- **Responsive Design**: Works on desktop and mobile
- **Performance Optimized**: 60fps smooth gameplay
- **Extensible**: Easy to add new features and content

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Michael Ysmael Jr. Fernandez**

- 🐙 GitHub: [@michaelysmael10](https://github.com/michaelysmael10)
- 💼 LinkedIn: [Michael Ysmael Jr. Fernandez](https://www.linkedin.com/in/michael-ysmael-jr-fernandez-0b4318280/)

## 🎮 Screenshots

The game features:
- Authentic Naruto character design with signature orange outfit and whiskers
- Dynamic enemy spawning and AI movement
- Smooth particle effects for combat and item collection
- Professional UI with health bars, chakra meter, and score display
- Responsive controls for optimal gameplay experience

## 🔮 Future Enhancements

- Multiple levels and environments
- Boss battles
- Special jutsu abilities
- Multiplayer support
- Mobile touch controls
- Sound effects and background music
- Achievement system
- Leaderboards

---

**Believe it! 🍃** Start your ninja adventure today!
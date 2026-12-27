# Scratch 3 Games for Kids - Learning Programming Through Play

A comprehensive collection of Scratch 3 game tutorials designed to teach kids programming concepts in a fun and interactive way.

## Overview

This project provides step-by-step tutorials for creating 5 different games in Scratch 3, each teaching fundamental programming concepts, plus a talking math quiz that runs in the browser. Perfect for kids aged 8-14 who want to learn coding!

## Games Included

### 1. Chase Game (Beginner)
**Concepts taught:** Basic movement, event handling, sprite interaction
- Move a character with arrow keys
- Make sprites chase each other
- Detect when sprites touch

### 2. Catch Game (Beginner-Intermediate)
**Concepts taught:** Variables, random numbers, scoring, cloning
- Create falling objects
- Keep score
- Use variables to track game state
- Clone sprites

### 3. Maze Game (Intermediate)
**Concepts taught:** Conditionals, collision detection, level design
- Navigate through a maze
- Detect wall collisions
- Win/lose conditions
- Level progression

### 4. Clicker Game (Intermediate)
**Concepts taught:** Events, variables, upgrades, game logic
- Click to earn points
- Buy upgrades
- Incremental gameplay
- Mathematical operations

### 5. Pong Game (Advanced)
**Concepts taught:** Advanced movement, game physics, AI opponents
- Paddle movement
- Ball physics
- Score tracking
- Computer opponent

### 6. Mittens the Math Cat (All levels)
**Concepts taught:** Asking questions, random numbers, checking answers
- A ready-made quiz to play: open `games/06-voice-math-quiz/index.html`
- Answer out loud (Chrome or Edge) or by typing (any browser)
- The lesson plan shows students how to build their own version in Scratch

## Project Structure

```
scratch-games/
├── games/                  # Game tutorials and projects
│   ├── 01-chase-game/
│   ├── 02-catch-game/
│   ├── 03-maze-game/
│   ├── 04-clicker-game/
│   ├── 05-pong-game/
│   └── 06-voice-math-quiz/ # Browser app: open index.html
├── lesson-plans/           # Educator guides and lesson plans
├── assets/                 # Shared sprites and backgrounds
├── scripts/               # Python helper scripts
└── docs/                  # Additional documentation
```

## How to Use

### For Students
1. Start with the Chase Game (easiest)
2. Work through each game in order
3. Each tutorial includes:
   - Step-by-step instructions
   - Code blocks to use
   - Challenges to extend the game

### For Educators
1. Review the lesson plans in `lesson-plans/`
2. Each game has a corresponding lesson plan with:
   - Learning objectives
   - Time estimates
   - Discussion questions
   - Assessment criteria

### For Parents
- Each game takes 30-60 minutes to complete
- No prior programming experience needed
- Kids learn by doing and experimenting
- Encourage creativity and customization

## Getting Started with Scratch 3

1. Visit [https://scratch.mit.edu](https://scratch.mit.edu)
2. Create a free account (optional but recommended)
3. Click "Create" to start a new project
4. Follow along with the tutorials

## Python Helper Scripts

This project includes Python scripts to:
- Create printable worksheets
- Track student progress
- Generate certificate of completion

Run: `python scripts/menu.py` to access the helper tools

The files they create hold students' names, so git is set to ignore them. Keep them off shared folders.

## Running the Tests

```bash
python -m unittest discover -s tests    # helper scripts
node --test tests/quiz-core.test.js     # quiz logic
npm ci && npx playwright install chromium && npm run test:page   # the quiz page
```

The Scratch code in the tutorials has no automatic tests.

## Learning Path

```
Beginner (Ages 8-10)
└── Chase Game → Catch Game

Intermediate (Ages 10-12)
└── Maze Game → Clicker Game

Advanced (Ages 12-14)
└── Pong Game → Create Your Own!
```

## Key Scratch 3 Concepts Covered

- **Events:** When green flag clicked, when key pressed
- **Motion:** Move, turn, go to, glide
- **Looks:** Change costume, say, show/hide
- **Control:** Forever, if/then, repeat
- **Sensing:** Touching, ask and wait, mouse position
- **Operators:** Math operations, comparisons, logic
- **Variables:** Score, lives, speed, etc.
- **My Blocks:** Custom functions (advanced)

## Contributing

Want to add more games or improve tutorials? Contributions welcome!

## License

This project is designed for educational use. Feel free to use, modify, and share!

## Resources

- [Scratch Official Website](https://scratch.mit.edu)
- [Scratch Wiki](https://en.scratch-wiki.info)
- [Scratch Programming Playground Book](https://inventwithscratch.com)

---

**Happy Coding! Have fun creating your games!**

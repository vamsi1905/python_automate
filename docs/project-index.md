# Project Index - Complete File Guide

## Quick Navigation

### 📚 For Students
- [Getting Started Guide](getting-started.md) - Start here!
- [Game Tutorials](#game-tutorials) - Step-by-step game guides

### 👨‍🏫 For Educators
- [Curriculum Guide](../lesson-plans/curriculum-guide.md) - Full curriculum overview
- [Lesson Plans](#lesson-plans) - Detailed lesson plans
- [Python Scripts](#python-scripts) - Helper tools

### 👪 For Parents
- [Getting Started Guide](getting-started.md) - How to support your child
- [Main README](../README.md) - Project overview

## File Structure

```
scratch-games/
├── README.md                          # Project overview
├── games/                             # Game tutorials
│   ├── 01-chase-game/
│   │   ├── tutorial.md               # Full tutorial
│   │   └── quick-reference.md        # Code reference
│   ├── 02-catch-game/
│   │   └── tutorial.md
│   ├── 03-maze-game/
│   │   └── tutorial.md
│   ├── 04-clicker-game/
│   │   └── tutorial.md
│   ├── 05-pong-game/
│   │   └── tutorial.md
│   └── 06-voice-math-quiz/           # Browser app
│       ├── index.html                # Open this to play
│       ├── quiz-core.js              # Questions and answer checking
│       ├── app.js                    # Speech, buttons and animation
│       ├── style.css
│       └── README.md
├── lesson-plans/                      # For educators
│   ├── curriculum-guide.md           # Full curriculum
│   ├── lesson-01-chase-game.md
│   ├── lesson-02-catch-game.md
│   ├── lesson-03-maze-game.md
│   ├── lesson-04-clicker-game.md
│   ├── lesson-05-pong-game.md
│   └── lesson-06-voice-math-quiz.md
├── scripts/                           # Python helper tools
│   ├── README.md                     # Scripts documentation
│   ├── menu.py                       # Interactive menu
│   └── progress_tracker.py           # Student tracking
├── tests/                             # Checks for the scripts and quiz
├── docs/                              # Additional documentation
│   ├── getting-started.md            # Beginner guide
│   └── project-index.md              # This file!
└── assets/                            # Shared resources
    └── README.md                      # Assets guide
```

## Game Tutorials

### 1. Chase Game
**File:** `games/01-chase-game/tutorial.md`
- **Level:** Beginner
- **Time:** 30-40 minutes
- **Concepts:** Movement, events, collision detection
- **Quick Ref:** `games/01-chase-game/quick-reference.md`

### 2. Catch Game
**File:** `games/02-catch-game/tutorial.md`
- **Level:** Beginner-Intermediate
- **Time:** 45-60 minutes
- **Concepts:** Variables, cloning, scoring, timers

### 3. Maze Game
**File:** `games/03-maze-game/tutorial.md`
- **Level:** Intermediate
- **Time:** 45-60 minutes
- **Concepts:** Collision detection, level design, conditionals

### 4. Clicker Game
**File:** `games/04-clicker-game/tutorial.md`
- **Level:** Intermediate
- **Time:** 60-75 minutes
- **Concepts:** Complex variables, math, game economy

### 5. Pong Game
**File:** `games/05-pong-game/tutorial.md`
- **Level:** Advanced
- **Time:** 60-90 minutes
- **Concepts:** Physics, AI, competitive gameplay

### 6. Mittens the Math Cat
**File:** `games/06-voice-math-quiz/index.html`
- **Level:** All levels
- **Time:** 5-10 minutes to play, 50-75 minutes with the lesson
- **Concepts:** Asking questions, random numbers, checking answers, speech recognition
- **Guide:** `games/06-voice-math-quiz/README.md`

## Lesson Plans

### Curriculum Guide
**File:** `lesson-plans/curriculum-guide.md`

Contains:
- Learning objectives
- Standards alignment
- Pacing guides
- Assessment strategies
- Differentiation tips
- Extension activities
- Parent communication templates

### One Plan per Game
- [Lesson 1: Chase Game](../lesson-plans/lesson-01-chase-game.md)
- [Lesson 2: Catch Game](../lesson-plans/lesson-02-catch-game.md)
- [Lesson 3: Maze Game](../lesson-plans/lesson-03-maze-game.md)
- [Lesson 4: Clicker Game](../lesson-plans/lesson-04-clicker-game.md)
- [Lesson 5: Pong Game](../lesson-plans/lesson-05-pong-game.md)
- [Lesson 6: Voice Math Quiz](../lesson-plans/lesson-06-voice-math-quiz.md)

Each includes:
- Timed lesson structure
- Learning objectives
- Step-by-step teaching guide
- Formative/summative assessment
- Common challenges and solutions
- Differentiation strategies

## Python Scripts

### Interactive Menu
**File:** `scripts/menu.py`
**Run:** `python3 scripts/menu.py`

Features:
- View game overviews
- Generate certificates
- Create class rosters
- Generate worksheets
- Scratch concepts reference

### Progress Tracker
**File:** `scripts/progress_tracker.py`
**Run:** `python3 scripts/progress_tracker.py`

Features:
- Add/manage students
- Track game completions
- View progress reports
- Export class summaries
- JSON-based persistence

### Scripts Documentation
**File:** `scripts/README.md`
- How to use scripts
- Requirements
- Examples
- Output files

## Documentation

### Getting Started
**File:** `docs/getting-started.md`

For all users:
- What is Scratch?
- Quick start guides (students/parents/educators)
- Learning path
- Tips for success
- Troubleshooting
- FAQs

### Project Index
**File:** `docs/project-index.md` (this file)
- Complete file navigation
- File descriptions
- Use cases

## Assets

### Assets Folder
**File:** `assets/README.md`

Information about:
- Sharing sprites, backgrounds, sounds
- How to export/import
- File organization
- Copyright guidelines
- Free resources
- Student contributions

## Use Cases

### "I'm a student who wants to learn coding"
1. Read: `docs/getting-started.md`
2. Start: `games/01-chase-game/tutorial.md`
3. Progress through games in order
4. Try challenges and extensions

### "I'm a parent helping my child"
1. Read: `docs/getting-started.md`
2. Create Scratch account together
3. Work through: `games/01-chase-game/tutorial.md`
4. Let child lead, ask questions about their code

### "I'm a teacher planning a unit"
1. Read: `lesson-plans/curriculum-guide.md`
2. Review: `lesson-plans/lesson-01-chase-game.md`
3. Set up: `python3 scripts/progress_tracker.py`
4. Use lesson plans for each game
5. Generate certificates: `python3 scripts/menu.py`

### "I'm running an after-school coding club"
1. Review: `lesson-plans/curriculum-guide.md`
2. Choose pacing (2 weeks per game recommended)
3. Use tutorials for self-paced learning
4. Track progress: `scripts/progress_tracker.py`
5. Host game jam as final project

### "I want to create my own game"
1. Complete all 5 game tutorials
2. Review concepts learned
3. Plan your game (paper prototype)
4. Use code from tutorials as reference
5. Share your creation!

## Printable Materials

### For Classroom Use

**Certificates:**
- Generate with: `scripts/menu.py` (option 2)
- Print and present to students

**Worksheets:**
- Generate with: `scripts/menu.py` (option 4)
- One per game
- For reflection and planning

**Progress Reports:**
- Generate with: `scripts/progress_tracker.py` (option 6)
- Share with parents/administration

**Quick Reference Cards:**
- Print: `games/01-chase-game/quick-reference.md`
- Laminate for classroom reference

## Digital Resources

### External Links
All mentioned in documentation:
- [Scratch Website](https://scratch.mit.edu)
- [Scratch Wiki](https://en.scratch-wiki.info)
- [Hour of Code](https://code.org)
- [CS First](https://csfirst.withgoogle.com)

### Online Community
- Scratch Forums
- Scratch Studios
- Share student projects

## File Formats

### Markdown (.md)
- All documentation and tutorials
- View in any text editor
- Formatted view on GitHub
- Print-friendly

### Python (.py)
- Helper scripts
- Require Python 3.6+
- No external dependencies

### JSON (.json)
- Generated by progress tracker
- Store student data
- Human-readable text format

### Scratch (.sb3)
- Students create these in Scratch
- Can be saved to assets folder
- Shareable and remixable

## Version Information

This curriculum is designed for:
- **Scratch 3.0+** (current version)
- Works in all modern browsers
- Compatible with Scratch Desktop

## Updates and Contributions

### Student Contributions
- Share completed games
- Add custom assets to `assets/`
- Share creative extensions

### Educator Contributions
- Suggest changes to the lesson plans
- Share classroom experiences
- Develop assessment rubrics

## Keywords for Search

If you're looking for specific content:

- **Movement/Controls:** Chase Game
- **Variables/Score:** Catch Game
- **Level Design:** Maze Game
- **Math/Economy:** Clicker Game
- **Physics/AI:** Pong Game
- **Questions/Speech:** Mittens the Math Cat
- **Lesson Planning:** Curriculum Guide
- **Assessment:** Lesson Plans
- **Certificates:** Python Scripts
- **Troubleshooting:** Getting Started

## Quick Reference

| I want to... | Go to... |
|--------------|----------|
| Start learning | `docs/getting-started.md` |
| Make first game | `games/01-chase-game/tutorial.md` |
| Play the math quiz | `games/06-voice-math-quiz/index.html` |
| Plan curriculum | `lesson-plans/curriculum-guide.md` |
| Track students | `scripts/progress_tracker.py` |
| Generate certificate | `scripts/menu.py` |
| Find lesson plan | `lesson-plans/` |
| Share assets | `assets/` |
| Get help | `docs/getting-started.md` (Troubleshooting) |

## Contact and Support

For issues or questions:
- Review troubleshooting in getting-started.md
- Check Scratch Wiki for Scratch-specific help
- Consult curriculum guide for teaching strategies

## License

This educational project is free to use, modify, and share for educational purposes.

---

**Happy Coding!** Navigate to any file above to get started with Scratch 3 game development!

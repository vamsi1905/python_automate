# Lesson Plan: Chase Game

## Lesson Overview

**Game:** Chase Game
**Grade Level:** 3-6
**Duration:** 45-90 minutes (flexible)
**Group Size:** Individual or pairs

## Learning Objectives

By the end of this lesson, students will be able to:
1. Navigate the Scratch 3 interface
2. Use keyboard events to control sprite movement
3. Implement basic collision detection
4. Understand x/y coordinate positioning
5. Test and debug simple programs

## Standards Alignment

- **CSTA 1A-AP-10:** Develop programs with sequences and simple loops
- **CSTA 1A-AP-11:** Decompose tasks into smaller steps
- **CSTA 1A-AP-14:** Debug programs that include sequences and events
- **ISTE 1.5:** Computational Thinker - Break problems into component parts

## Materials Needed

- Computers with internet access
- Access to scratch.mit.edu
- Projector for demonstration
- Optional: Printed tutorial from games/01-chase-game/tutorial.md
- Optional: Headphones for students

## Prerequisite Knowledge

- None! This is designed for absolute beginners
- Helpful: Basic mouse/keyboard skills

## Lesson Vocabulary

- **Sprite:** A character or object in Scratch
- **Backdrop:** The background image
- **Block:** A code instruction in Scratch
- **Event:** Something that triggers code (like clicking green flag)
- **Loop:** Code that repeats
- **Coordinates:** X and Y positions on the stage
- **Collision:** When two sprites touch

## Lesson Structure

### Part 1: Introduction (10 minutes)

**Hook/Engagement:**
- Play a simple chase game (tag, or an online chase game)
- Ask: "What makes a chase game fun? What are the rules?"
- Discuss: Player moves, something chases, what happens when caught

**Learning Goals:**
- Show finished Chase Game example
- "Today you'll program your own chase game!"
- Explain: We'll use Scratch, a visual programming language

**Scratch Introduction:**
- Navigate to scratch.mit.edu
- Tour the interface:
  - Stage (where game plays)
  - Sprite area (characters)
  - Block palette (code pieces)
  - Code area (where you build)

### Part 2: Direct Instruction (15 minutes)

**Demonstrate Key Concepts:**

1. **Coordinate System** (5 min)
   - Draw coordinate plane on board
   - Show center is (0, 0)
   - Demonstrate x goes left (-) to right (+)
   - Show y goes down (-) to up (+)
   - Have sprite glide to different coordinates

2. **Keyboard Events** (5 min)
   - Show "when key pressed" block
   - Demonstrate "change x by" and "change y by"
   - Explain positive/negative numbers for direction
   - Code together: move sprite with one arrow key

3. **Collision Detection** (5 min)
   - Show "touching" sensing block
   - Demonstrate if/then structure
   - Show how to stop game or reset position
   - Preview "point towards" for chaser

### Part 3: Guided Practice (30-45 minutes)

**Students Follow Tutorial:**

Students work through the Chase Game tutorial at their own pace.

**Teacher Circulates:**
- Check understanding every 5-10 minutes
- Ask students to explain their code
- Help debug issues
- Encourage peer support

**Checkpoints:**

1. **Checkpoint 1 (10 min):** Player moves with arrow keys
   - Quick check: "Show me your player moving!"
   - Troubleshoot common issues

2. **Checkpoint 2 (20 min):** Chaser follows player
   - Check: "Does your chaser follow you?"
   - Help with "point towards" block

3. **Checkpoint 3 (30 min):** Game Over when caught
   - Check: "What happens when chaser catches you?"
   - Ensure game resets properly

**Differentiation:**
- **Fast Finishers:** Work on challenge extensions
- **Struggling Students:** Pair with peer or work one-on-one
- **Alternative:** Slow down, focus on getting player movement working

### Part 4: Independent Exploration (10-15 minutes)

**Challenges:**
Students choose from:
- Add second chaser
- Make player turn when moving
- Add sound effects
- Change sprites and backdrops
- Make chaser get faster over time

**Encourage Creativity:**
- "Make it your own!"
- "What would make this game more fun?"

### Part 5: Share and Reflect (10-15 minutes)

**Gallery Walk:**
- Students walk around testing each other's games
- Play 2-3 games each
- Give positive feedback

**Class Discussion:**
- "What was challenging?"
- "What did you learn?"
- "What coding concepts did we use?"

**Showcase:**
- 3-4 volunteers demonstrate their games
- Explain what they created
- Share creative additions

**Reflection Questions:**
- What is one thing you learned about coding today?
- What would you do differently next time?
- What game do you want to make next?

## Assessment

### Formative (During Class)
- Observe students working through checkpoints
- Ask students to explain their code
- Check understanding of coordinates
- Monitor debugging strategies

### Summative (End of Class)
- **Working Game:** Does the game function?
- **Understanding:** Can student explain the code?
- **Creativity:** Did they customize/extend?

### Assessment Checklist

| Criteria | Not Yet | Developing | Proficient |
|----------|---------|------------|------------|
| Player moves with arrows | ☐ | ☐ | ☐ |
| Chaser follows player | ☐ | ☐ | ☐ |
| Game over on collision | ☐ | ☐ | ☐ |
| Can explain coordinate system | ☐ | ☐ | ☐ |
| Can explain their code | ☐ | ☐ | ☐ |
| Attempted customization | ☐ | ☐ | ☐ |

## Common Student Challenges

### Challenge 1: Player doesn't move
**Cause:** Using "set x" instead of "change x"
**Solution:** Explain difference between set (teleport) and change (move)

### Challenge 2: Chaser doesn't follow
**Cause:** Sprite name doesn't match or no "point towards"
**Solution:** Check sprite naming, ensure "point towards [Player]" is correct

### Challenge 3: Player moves too fast/slow
**Cause:** Number in "change by" too large/small
**Solution:** Experiment with different numbers

### Challenge 4: Game Over doesn't work
**Cause:** "touching" block not in forever loop or wrong sprite selected
**Solution:** Check loop structure and sprite names

### Challenge 5: Controls reversed or wrong
**Cause:** Positive/negative numbers mixed up
**Solution:** Review coordinate system, test and adjust

## Extension Ideas

### For Next Class
- Add score counter (how long can you survive?)
- Add timer
- Multiple chasers with different speeds
- Safe zones where chaser can't enter

### Cross-Curricular Connections
- **Math:** Graph coordinate positions of sprites
- **Art:** Design custom sprites and backdrops
- **Writing:** Write story about the chase
- **PE:** Play physical version of chase game first

## Homework/Take-Home

**Optional:**
- Create a Scratch account at home
- Customize your chase game further
- Explore other Scratch projects
- Share game with family

**Parent Communication:**
Send home instructions for parents to view project at scratch.mit.edu

## Teacher Notes

### Before Class
- Test computers and internet
- Have Scratch open on projector
- Create example game to show
- Print tutorials if needed
- Prepare student accounts (optional)

### During Class
- Save time for troubleshooting
- Normalize making mistakes
- Celebrate small wins
- Encourage helping peers
- Take screenshots of student work

### After Class
- Note which students struggled (for differentiation)
- Collect student project links
- Prepare certificates for next class
- Plan pacing for next game

## Troubleshooting Tips

**Scratch won't load:**
- Check internet connection
- Try different browser
- Use Scratch desktop app (download offline version)

**Sound not working:**
- Check computer volume
- Verify headphones connected
- Sound may not work in some browsers

**Projects not saving:**
- Students need Scratch accounts
- Teach save/download to computer
- Have students export .sb3 files

**Student stuck:**
1. Ask them to explain the problem
2. Walk through code step by step
3. Test each part separately
4. Compare to working example
5. Pair with peer helper

## Success Indicators

By the end of class, you should see:
- All students with some form of working game
- Students testing and playing each other's games
- Excited chatter about coding
- Students helping each other
- Creative customizations
- Requests to code more!

## Follow-Up

**Next Lesson:** Catch Game (introduces variables)
**Bridge:** "Next time we'll add score tracking and make objects fall!"

## Resources

- Tutorial: games/01-chase-game/tutorial.md
- Quick Reference: games/01-chase-game/quick-reference.md
- Scratch Wiki: https://en.scratch-wiki.info
- Block Reference: scripts/menu.py (option 5)

---

**Remember:** The goal is for students to have fun while learning! Coding should feel like creative play, not homework. Celebrate effort and creativity over perfection.

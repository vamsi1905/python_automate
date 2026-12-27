# Lesson Plan: Maze Game

## Lesson Overview

**Game:** Maze Game  
**Grade Level:** 5-7  
**Duration:** 75-105 minutes, or two shorter sessions  
**Group Size:** Individual or pairs

## Learning Objectives

By the end of this lesson, students will be able to:
1. Paint a backdrop that works as a game level
2. Detect walls and a goal by colour
3. Send a sprite back to a set position
4. Use `if/then/else` to choose between two levels
5. Test a level and improve it from what players do

## Standards Alignment

- **CSTA 1B-AP-11:** Decompose problems into sub-problems
- **CSTA 1B-AP-15:** Test and refine programs
- **ISTE 1.4:** Innovative Designer - Use a design process to solve problems

## Materials Needed

- Computers with internet access
- Access to scratch.mit.edu
- Projector for demonstration
- Optional: Printed tutorial from games/03-maze-game/tutorial.md
- Optional: Headphones for students

## Prerequisite Knowledge

- Moving a sprite with the arrow keys (Chase Game)
- Making a variable (Catch Game)
- Drawing with the rectangle tool

## Lesson Vocabulary

- **Backdrop:** The picture behind the sprites; here, one per level
- **Colour sensing:** Checking whether a sprite touches a colour
- **Eyedropper:** The tool that copies an exact colour
- **Level:** One stage of a game with its own layout
- **Playtest:** Watching someone else play to find problems

## Lesson Structure

### Part 1: Introduction (5-10 minutes)

**Hook/Engagement:**
- Hand out a small paper maze and give everyone one minute
- Ask: "What made it hard? What would make it unfair?"
- List the answers under "hard" and "unfair", and keep the list up all lesson

**Learning Goals:**
- Show a finished Maze Game
- Read the learning objectives together in plain words

### Part 2: Direct Instruction (17 minutes)

**Demonstrate Key Concepts:**

1. **Painting a level** (6 min)
   - Draw walls in one solid colour with the rectangle tool
   - Show a path about 40 pixels wide beside a 20 pixel player
   - Paint the goal in a colour used nowhere else

2. **Colour sensing** (6 min)
   - Add `touching color` and pick the wall colour with the eyedropper
   - Pick a nearly identical colour by hand and show that it fails
   - Return the player to the start with `go to`

3. **Changing level** (5 min)
   - Switch backdrop with one block
   - Read the `backdrop name` block aloud
   - Walk through the `if/else`: Level 1 leads to Level 2; anything else ends the game

### Part 3: Guided Practice (45 minutes)

**Students Follow Tutorial:** games/03-maze-game/tutorial.md, at their own pace.

**Checkpoints:**

1. **Checkpoint 1 (15 min):** Level 1 is painted with a clear route
   - Ask: "Trace the route with your finger."
2. **Checkpoint 2 (25 min):** Player moves and walls send it back
   - Ask: "How does the computer know it hit a wall?"
3. **Checkpoint 3 (35 min):** Goal is detected
   - Ask: "What would happen if the goal were the wall colour?"
4. **Checkpoint 4 (45 min):** Level 2 loads and the game ends after it
   - Ask: "Which line picks the next level?"

**Differentiation:**
- **Fast Finishers:** Add a third level or a patrolling obstacle
- **Struggling Students:** Finish one level well and leave Level 2 for another day
- **Alternative:** Provide a ready-painted maze so the time goes on code

### Part 4: Independent Exploration (5-15 minutes)

**Challenges:**
Students choose from:
- Add a third level
- Add an obstacle that moves back and forth
- Add a key to collect before the goal opens
- Record the best time

### Part 5: Share and Reflect (5-15 minutes)

**Gallery Walk:**
- Students try two or three of each other's projects
- Each player leaves one thing they liked and one suggestion

**Class Discussion:**
- "Where did your playtester get stuck?"
- "Was that the maze or the controls?"
- "What did you change after watching someone play?"

## Assessment

### Formative (During Class)
- Use the checkpoint questions above
- Ask students to explain one script in their own words
- Notice how they look for a mistake before asking for help

### Summative (End of Class)
- **Working Project:** Does it do what the checkpoints ask?
- **Understanding:** Can the student explain the code?
- **Creativity:** Did they customise or extend it?

### Assessment Checklist

| Criteria | Not Yet | Developing | Proficient |
|----------|---------|------------|------------|
| Maze has a route that can be finished | ☐ | ☐ | ☐ |
| Walls return the player to the start | ☐ | ☐ | ☐ |
| Goal changes the level | ☐ | ☐ | ☐ |
| Can explain colour sensing | ☐ | ☐ | ☐ |
| Changed the maze after a playtest | ☐ | ☐ | ☐ |
| Attempted customisation | ☐ | ☐ | ☐ |

## Common Student Challenges

### Challenge 1: Player walks through walls
**Cause:** The sensed colour is not exactly the wall colour  
**Solution:** Pick it again with the eyedropper, from the stage

### Challenge 2: Player is sent back at once
**Cause:** The start position touches a wall  
**Solution:** Clear the paint around x: -210, y: -150

### Challenge 3: Player does not fit
**Cause:** The path is too narrow or the sprite too big  
**Solution:** Widen the path to 40 pixels or shrink the sprite

### Challenge 4: Level 2 never appears
**Cause:** The backdrop name in the code does not match  
**Solution:** Check spelling, spaces and capitals

### Challenge 5: Game opens on Level 2
**Cause:** No `switch backdrop to Level 1` at the start  
**Solution:** Put it first in the goal script

## Extension Ideas

### For Next Class
- A different start position for each level
- Three lives instead of endless tries
- Enemies that chase, using the Chase Game code

### Cross-Curricular Connections
- **Math:** Plan the maze on squared paper and give the corners coordinates
- **History:** Look at real hedge mazes and labyrinths
- **Art:** Design levels around one theme and a small set of colours
- **Writing:** Write directions through a maze for a partner to follow

## Homework/Take-Home

**Optional:** Draw a maze on paper, ask someone to solve it, and note where they stopped

## Teacher Notes

### Before Class
- Paint one simple maze to keep as a spare
- Print a small paper maze for the opening
- Test computers, sound and internet access

### During Class
- Have students test after every part, not only at the end
- Ask what they expected before you look at the code

### After Class
- Record completions with `scripts/progress_tracker.py`
- Note which checkpoint took longest, and adjust the pacing

For problems with Scratch itself, see Troubleshooting Tips in [lesson 1](lesson-01-chase-game.md#troubleshooting-tips).

## Success Indicators

By the end of class, you should see:
- Students watch others play and then change their mazes
- Fewer comments of "it is broken", more of "it is too narrow here"
- Students can tell a hard maze from an unfair one

## Follow-Up

**Next Lesson:** Clicker Game (several variables working together)  
**Bridge:** "Next time the numbers are the game: earn, spend and grow!"

## Resources

- Tutorial: games/03-maze-game/tutorial.md
- Scratch Wiki: https://en.scratch-wiki.info
- Block Reference: scripts/menu.py (option 5)

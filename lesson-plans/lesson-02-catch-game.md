# Lesson Plan: Catch Game

## Lesson Overview

**Game:** Catch Game  
**Grade Level:** 4-6  
**Duration:** 75-105 minutes, or two shorter sessions  
**Group Size:** Individual or pairs

## Learning Objectives

By the end of this lesson, students will be able to:
1. Create variables and explain what each one stores
2. Use random numbers to place a sprite
3. Create clones and say why each one must be deleted
4. Build a countdown timer
5. Write separate rules for winning and losing

## Standards Alignment

- **CSTA 1A-AP-09:** Model the way programs store and manipulate data
- **CSTA 1B-AP-09:** Create programs using variables
- **CSTA 1B-AP-10:** Create programs with loops and events
- **ISTE 1.5:** Computational Thinker - Develop and test solutions

## Materials Needed

- Computers with internet access
- Access to scratch.mit.edu
- Projector for demonstration
- Optional: Printed tutorial from games/02-catch-game/tutorial.md
- Optional: Headphones for students

## Prerequisite Knowledge

- Chase Game, or the same skills: moving a sprite, `forever`, `if/then`, `touching`
- x and y coordinates

## Lesson Vocabulary

- **Variable:** A named box that stores a value, such as Score
- **Clone:** A copy of a sprite made while the game runs
- **Random:** A value picked by chance within limits
- **Countdown:** A timer that goes down to zero
- **Condition:** A question with a true or false answer

## Lesson Structure

### Part 1: Introduction (5-10 minutes)

**Hook/Engagement:**
- Drop a soft ball and have one student catch it with a box. Keep score on the board
- Rub out the old score each time and write the new one: that is what a variable does
- Ask: "What does the computer need to remember in a catching game?" (score, lives, time)

**Learning Goals:**
- Show a finished Catch Game
- Read the learning objectives together in plain words

### Part 2: Direct Instruction (18 minutes)

**Demonstrate Key Concepts:**

1. **Variables** (7 min)
   - Make a variable called Score and show it on the stage
   - Compare `set Score to 0` with `change Score by 1`
   - Ask what happens on the second game if nothing sets Score back to 0

2. **Random positions** (4 min)
   - Run `pick random (-220) to (220)` five times by clicking the block
   - Mark the results on a number line
   - Explain why the limits stop just short of the edge of the stage

3. **Clones** (7 min)
   - Create a clone, move the original away, and show two sprites from one
   - Show `when I start as a clone` and explain that every clone runs it
   - Leave out `delete this clone` and watch copies pile up

### Part 3: Guided Practice (45 minutes)

**Students Follow Tutorial:** games/02-catch-game/tutorial.md, at their own pace.

**Checkpoints:**

1. **Checkpoint 1 (10 min):** Catcher follows the mouse along the bottom
   - Ask: "What keeps it at the same height?"
2. **Checkpoint 2 (25 min):** Objects fall from random places
   - Ask: "Where does each clone get its x position?"
3. **Checkpoint 3 (35 min):** Score goes up on a catch and lives go down on a miss
   - Ask: "Which block decides between the two?"
4. **Checkpoint 4 (45 min):** The game ends when time or lives run out, or at 21 points
   - Ask: "Show me each ending."

**Differentiation:**
- **Fast Finishers:** Start the good and bad objects challenge
- **Struggling Students:** Leave out lives at first; a score and a timer already make a full game
- **Alternative:** Give students a project with the three variables already made

### Part 4: Independent Exploration (5-15 minutes)

**Challenges:**
Students choose from:
- Change the falling speed or the gap between clones
- Add a second object that takes points away
- Make objects fall faster as the score rises
- Add a bonus for several catches in a row

### Part 5: Share and Reflect (5-15 minutes)

**Gallery Walk:**
- Students try two or three of each other's projects
- Each player leaves one thing they liked and one suggestion

**Class Discussion:**
- "Which variable was hardest to get right?"
- "What changes when clones appear twice as often?"
- "Is your game fair? How do you know?"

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
| Catcher follows the mouse | ☐ | ☐ | ☐ |
| Objects fall from random positions | ☐ | ☐ | ☐ |
| Score and lives change correctly | ☐ | ☐ | ☐ |
| Game ends in every case it should | ☐ | ☐ | ☐ |
| Can explain what a variable stores | ☐ | ☐ | ☐ |
| Attempted customisation | ☐ | ☐ | ☐ |

## Common Student Challenges

### Challenge 1: Score starts where the last game ended
**Cause:** No `set Score to 0` under the green flag  
**Solution:** Add it to the setup script and ask why `change` would not work

### Challenge 2: Nothing falls
**Cause:** The clone script starts with the green flag, or has no `show` block  
**Solution:** Use `when I start as a clone`, then `show`

### Challenge 3: Every miss counts as a catch, or the reverse
**Cause:** The `touching` test sits inside the falling loop  
**Solution:** Move it below `repeat until`, so it runs once at the bottom

### Challenge 4: Clones pile up
**Cause:** `delete this clone` is missing or inside the loop  
**Solution:** Make it the last block of the clone script

### Challenge 5: Nobody can win
**Cause:** 21 catches in 30 seconds needs almost every object  
**Solution:** Lower the target or shorten the wait between clones, then test again

## Extension Ideas

### For Next Class
- Store a high score that survives a restart of the game
- Levels that speed up
- Power-ups that add time or lives

### Cross-Curricular Connections
- **Math:** Record ten games and find the average score
- **Science:** Compare steady falling here with real falling, which speeds up
- **Art:** Draw a themed set of objects and a catcher
- **Writing:** Write the rules for someone who has never played

## Homework/Take-Home

**Optional:** Change one number, play five games, and write down what it did to your score

## Teacher Notes

### Before Class
- Build the game once yourself; clones are easier to teach when you have seen them go wrong
- Bring a soft ball and a box for the opening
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
- Scores change as expected and reset each game
- Students use the word "variable" without prompting
- Students adjust numbers to make the game fair

## Follow-Up

**Next Lesson:** Maze Game (painting levels and sensing colours)  
**Bridge:** "Next time you draw the world yourself, and the walls push back!"

## Resources

- Tutorial: games/02-catch-game/tutorial.md
- Scratch Wiki: https://en.scratch-wiki.info
- Block Reference: scripts/menu.py (option 5)

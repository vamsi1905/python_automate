# Lesson Plan: Pong Game

## Lesson Overview

**Game:** Pong Game  
**Grade Level:** 7-8  
**Duration:** 85-110 minutes, or two shorter sessions  
**Group Size:** Individual or pairs

## Learning Objectives

By the end of this lesson, students will be able to:
1. Move a ball using separate x and y speeds
2. Reverse a direction by changing the sign of a speed
3. Program an opponent that follows a simple rule
4. Track two scores and end the match
5. Break a larger program into short scripts with one job each

## Standards Alignment

- **CSTA 2-AP-11:** Create clearly named variables and perform operations on their values
- **CSTA 2-AP-12:** Design and iteratively develop programs that combine control structures
- **CSTA 2-AP-13:** Decompose problems into manageable sub-problems

## Materials Needed

- Computers with internet access
- Access to scratch.mit.edu
- Projector for demonstration
- Optional: Printed tutorial from games/05-pong-game/tutorial.md
- Optional: Headphones for students

## Prerequisite Knowledge

- Variables, `forever`, `if/then` and `touching`
- Negative numbers, including multiplying by -1
- At least two of the earlier games

## Lesson Vocabulary

- **Velocity:** Speed together with direction
- **X speed and Y speed:** How far the ball moves across and up in each step
- **Bounce:** A change of direction after a collision
- **AI opponent:** Rules that let the computer play; here, "follow the ball"
- **Serve:** Putting the ball back in play after a point

## Lesson Structure

### Part 1: Introduction (5-10 minutes)

**Hook/Engagement:**
- Roll a ball against a wall at an angle and have students predict its path
- Ask: "Which part of its movement changed, across or towards the wall?"
- Explain that the game keeps those two parts in two variables

**Learning Goals:**
- Show a finished Pong Game
- Read the learning objectives together in plain words

### Part 2: Direct Instruction (20 minutes)

**Demonstrate Key Concepts:**

1. **Two speeds** (8 min)
   - Set X speed to 5 and Y speed to 0, then 0 and 3, then both
   - Ask students to predict each path before you run it
   - Show why the starting X speed must never be 0

2. **Bouncing** (6 min)
   - Multiply Y speed by -1 at the top and bottom
   - Show why the paddles set the sign directly: right after yours, left after the computer's

3. **The computer paddle** (6 min)
   - First let it copy the ball exactly, and let someone try to win
   - Then limit it to 4 steps at a time
   - Discuss: a beatable opponent is a design choice

### Part 3: Guided Practice (50 minutes)

**Students Follow Tutorial:** games/05-pong-game/tutorial.md, at their own pace.

**Checkpoints:**

1. **Checkpoint 1 (10 min):** Your paddle follows the mouse and stays on the stage
   - Ask: "What stops it leaving?"
2. **Checkpoint 2 (20 min):** Ball moves and bounces off top and bottom
   - Ask: "Which variable changes sign?"
3. **Checkpoint 3 (35 min):** Ball returns from your paddle
   - Ask: "Why must the X speed be positive here?"
4. **Checkpoint 4 (50 min):** Computer plays, both scores count, first to 11 wins
   - Ask: "What makes the computer miss?"

**Differentiation:**
- **Fast Finishers:** Add a two-player mode or a difficulty choice
- **Struggling Students:** Play against a wall on the right before adding the computer
- **Alternative:** Split the lesson: ball and paddle first, opponent and scoring second

### Part 4: Independent Exploration (5-15 minutes)

**Challenges:**
Students choose from:
- Add a second player on the W and S keys
- Speed the ball up during long rallies
- Add a power-up
- Turn it into Breakout by swapping the computer for bricks

### Part 5: Share and Reflect (5-15 minutes)

**Gallery Walk:**
- Students try two or three of each other's projects
- Each player leaves one thing they liked and one suggestion

**Class Discussion:**
- "How did you make the computer beatable?"
- "What happens to the ball when the X speed is small and the Y speed is large?"
- "Which script was hardest to test alone?"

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
| Ball moves with two speeds | ☐ | ☐ | ☐ |
| Ball bounces from walls and both paddles | ☐ | ☐ | ☐ |
| Computer paddle follows the ball | ☐ | ☐ | ☐ |
| Scores and match end work | ☐ | ☐ | ☐ |
| Can explain what changing the sign does | ☐ | ☐ | ☐ |
| Attempted customisation | ☐ | ☐ | ☐ |

## Common Student Challenges

### Challenge 1: Ball only goes up and down
**Cause:** X speed is 0  
**Solution:** Start it at 5 or -5, as the tutorial does

### Challenge 2: Ball shakes inside a paddle
**Cause:** The sign flips on every frame  
**Solution:** Set a positive speed at your paddle and a negative one at the computer's

### Challenge 3: Computer never misses
**Cause:** Its paddle copies the ball's y position  
**Solution:** Limit it to `change y by 4`

### Challenge 4: One point counts many times
**Cause:** The ball is not sent back to the centre  
**Solution:** Move it to x: 0, y: 0 when a point is scored

### Challenge 5: Scores carry over
**Cause:** They are not set to 0 under the green flag  
**Solution:** Reset each score in its paddle's script

## Extension Ideas

### For Next Class
- Easy, medium and hard buttons
- Best of three matches
- A spin that depends on how fast the paddle moves

### Cross-Curricular Connections
- **Math:** Plot the ball every step and find the slope of its path
- **Science:** Compare this bounce with a real one, which loses energy
- **History:** Look up Pong (1972) and what arcades were like
- **PE:** Play table tennis and notice how players aim

## Homework/Take-Home

**Optional:** Set the computer to 2, 4 and 6 steps, play three points each, and record who won

## Teacher Notes

### Before Class
- Try the game at speeds 2, 4 and 6 so you can show the difference
- Plan for two sessions unless students finished Clicker quickly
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
- Students describe movement as two parts
- Students test one script at a time
- Close matches, and groans when the computer wins

## Follow-Up

**Next Lesson:** Voice Math Quiz (asking questions and checking answers)  
**Bridge:** "Next time your program asks the questions!"

## Resources

- Tutorial: games/05-pong-game/tutorial.md
- Scratch Wiki: https://en.scratch-wiki.info
- Block Reference: scripts/menu.py (option 5)

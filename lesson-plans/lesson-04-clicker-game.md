# Lesson Plan: Clicker Game

## Lesson Overview

**Game:** Clicker Game  
**Grade Level:** 6-8  
**Duration:** 85-110 minutes, or two shorter sessions  
**Group Size:** Individual or pairs

## Learning Objectives

By the end of this lesson, students will be able to:
1. Use several variables that affect one another
2. Write a purchase: check, subtract, reward, raise the price
3. Use multiplication to make prices grow
4. Build buttons that show whether they can be used
5. Balance a game by testing and changing numbers

## Standards Alignment

- **CSTA 2-AP-11:** Create clearly named variables and perform operations on their values
- **CSTA 2-AP-13:** Decompose problems into manageable sub-problems
- **CCSS Math:** Operations and Algebraic Thinking

## Materials Needed

- Computers with internet access
- Access to scratch.mit.edu
- Projector for demonstration
- Optional: Printed tutorial from games/04-clicker-game/tutorial.md
- Optional: Headphones for students

## Prerequisite Knowledge

- Making and changing variables (Catch Game)
- `if/then` and `forever`
- Multiplying by 2 and by 1.5

## Lesson Vocabulary

- **Upgrade:** Something you buy that makes you earn faster
- **Passive income:** Points that arrive without clicking
- **Economy:** How a game lets players earn and spend
- **Balance:** Setting numbers so the game is neither too easy nor too slow
- **Feedback:** What the player sees or hears after acting

## Lesson Structure

### Part 1: Introduction (5-10 minutes)

**Hook/Engagement:**
- Offer a choice: 1 cookie per click for a minute, or pay 10 cookies to get 2 per click
- Let pairs work out when the upgrade pays for itself (after 10 more clicks)
- Ask: "Why do games make each upgrade cost more?"

**Learning Goals:**
- Show a finished Clicker Game
- Read the learning objectives together in plain words

### Part 2: Direct Instruction (18 minutes)

**Demonstrate Key Concepts:**

1. **Earning** (5 min)
   - Use `change Cookies by (Per Click)`, not `by 1`
   - Ask why a variable is better there than a number

2. **Buying** (8 min)
   - Write the four steps on the board: check, subtract, reward, raise the price
   - Build them in that order for the click upgrade
   - Read `not (Cookies < Cost)` aloud as "I have at least enough"
   - Swap two steps and ask what goes wrong

3. **Growing prices** (5 min)
   - Double 10 five times on the board: 10, 20, 40, 80, 160, 320
   - Compare with adding 10 each time
   - Show that `set` with a multiplication does this

### Part 3: Guided Practice (50 minutes)

**Students Follow Tutorial:** games/04-clicker-game/tutorial.md, at their own pace.

**Checkpoints:**

1. **Checkpoint 1 (10 min):** Clicking the cookie earns cookies
   - Ask: "Where does the amount come from?"
2. **Checkpoint 2 (25 min):** Click upgrade works and its price doubles
   - Ask: "Show me the four steps in your code."
3. **Checkpoint 3 (40 min):** Cursors earn cookies every second
   - Ask: "What happens if you buy three?"
4. **Checkpoint 4 (50 min):** A third upgrade works, with its own price
   - Ask: "Which numbers did you choose, and why?"

**Differentiation:**
- **Fast Finishers:** Add achievements or a golden cookie
- **Struggling Students:** Stop after the click upgrade; one working purchase covers the main idea
- **Alternative:** Split the lesson: earning and one upgrade first, passive income second

### Part 4: Independent Exploration (5-15 minutes)

**Challenges:**
Students choose from:
- Add a farm or a factory
- Add an achievement at 100 cookies
- Add a reset button
- Change the theme from cookies to something else

### Part 5: Share and Reflect (5-15 minutes)

**Gallery Walk:**
- Students try two or three of each other's projects
- Each player leaves one thing they liked and one suggestion

**Class Discussion:**
- "How long until the first upgrade? Is that right?"
- "Did one upgrade make all the others pointless?"
- "Which number changed the game most?"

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
| Clicking earns cookies | ☐ | ☐ | ☐ |
| Purchase subtracts the right amount | ☐ | ☐ | ☐ |
| Price rises after each purchase | ☐ | ☐ | ☐ |
| Passive income works | ☐ | ☐ | ☐ |
| Can explain the four purchase steps | ☐ | ☐ | ☐ |
| Adjusted numbers after testing | ☐ | ☐ | ☐ |

## Common Student Challenges

### Challenge 1: Cookies go below zero
**Cause:** The check is missing or compares the wrong variable  
**Solution:** Test the cost before subtracting

### Challenge 2: Upgrade is free
**Cause:** The cost is added, or never subtracted  
**Solution:** Use `change Cookies by (Cost * -1)`

### Challenge 3: Price never rises
**Cause:** `change` was used, or the result was not stored  
**Solution:** Use `set Cost to (Cost * 2)`

### Challenge 4: Two buttons share a price
**Cause:** One cost variable is used for both upgrades  
**Solution:** Give each upgrade its own cost variable

### Challenge 5: Prices show decimals
**Cause:** Multiplying by 1.5 does not always give a whole number  
**Solution:** Put `round` around the multiplication

## Extension Ideas

### For Next Class
- Upgrades that boost other upgrades
- A reset that keeps a permanent bonus
- A timed double-earnings event

### Cross-Curricular Connections
- **Math:** Graph a price that doubles beside one that rises by 10
- **Economics:** Discuss saving for a big purchase or buying small ones now
- **Art:** Design buttons that are clear without reading
- **Health:** Talk about why clicker games are hard to put down

## Homework/Take-Home

**Optional:** Play your game for five minutes and write down when each upgrade was bought

## Teacher Notes

### Before Class
- Set aside time for two sessions if your class is new to variables
- Write the four purchase steps on a card for each pair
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
- Students argue about numbers with evidence from play
- Purchases never leave a negative balance
- Students can predict the next price

## Follow-Up

**Next Lesson:** Pong Game (speed, direction and a computer opponent)  
**Bridge:** "Next time you will teach the computer to play against you!"

## Resources

- Tutorial: games/04-clicker-game/tutorial.md
- Scratch Wiki: https://en.scratch-wiki.info
- Block Reference: scripts/menu.py (option 5)

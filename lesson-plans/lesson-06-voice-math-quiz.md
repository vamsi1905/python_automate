# Lesson Plan: Voice Math Quiz

## Lesson Overview

**Game:** Voice Math Quiz  
**Grade Level:** 3-8  
**Duration:** 50-75 minutes (flexible)  
**Group Size:** Individual or pairs

## Learning Objectives

By the end of this lesson, students will be able to:
1. Explain the steps a quiz program repeats: ask, listen, check, reply
2. Build a question from random numbers
3. Compare an answer with the correct result
4. Describe why speech is harder for a computer than typing
5. Give feedback that helps the person learn

## Standards Alignment

- **CSTA 1B-AP-09:** Create programs using variables
- **CSTA 1B-AP-10:** Create programs with loops and events
- **CSTA 1B-AP-15:** Test and refine programs
- **ISTE 1.5:** Computational Thinker - Develop and test solutions

## Materials Needed

- Computers with internet access
- Access to scratch.mit.edu
- Projector for demonstration
- Mittens the Math Cat: games/06-voice-math-quiz/index.html
- Optional: Headphones for students

## Prerequisite Knowledge

- Variables and random numbers (Catch Game)
- `repeat` and `if/then/else`
- Adding numbers up to 10

## Lesson Vocabulary

- **Input:** What the user gives the program
- **Speech recognition:** Turning spoken words into text
- **Join:** A block that sticks pieces of text together
- **Feedback:** What the program says after an answer
- **Loop:** Code that repeats, once per question here

## Lesson Structure

### Part 1: Introduction (5-10 minutes)

**Hook/Engagement:**
- Play a short round of Mittens the Math Cat together, on the projector
- Have students answer clearly, then in a full sentence, then in a whisper
- Ask: "What did Mittens have to do between hearing you and replying?"

**Learning Goals:**
- Play the finished quiz
- Read the learning objectives together in plain words

### Part 2: Direct Instruction (15 minutes)

**Demonstrate Key Concepts:**

1. **The quiz loop** (5 min)
   - Draw it on the board: ask, listen, check, reply, repeat
   - Match each step to something Mittens just did

2. **Building a question** (5 min)
   - Pick two random numbers and store them as A and B
   - Use `join` to make "What is 3 plus 4?"
   - Ask why the numbers must be stored before asking

3. **Checking an answer** (5 min)
   - Show `ask and wait` and the `answer` block
   - Compare `answer` with A + B
   - Say why typing "seven" fails here but works with Mittens

### Part 3: Guided Practice (20 minutes)

**Build this in Scratch.** Make variables `A`, `B` and `Score`, then add to any sprite:

```
When [green flag] clicked
set [Score v] to [0]
repeat (10)
  set [A v] to (pick random (1) to (10))
  set [B v] to (pick random (1) to (10))
  ask (join (join [What is ] (A)) (join [ plus ] (join (B) [?]))) and wait
  if <(answer) = ((A) + (B))> then
    change [Score v] by (1)
    say [Correct!] for (1) seconds
  else
    say (join [The answer is ] ((A) + (B))) for (2) seconds
  end
end
say (join [Your score: ] (Score)) for (3) seconds
```

**Checkpoints:**

1. **Checkpoint 1 (5 min):** The sprite asks a question with random numbers
   - Ask: "Run it three times. Are the questions different?"
2. **Checkpoint 2 (12 min):** Right and wrong answers get different replies
   - Ask: "What does the player learn from a wrong answer?"
3. **Checkpoint 3 (20 min):** Ten questions, then a final score
   - Ask: "Which block counts the questions?"

**Differentiation:**
- **Fast Finishers:** Add subtraction without negative answers, or the Text to Speech extension
- **Struggling Students:** Use one fixed question first, then swap in random numbers
- **Alternative:** Work without computers: one student is the quiz program and follows the loop on the board

### Part 4: Independent Exploration (5-15 minutes)

**Challenges:**
Students choose from:
- Add subtraction or multiplication
- Read questions aloud with the Text to Speech extension
- Change the reply after three right in a row
- Quiz something else, such as capitals, using two lists

### Part 5: Share and Reflect (5-15 minutes)

**Gallery Walk:**
- Students try two or three of each other's projects
- Each player leaves one thing they liked and one suggestion

**Class Discussion:**
- "When did Mittens mishear someone? Why might that be?"
- "Is it fair if a program understands some voices better than others?"
- "What makes feedback kind and useful?"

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
| Question uses random numbers | ☐ | ☐ | ☐ |
| Answer is checked correctly | ☐ | ☐ | ☐ |
| Wrong answers get helpful feedback | ☐ | ☐ | ☐ |
| Score is shown at the end | ☐ | ☐ | ☐ |
| Can explain the quiz loop | ☐ | ☐ | ☐ |
| Attempted customisation | ☐ | ☐ | ☐ |

## Common Student Challenges

### Challenge 1: Every answer is wrong
**Cause:** A and B are picked again after the question  
**Solution:** Pick them once, before `ask`

### Challenge 2: "seven" is marked wrong
**Cause:** Scratch compares it with the number 7  
**Solution:** Tell players to type digits, or accept both as a challenge

### Challenge 3: Words run together
**Cause:** Spaces are missing inside `join`  
**Solution:** Add a space at the end of "What is "

### Challenge 4: Mittens does not hear anyone
**Cause:** The microphone is blocked, or the browser cannot listen  
**Solution:** Type the answer in the box; the quiz works the same way

### Challenge 5: Microphones hear the next table
**Cause:** A full classroom is noisy  
**Solution:** Use headsets, or turn the microphone off in Settings

## Extension Ideas

### For Next Class
- A times-table trainer that repeats missed questions
- A two-player quiz
- A quiz about another subject, made for a younger class

### Cross-Curricular Connections
- **Math:** Choose numbers that practise what the class is learning
- **Languages:** Quiz number words in another language
- **Science:** Test how distance or noise affects what is heard
- **Citizenship:** Discuss where a recording of your voice might go

## Homework/Take-Home

**Optional:** Quiz someone at home with your project and ask what one thing would improve it

## Teacher Notes

### Before Class
- Open `games/06-voice-math-quiz/index.html` in Chrome or Edge and test it on the classroom computer
- **Decide about microphones.** Spoken answers may be sent to the browser maker's speech service. Check your school's rules, or turn the microphone off in Settings and have students type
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
- Students can name the four steps of the loop
- Quizzes give the right answer after a mistake
- Students test each other's quizzes with odd answers

## Follow-Up

**Next Lesson:** Create Your Own! (a game of the student's design)  
**Bridge:** "You have made six kinds of program. What will you invent?"

## Resources

- Mittens the Math Cat: games/06-voice-math-quiz/README.md
- Scratch Wiki: https://en.scratch-wiki.info
- Block Reference: scripts/menu.py (option 5)

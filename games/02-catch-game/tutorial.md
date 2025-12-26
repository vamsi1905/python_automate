# Catch Game Tutorial

## Game Overview
Create a game where you move a basket to catch falling objects! Learn about variables, scoring, and cloning.

**Difficulty:** Beginner-Intermediate
**Time:** 45-60 minutes
**Age:** 9+ years

## What You'll Learn
- Creating and using variables
- Cloning sprites
- Random positioning
- Score tracking
- Game timer
- Winning and losing conditions

## Step-by-Step Instructions

### Part 1: Set Up Your Project

1. **Start a New Project**
   - Go to Scratch and click "Create"
   - Delete the default cat sprite

2. **Choose Your Sprites**
   - Add a "Catcher" sprite (e.g., Bowl, Basket, or Boat)
   - Position it at the bottom of the screen
   - Add a "Falling Object" sprite (e.g., Apple, Ball, Star)
   - Make the falling object smaller (set size to 50%)

3. **Add a Background**
   - Choose a simple backdrop (e.g., Blue Sky, Night Sky)

### Part 2: Create Variables

Variables store information like score and time!

1. **Click "Make a Variable" in the Variables category**
   - Create a variable called "Score"
   - Leave "For all sprites" selected
   - Click OK

2. **Create more variables:**
   - "Time" (for countdown timer)
   - "Lives" (how many misses allowed)

You should see these three boxes on the stage!

### Part 3: Move the Catcher

1. **Click on the Catcher sprite**

2. **Add this code:**

```
When [green flag] clicked
set [Score v] to [0]
set [Lives v] to [3]
set [Time v] to [30]
go to x: (0) y: (-140)
forever
  set x to (mouse x)
end
```

**What This Does:**
- Resets score to 0 when starting
- Gives you 3 lives
- Sets timer to 30 seconds
- Catcher follows your mouse left and right
- Stays at the bottom (y: -140)

3. **Test It!**
   - Move your mouse and the catcher should follow

### Part 4: Make Objects Fall

1. **Click on the Falling Object sprite**

2. **Add this code:**

```
When [green flag] clicked
hide
forever
  create clone of [myself v]
  wait (1) seconds
end
```

3. **Add another script for the clone:**

```
When I start as a clone
go to x: (pick random (-220) to (220)) y: (180)
show
repeat until <(y position) < [-160]>
  change y by (-5)
end
if <touching [Catcher v]?> then
  change [Score v] by (1)
  play sound [Pop v] until done
else
  change [Lives v] by (-1)
end
delete this clone
```

**What This Does:**
- Main sprite stays hidden and creates clones every second
- Each clone starts at random x position at top (y: 180)
- Falls down by changing y by -5
- If it touches the catcher, add 1 point
- If it misses, lose 1 life
- Clone deletes itself after checking

### Part 5: Add the Timer

1. **Click on the Catcher sprite**

2. **Add this new script:**

```
When [green flag] clicked
set [Time v] to [30]
repeat until <(Time) = [0]>
  wait (1) seconds
  change [Time v] by (-1)
end
say [Game Over!] for (2) seconds
stop [all v]
```

**What This Does:**
- Counts down from 30 seconds
- Waits 1 second, then subtracts 1 from Time
- When time reaches 0, game ends

### Part 6: Add Lives System

1. **Click on the Falling Object sprite**

2. **Update the clone script:**

```
When I start as a clone
go to x: (pick random (-220) to (220)) y: (180)
show
repeat until <(y position) < [-160]>
  change y by (-5)
end
if <touching [Catcher v]?> then
  change [Score v] by (1)
  play sound [Pop v] until done
else
  change [Lives v] by (-1)
  play sound [Boing v] until done
  if <(Lives) < [1]> then
    say [Out of Lives!] for (2) seconds
    stop [all v]
  end
end
delete this clone
```

**What This Does:**
- Loses a life when you miss
- Plays a sound when missing
- Game ends if lives reach 0

### Part 7: Make It Look Better!

#### Add Win Condition

1. **Click Catcher sprite, add new script:**

```
When [green flag] clicked
forever
  if <(Score) > [20]> then
    say [You Win!] for (2) seconds
    stop [all v]
  end
end
```

#### Add Visual Feedback

Add this to the Falling Object clone script after catching:

```
When I start as a clone
go to x: (pick random (-220) to (220)) y: (180)
show
repeat until <(y position) < [-160]>
  change y by (-5)
end
if <touching [Catcher v]?> then
  change [Score v] by (1)
  set [color v] effect to (100)
  play sound [Pop v] until done
  clear graphic effects
else
  change [Lives v] by (-1)
  play sound [Boing v] until done
  if <(Lives) < [1]> then
    say [Out of Lives!] for (2) seconds
    stop [all v]
  end
end
delete this clone
```

## Complete Code Summary

### Catcher Sprite (3 scripts)

**Script 1: Movement and Setup**
```
When [green flag] clicked
set [Score v] to [0]
set [Lives v] to [3]
set [Time v] to [30]
go to x: (0) y: (-140)
forever
  set x to (mouse x)
end
```

**Script 2: Timer**
```
When [green flag] clicked
set [Time v] to [30]
repeat until <(Time) = [0]>
  wait (1) seconds
  change [Time v] by (-1)
end
say [Game Over!] for (2) seconds
stop [all v]
```

**Script 3: Win Condition**
```
When [green flag] clicked
forever
  if <(Score) > [20]> then
    say [You Win!] for (2) seconds
    stop [all v]
  end
end
```

### Falling Object Sprite (2 scripts)

**Script 1: Clone Creator**
```
When [green flag] clicked
hide
forever
  create clone of [myself v]
  wait (1) seconds
end
```

**Script 2: Clone Behavior**
```
When I start as a clone
go to x: (pick random (-220) to (220)) y: (180)
show
repeat until <(y position) < [-160]>
  change y by (-5)
end
if <touching [Catcher v]?> then
  change [Score v] by (1)
  set [color v] effect to (100)
  play sound [Pop v] until done
  clear graphic effects
else
  change [Lives v] by (-1)
  play sound [Boing v] until done
  if <(Lives) < [1]> then
    say [Out of Lives!] for (2) seconds
    stop [all v]
  end
end
delete this clone
```

## Challenges to Try

### Easy Challenges
1. Change the falling speed (change y by -5 to -8)
2. Change how often objects fall (wait 1 seconds to 0.5)
3. Add more lives (set Lives to 5)
4. Increase the time limit

### Medium Challenges
1. Add different types of falling objects:
   - Good objects (add points)
   - Bad objects (subtract points)
   - Use costumes to make them different colors
2. Make objects fall faster as score increases
3. Add combo system (bonus for catching multiple in a row)

### Hard Challenges
1. Add power-ups that:
   - Give extra lives
   - Slow down time
   - Make catcher bigger temporarily
2. Add different levels with increasing difficulty
3. Create a high score system using a list

## Debugging Tips

**Objects not falling?**
- Check that "create clone" is in a forever loop
- Make sure the clone script says "when I start as a clone"

**Score not changing?**
- Check variable name is exactly "Score" in all blocks
- Make sure "change Score by 1" is inside the "if touching" block

**Game doesn't end?**
- Check that Lives is spelled the same everywhere
- Make sure "stop all" is in the right place

**Clones pile up at bottom?**
- Make sure "delete this clone" is at the end of the clone script
- Check that it's OUTSIDE the repeat loop

## What You Learned

Congratulations! You've learned:
- How to create and use variables
- How cloning works in Scratch
- How to use random numbers
- How to track score and lives
- How to make a timer
- Win and lose conditions
- If-else logic

## Next Steps

Ready for more? Try the **Maze Game** tutorial next to learn about:
- Drawing your own sprites
- Complex collision detection
- Level design
- Multiple backdrops

---

**Try This:** Can you add a second type of falling object worth more points but harder to catch?

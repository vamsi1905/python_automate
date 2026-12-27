# Pong Game Tutorial

## Game Overview
Create the classic Pong game with paddles, a bouncing ball, and scoring! Learn about physics, AI, and competitive gameplay.

**Difficulty:** Advanced
**Time:** 60-90 minutes
**Age:** 12+ years

## What You'll Learn
- Ball physics (velocity and direction)
- Paddle AI (computer opponent)
- Bounce mechanics
- Score tracking for two players
- Precise collision detection
- Game reset and replay

## What We're Building

Classic Pong with:
- Two paddles (Player vs Computer)
- Bouncing ball with realistic physics
- Score tracking
- Increasing difficulty
- Sound effects

## Step-by-Step Instructions

### Part 1: Set Up Your Project

1. **Start a New Project**
   - Create new Scratch project
   - Delete the cat sprite

2. **Create Variables** (All for all sprites)
   - `Player Score`
   - `Computer Score`
   - `Ball X Speed`
   - `Ball Y Speed`

3. **Create Sprites:**
   - **Paddle** - Paint a thin rectangle (10 wide, 60 tall)
   - **Ball** - Paint a small circle or use Ball sprite
   - **Computer Paddle** - Duplicate the Paddle sprite

4. **Set Up Stage:**
   - Choose a simple backdrop or paint it black
   - Add a white line down the middle (optional but cool!)

### Part 2: Create the Player Paddle

1. **Click on Paddle sprite**

2. **Add this code:**

```
When [green flag] clicked
set [Player Score v] to [0]
go to x: (-220) y: (0)
forever
  set y to (mouse y)
  if <(y position) > [160]> then
    set y to (160)
  end
  if <(y position) < [-160]> then
    set y to (-160)
  end
end
```

**What This Does:**
- Paddle follows mouse up/down
- Stays at left side (x: -220)
- Can't go off screen (limited to y: -160 to 160)

3. **Test It!** Move your mouse - paddle should follow

### Part 3: Create the Ball

1. **Click on Ball sprite**

2. **Add starting code:**

```
When [green flag] clicked
set [Ball X Speed v] to (((pick random (0) to (1)) * (10)) - (5))
set [Ball Y Speed v] to (pick random (-3) to (3))
go to x: (0) y: (0)
```

3. **Add ball movement:**

```
When [green flag] clicked
set [Ball X Speed v] to (((pick random (0) to (1)) * (10)) - (5))
set [Ball Y Speed v] to (pick random (-3) to (3))
go to x: (0) y: (0)
forever
  change x by (Ball X Speed)
  change y by (Ball Y Speed)
end
```

**What This Does:**
- Ball starts at center
- Moves based on X and Y speed variables
- X speed starts at 5 or -5, picked at random: (0 or 1) x 10 - 5
- It is never 0, so the ball always heads for a paddle

4. **Test It!** Ball should move in a straight line

### Part 4: Add Bounce Off Top/Bottom

1. **Still on Ball sprite, add new script:**

```
When [green flag] clicked
forever
  if <<(y position) > [170]> or <(y position) < [-170]>> then
    set [Ball Y Speed v] to ((Ball Y Speed) * (-1))
    play sound [Boing v] until done
  end
end
```

**What This Does:**
- Detects if ball hits top (y > 170) or bottom (y < -170)
- Reverses Y direction (multiplies by -1)
- Plays bounce sound

5. **Test It!** Ball should bounce off top and bottom

### Part 5: Add Paddle Collision

1. **Add another script to Ball sprite:**

```
When [green flag] clicked
forever
  if <touching [Paddle v]?> then
    set [Ball X Speed v] to (pick random (4) to (7))
    set [Ball Y Speed v] to ((mouse y) - (y position))
    set [Ball Y Speed v] to ((Ball Y Speed) / (10))
    play sound [Boing v] until done
  end
end
```

**What This Does:**
- Sends the ball back to the right (positive X speed) at a random speed
- Always positive, so the ball cannot get stuck inside the paddle
- Y speed depends on where paddle hit (spin effect!)
- Divides by 10 to keep speed reasonable

### Part 6: Add Scoring

1. **Add to Ball sprite:**

```
When [green flag] clicked
forever
  if <(x position) > [230]> then
    change [Player Score v] by (1)
    play sound [Cheer v] until done
    go to x: (0) y: (0)
    set [Ball X Speed v] to [-5]
    set [Ball Y Speed v] to (pick random (-3) to (3))
  end
  if <(x position) < [-230]> then
    change [Computer Score v] by (1)
    play sound [Aww v] until done
    go to x: (0) y: (0)
    set [Ball X Speed v] to [5]
    set [Ball Y Speed v] to (pick random (-3) to (3))
  end
end
```

**What This Does:**
- If ball goes past right edge: Player scores
- If ball goes past left edge: Computer scores
- Ball resets to center
- Ball serves toward player who lost the point

### Part 7: Add Computer Opponent

1. **Click on Computer Paddle sprite**

2. **Position it on the right:**

```
When [green flag] clicked
set [Computer Score v] to [0]
go to x: (220) y: (0)
forever
  set y to ([y position v] of [Ball v])
end
```

**What This Does:**
- Paddle follows ball perfectly (very hard!)

3. **Make it easier - add delay:**

```
When [green flag] clicked
set [Computer Score v] to [0]
go to x: (220) y: (0)
forever
  if <([y position v] of [Ball v]) > (y position)> then
    change y by (4)
  end
  if <([y position v] of [Ball v]) < (y position)> then
    change y by (-4)
  end
  if <(y position) > [160]> then
    set y to (160)
  end
  if <(y position) < [-160]> then
    set y to (-160)
  end
end
```

**What This Does:**
- Moves toward ball at speed 4 (adjustable difficulty!)
- Not instant - more realistic AI
- Stays within screen bounds

### Part 8: Add Computer Paddle Collision

1. **Click on Ball sprite**

2. **Add another script:**

```
When [green flag] clicked
forever
  if <touching [Computer Paddle v]?> then
    set [Ball X Speed v] to (pick random (-7) to (-4))
    play sound [Boing v] until done
  end
end
```

Similar to the player paddle, but the X speed is negative, so the ball goes back to the left!

### Part 9: Add Win Condition

1. **Create new sprite "Game Text" (optional)**

Or add to Ball sprite:

```
When [green flag] clicked
forever
  if <(Player Score) > [10]> then
    say [Player Wins!] for (3) seconds
    stop [all v]
  end
  if <(Computer Score) > [10]> then
    say [Computer Wins!] for (3) seconds
    stop [all v]
  end
end
```

First to 11 points wins!

## Complete Code Summary

### Paddle Sprite (Player)

```
When [green flag] clicked
set [Player Score v] to [0]
go to x: (-220) y: (0)
forever
  set y to (mouse y)
  if <(y position) > [160]> then
    set y to (160)
  end
  if <(y position) < [-160]> then
    set y to (-160)
  end
end
```

### Computer Paddle Sprite

```
When [green flag] clicked
set [Computer Score v] to [0]
go to x: (220) y: (0)
forever
  if <([y position v] of [Ball v]) > (y position)> then
    change y by (4)
  end
  if <([y position v] of [Ball v]) < (y position)> then
    change y by (-4)
  end
  if <(y position) > [160]> then
    set y to (160)
  end
  if <(y position) < [-160]> then
    set y to (-160)
  end
end
```

### Ball Sprite (5 scripts)

**Script 1: Movement**
```
When [green flag] clicked
set [Ball X Speed v] to (((pick random (0) to (1)) * (10)) - (5))
set [Ball Y Speed v] to (pick random (-3) to (3))
go to x: (0) y: (0)
forever
  change x by (Ball X Speed)
  change y by (Ball Y Speed)
end
```

**Script 2: Top/Bottom Bounce**
```
When [green flag] clicked
forever
  if <<(y position) > [170]> or <(y position) < [-170]>> then
    set [Ball Y Speed v] to ((Ball Y Speed) * (-1))
    play sound [Boing v] until done
  end
end
```

**Script 3: Player Paddle Collision**
```
When [green flag] clicked
forever
  if <touching [Paddle v]?> then
    set [Ball X Speed v] to (pick random (4) to (7))
    set [Ball Y Speed v] to ((mouse y) - (y position))
    set [Ball Y Speed v] to ((Ball Y Speed) / (10))
    play sound [Boing v] until done
  end
end
```

**Script 4: Computer Paddle Collision**
```
When [green flag] clicked
forever
  if <touching [Computer Paddle v]?> then
    set [Ball X Speed v] to (pick random (-7) to (-4))
    play sound [Boing v] until done
  end
end
```

**Script 5: Scoring**
```
When [green flag] clicked
forever
  if <(x position) > [230]> then
    change [Player Score v] by (1)
    play sound [Cheer v] until done
    go to x: (0) y: (0)
    set [Ball X Speed v] to [-5]
    set [Ball Y Speed v] to (pick random (-3) to (3))
  end
  if <(x position) < [-230]> then
    change [Computer Score v] by (1)
    play sound [Aww v] until done
    go to x: (0) y: (0)
    set [Ball X Speed v] to [5]
    set [Ball Y Speed v] to (pick random (-3) to (3))
  end
  if <(Player Score) > [10]> then
    say [Player Wins!] for (3) seconds
    stop [all v]
  end
  if <(Computer Score) > [10]> then
    say [Computer Wins!] for (3) seconds
    stop [all v]
  end
end
```

## Challenges to Try

### Easy Challenges
1. Change AI difficulty (change y by 3 for easier, 5 for harder)
2. Adjust win score (first to 5, or 20)
3. Add background music
4. Change ball and paddle colors

### Medium Challenges
1. Add two-player mode:
   - Player 1 uses mouse
   - Player 2 uses W/S keys
   - Remove computer paddle

2. Add power-ups:
   - Make paddle bigger temporarily
   - Make ball slower
   - Reverse controls

3. Show "Game Over" screen with replay button

4. Add ball trail effect (use pen blocks or clones)

### Hard Challenges
1. Add spin mechanics:
   - Moving paddle up while hitting = more upward spin
   - Calculate angle of bounce based on paddle speed

2. Increase ball speed gradually:
   ```
   if <(round((timer) / (10))) = ((timer) / (10))> then
     change [Ball X Speed v] by (0.5)
   end
   ```

3. Add different AI difficulty levels (Easy/Medium/Hard button)

4. Create tournament mode (best of 3 games)

5. Add curved ball trajectory

## Physics Explained

### Velocity
- `Ball X Speed` = horizontal velocity
- `Ball Y Speed` = vertical velocity
- Both combine for diagonal movement

### Reflection
- Multiplying by -1 reverses direction (the top and bottom walls do this)
- The paddles set a new speed with the right sign instead: + goes right, - goes left
- `set to (speed * -1)` = bounce

### Spin
- `(mouse y) - (y position)` = difference
- Divide by 10 for reasonable speed
- Creates angle based on hit location

## Debugging Tips

**Ball goes through paddle?**
- Paddle might be too thin (make wider)
- Ball speed might be too high (reduce to 3-5)

**Ball gets stuck in paddle?**
- Check the sign in each collision script
- Touching **Paddle** needs a positive X speed (goes right)
- Touching **Computer Paddle** needs a negative X speed (goes left)

**Computer too hard/easy?**
- Adjust the `change y by (4)` value
- Higher = harder, Lower = easier
- Try values between 2-6

**Scores not working?**
- Check x position thresholds (230 and -230)
- Make sure variable names match exactly

## What You Learned

Congratulations! You've mastered:
- Physics simulation (velocity, collision)
- AI opponent programming
- Complex collision detection
- Score systems
- Game state management
- Angle calculations
- Multiple scripts working together

## Next Steps

You've completed all tutorials! Now you can:
1. **Combine concepts** - Make a game with elements from all 5 tutorials
2. **Create original games** - Use what you learned to build your own ideas
3. **Learn advanced features:**
   - Custom blocks (My Blocks)
   - Broadcast messages for complex events
   - Pen drawing
   - Video sensing
   - Text-to-speech

4. **Explore Scratch extensions:**
   - Music blocks
   - Pen for drawing
   - Video sensing
   - Text to Speech

## Game Design Tips

**Good Pong Variations:**
- **Breakout:** Remove computer paddle, add bricks to break
- **4-Player Pong:** Paddles on all 4 sides
- **Circular Pong:** Play in a circle instead of rectangle
- **Power Pong:** Add special abilities and power-ups

---

**Congratulations on completing all 5 games!** You're now a Scratch programmer! Share your creations and keep coding!

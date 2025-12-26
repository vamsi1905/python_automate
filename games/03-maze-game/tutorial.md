# Maze Game Tutorial

## Game Overview
Navigate through a maze without touching the walls! Learn about collision detection and level design.

**Difficulty:** Intermediate
**Time:** 45-60 minutes
**Age:** 10+ years

## What You'll Learn
- Painting your own sprites and backdrops
- Collision detection with colors
- Teleporting between levels
- Reset position when hitting walls
- Win conditions

## Step-by-Step Instructions

### Part 1: Draw Your Maze

1. **Start a New Project**
   - Click "Create" in Scratch
   - Delete the cat sprite

2. **Create the Maze Backdrop**
   - Click "Choose a Backdrop" > "Paint"
   - Name it "Level 1"
   - Select a bright color for walls (like RED or BLUE)
   - Draw a maze using the rectangle and brush tools
   - Leave a path from bottom-left to top-right
   - Make the path wide enough (about 40 pixels)

**Maze Design Tips:**
   - Start simple - don't make it too hard!
   - Draw walls in one solid color
   - Leave white/empty space for the path
   - Add a green circle at the end as the goal

3. **Example Maze Layout:**
```
[Goal] ========
      ||      ||
====  ||  ==  ||
||        ||
||  ======||===
||
[Start]========
```

### Part 2: Create the Player

1. **Add a Player Sprite**
   - Click "Paint" to create a new sprite
   - Draw a small ball or character (about 20x20 pixels)
   - Use a color different from your maze walls
   - Name it "Player"

2. **Add Movement Code**

```
When [green flag] clicked
go to x: (-210) y: (-150)
forever
  if <key [up arrow v] pressed?> then
    change y by (3)
  end
  if <key [down arrow v] pressed?> then
    change y by (-3)
  end
  if <key [left arrow v] pressed?> then
    change x by (-3)
  end
  if <key [right arrow v] pressed?> then
    change x by (3)
  end
end
```

**Note:** We use smaller steps (3) for more precise control!

### Part 3: Add Wall Collision

This is the most important part! When you touch a wall, go back to start.

1. **Click on Player sprite**

2. **Add this script:**

```
When [green flag] clicked
forever
  if <touching color [#FF0000]?> then
    go to x: (-210) y: (-150)
    play sound [Boing v] until done
  end
end
```

**Important:**
- Click the color square in "touching color"
- Use the eyedropper tool to select the exact wall color from your maze!
- The color code #FF0000 is just an example

3. **Test It!**
   - Try to move through the maze
   - Touch a wall - you should bounce back to start

### Part 4: Add the Goal

1. **Still on Player sprite, add another script:**

```
When [green flag] clicked
forever
  if <touching color [#00FF00]?> then
    say [You Win!] for (2) seconds
    go to x: (-210) y: (-150)
    wait (1) seconds
  end
end
```

**Remember:**
- Use eyedropper to select the goal color (green)
- Make sure your goal is painted in the maze!

### Part 5: Add a Timer

1. **Create a variable called "Time"**

2. **Add this script to Player:**

```
When [green flag] clicked
set [Time v] to [0]
forever
  wait (0.1) seconds
  change [Time v] by (0.1)
end
```

This counts up to show how long you take!

### Part 6: Create Level 2

1. **Add a New Backdrop**
   - Click backdrops area
   - Duplicate "Level 1" (right-click > duplicate)
   - Rename to "Level 2"
   - Make a harder maze!
   - Keep using same wall color

2. **Update Player Code for Levels**

Replace the win condition script with this:

```
When [green flag] clicked
switch backdrop to [Level 1 v]
forever
  if <touching color [#00FF00]?> then
    if <(backdrop name) = [Level 1]> then
      say [Level Complete!] for (1) seconds
      switch backdrop to [Level 2 v]
      go to x: (-210) y: (-150)
      wait (1) seconds
    else
      say [You Beat the Game!] for (3) seconds
      stop [all v]
    end
  end
end
```

## Complete Code

### Player Sprite (4 scripts total)

**Script 1: Movement**
```
When [green flag] clicked
go to x: (-210) y: (-150)
forever
  if <key [up arrow v] pressed?> then
    change y by (3)
  end
  if <key [down arrow v] pressed?> then
    change y by (-3)
  end
  if <key [left arrow v] pressed?> then
    change x by (-3)
  end
  if <key [right arrow v] pressed?> then
    change x by (3)
  end
end
```

**Script 2: Wall Collision**
```
When [green flag] clicked
forever
  if <touching color [wall color]?> then
    go to x: (-210) y: (-150)
    play sound [Boing v] until done
  end
end
```

**Script 3: Goal & Levels**
```
When [green flag] clicked
switch backdrop to [Level 1 v]
forever
  if <touching color [goal color]?> then
    if <(backdrop name) = [Level 1]> then
      say [Level Complete!] for (1) seconds
      switch backdrop to [Level 2 v]
      go to x: (-210) y: (-150)
      wait (1) seconds
    else
      say [You Beat the Game!] for (3) seconds
      stop [all v]
    end
  end
end
```

**Script 4: Timer**
```
When [green flag] clicked
set [Time v] to [0]
forever
  wait (0.1) seconds
  change [Time v] by (0.1)
end
```

## Challenges to Try

### Easy Challenges
1. Add a third level
2. Change the player sprite to show different costumes when moving
3. Add background music
4. Create a "Best Time" variable to track fastest completion

### Medium Challenges
1. Add moving obstacles (another sprite that patrols)
   ```
   forever
     move (5) steps
     if on edge, bounce
   end
   ```
2. Add a lives system (3 hits to walls = game over)
3. Create different colored walls that do different things:
   - Red walls = restart level
   - Yellow walls = slow you down
   - Blue walls = teleport to random location

### Hard Challenges
1. Add collectible keys:
   - Must collect key before reaching goal
   - Use a variable "Has Key"
2. Create a maze generator that randomly creates levels
3. Add enemies that chase you (combine with Chase Game concepts!)
4. Make a level editor where you draw the maze while playing

## Advanced: Different Start Positions Per Level

```
When [green flag] clicked
switch backdrop to [Level 1 v]
forever
  if <touching color [goal color]?> then
    if <(backdrop name) = [Level 1]> then
      say [Level Complete!] for (1) seconds
      switch backdrop to [Level 2 v]
      go to x: (-200) y: (100)  ← Different position!
      wait (1) seconds
    else
      say [You Beat the Game!] for (3) seconds
      stop [all v]
    end
  end
end
```

## Debugging Tips

**Player goes through walls?**
- Make sure you used the eyedropper to select the EXACT color
- Check all walls are the same color
- Make sure "if touching color" is in a forever loop

**Can't reach the goal?**
- Make the maze path wider
- Reduce movement speed (change by 2 instead of 3)
- Make sure goal color is different from wall color

**Player gets stuck?**
- Check that wall collision sends to correct start position
- Make sure start position isn't inside a wall!

**Level doesn't change?**
- Check backdrop names match exactly (including capitals!)
- Make sure "switch backdrop" block is being used

## Maze Design Best Practices

1. **Test as you build** - Play your maze to make sure it's possible
2. **Start wide** - Begin with wide paths, make them narrower for difficulty
3. **Dead ends** - Add some to make it more challenging
4. **Visual cues** - Use different shades to guide players
5. **Progressive difficulty** - Level 1 easy, Level 2 medium, Level 3 hard

## What You Learned

Congratulations! You've learned:
- How to paint custom sprites and backdrops
- Color-based collision detection
- How to use backdrop switching for levels
- Conditional logic (if-then-else)
- How to design game levels
- Timer implementation

## Next Steps

Ready for more? Try the **Clicker Game** tutorial next to learn about:
- Complex variables and calculations
- Upgrades and power-ups
- Incremental game mechanics
- User interface design

---

**Pro Tip:** Save your project with multiple backdrops as a template for future maze games!

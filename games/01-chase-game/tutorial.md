# Chase Game Tutorial

## Game Overview
Create a fun chase game where you control a character with arrow keys and try to avoid a chasing sprite!

**Difficulty:** Beginner
**Time:** 30-40 minutes
**Age:** 8+ years

## What You'll Learn
- Moving sprites with keyboard controls
- Making sprites follow each other
- Detecting when sprites touch
- Using costumes for animation
- Game over conditions

## Step-by-Step Instructions

### Part 1: Set Up Your Project

1. **Start a New Project**
   - Go to [https://scratch.mit.edu](https://scratch.mit.edu)
   - Click "Create"
   - Delete the default cat sprite (right-click, then Delete)

2. **Choose Your Sprites**
   - Click "Choose a Sprite" (cat icon at bottom right)
   - Pick a character you want to control (e.g., Knight, Dino, Ballerina)
   - Rename it to "Player" by clicking on the name at the top
   - Add another sprite for the chaser (e.g., Dragon, Ghost, Crab)
   - Rename it to "Chaser"

3. **Add a Background**
   - Click "Choose a Backdrop" (picture icon at bottom right)
   - Pick a fun background (e.g., Garden, Space, Castle)

### Part 2: Make the Player Move

1. **Click on the Player sprite**

2. **Add this code to move the Player:**

```
When [green flag] clicked
forever
  if <key [up arrow v] pressed?> then
    change y by (10)
  end
  if <key [down arrow v] pressed?> then
    change y by (-10)
  end
  if <key [left arrow v] pressed?> then
    change x by (-10)
  end
  if <key [right arrow v] pressed?> then
    change x by (10)
  end
end
```

**Code Blocks You Need:**
- Events > When green flag clicked
- Control > forever
- Control > if then (x4)
- Sensing > key [ ] pressed?
- Motion > change y by
- Motion > change x by

3. **Test It!**
   - Click the green flag
   - Use arrow keys to move your player
   - If it's too slow, change the numbers from 10 to 15 or 20

### Part 3: Make the Chaser Follow You

1. **Click on the Chaser sprite**

2. **Add this code to make it chase the player:**

```
When [green flag] clicked
forever
  point towards [Player v]
  move (5) steps
end
```

**Code Blocks You Need:**
- Events > When green flag clicked
- Control > forever
- Motion > point towards [Player]
- Motion > move (5) steps

3. **Test It!**
   - Click the green flag
   - The Chaser should follow your Player
   - If it's too fast, change 5 to 3
   - If it's too slow, change 5 to 7

### Part 4: Add Game Over

1. **Still on the Chaser sprite, modify the code:**

```
When [green flag] clicked
forever
  point towards [Player v]
  move (5) steps
  if <touching [Player v]?> then
    say [Game Over!] for (2) seconds
    stop [all v]
  end
end
```

**New Blocks You Need:**
- Sensing > touching [Player]?
- Looks > say [Game Over!] for (2) seconds
- Control > stop [all]

2. **Test It!**
   - Let the Chaser catch you
   - It should say "Game Over!" and stop the game

### Part 5: Add a Starting Position

Make the game restart properly:

1. **Click on Player sprite, update code:**

```
When [green flag] clicked
go to x: (0) y: (0)
forever
  if <key [up arrow v] pressed?> then
    change y by (10)
  end
  if <key [down arrow v] pressed?> then
    change y by (-10)
  end
  if <key [left arrow v] pressed?> then
    change x by (-10)
  end
  if <key [right arrow v] pressed?> then
    change x by (10)
  end
end
```

2. **Click on Chaser sprite, update code:**

```
When [green flag] clicked
go to x: (200) y: (150)
forever
  point towards [Player v]
  move (5) steps
  if <touching [Player v]?> then
    say [Game Over!] for (2) seconds
    stop [all v]
  end
end
```

**New Block You Need:**
- Motion > go to x: ( ) y: ( )

### Part 6: Make It More Fun!

#### Add Animation to Player

```
When [green flag] clicked
go to x: (0) y: (0)
forever
  if <key [up arrow v] pressed?> then
    change y by (10)
    next costume
  end
  if <key [down arrow v] pressed?> then
    change y by (-10)
    next costume
  end
  if <key [left arrow v] pressed?> then
    change x by (-10)
    next costume
  end
  if <key [right arrow v] pressed?> then
    change x by (10)
    next costume
  end
end
```

**New Block:**
- Looks > next costume

#### Add Sound Effects

Add sounds when caught:

```
When [green flag] clicked
go to x: (200) y: (150)
forever
  point towards [Player v]
  move (5) steps
  if <touching [Player v]?> then
    play sound [Bite v] until done
    say [Game Over!] for (2) seconds
    stop [all v]
  end
end
```

**New Block:**
- Sound > play sound [Bite] until done

Click "Sounds" tab and add a sound effect!

## Challenges to Try

### Easy Challenges
1. Change the speed of the player and chaser
2. Add more backdrops and switch between them
3. Add background music (use when flag clicked > forever > play sound until done)

### Medium Challenges
1. Add a second chaser sprite
2. Make the player turn to face the direction they're moving
3. Add boundaries so sprites can't leave the screen:
   ```
   if <(x position) > (240)> then
     set x to (240)
   end
   ```

### Hard Challenges
1. Add a timer to see how long you survive
2. Add power-ups that make you faster temporarily
3. Make the chaser get faster over time

## Debugging Tips

**Player won't move?**
- Check that you're using "change x by" and "change y by" (not "set")
- Make sure the forever loop is around all the if blocks
- Check the arrow key names are correct

**Chaser not following?**
- Make sure "point towards [Player]" has the correct sprite name
- Check that Player is the exact name of your sprite

**Game doesn't restart properly?**
- Add "go to x: y:" blocks after "when green flag clicked"
- Make sure both sprites have starting positions

## What You Learned

Congratulations! You've learned:
- How to move sprites with keyboard input
- How to make one sprite follow another
- How to detect collisions (touching)
- How to use costumes for animation
- How to add sounds to your game
- How to use x and y coordinates

## Next Steps

Ready for more? Try the **Catch Game** tutorial next to learn about:
- Variables and scoring
- Creating clones
- Random movement
- Difficulty levels

---

**Share your game!** Click "Share" at the top to show your friends!

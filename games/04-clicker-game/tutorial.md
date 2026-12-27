# Clicker Game Tutorial

## Game Overview
Create an idle/clicker game where you click to earn cookies and buy upgrades! Learn about complex math and game economy.

**Difficulty:** Intermediate
**Time:** 60-75 minutes
**Age:** 11+ years

## What You'll Learn
- Multiple interacting variables
- Mathematical operations (multiplication, division)
- Creating buttons and UI elements
- Automated income (passive generation)
- Game economy balancing
- Purchasing systems

## What We're Building

A "Cookie Clicker" style game where:
- Click a cookie to earn points
- Buy upgrades that increase click value
- Buy auto-clickers that generate cookies automatically
- Unlock new upgrades as you progress

## Step-by-Step Instructions

### Part 1: Set Up Your Project

1. **Start a New Project**
   - Create new Scratch project
   - Delete the default cat

2. **Create Variables** (Make all for all sprites)
   - `Cookies` - How many cookies you have
   - `Per Click` - How many cookies each click is worth
   - `Per Second` - Cookies generated automatically per second
   - `Cursor Cost` - Cost of auto-clicker upgrade
   - `Cursors` - Number of auto-clickers owned

3. **Add Sprites**
   - Add a large cookie sprite (or paint a circle)
   - Name it "Cookie"
   - Make it big (paint it large; the code sets its size to 100%)
   - Position at x: -80, y: 40

### Part 2: Basic Clicking

1. **Click on Cookie sprite, add code:**

```
When [green flag] clicked
set [Cookies v] to [0]
set [Per Click v] to [1]
set [Per Second v] to [0]
set [Cursors v] to [0]
set [Cursor Cost v] to [10]
set size to (100) %
```

2. **Add click detection:**

```
When this sprite clicked
change [Cookies v] by (Per Click)
play sound [Chomp v] until done
set size to (110) %
wait (0.1) seconds
set size to (100) %
```

**What This Does:**
- Clicking adds cookies based on Per Click value
- Cookie grows slightly when clicked (visual feedback)
- Plays a sound

3. **Test It!** Click the cookie and watch your cookies increase!

### Part 3: Create First Upgrade Button

1. **Add a new sprite (paint or choose Button)**
   - Make a rectangle shape
   - Add text "Upgrade Click"
   - Name it "UpgradeClick"
   - Position at x: 120, y: 100

2. **Add code to UpgradeClick sprite:**

```
When [green flag] clicked
set [Upgrade Cost v] to [10]
forever
  if <not <(Cookies) < (Upgrade Cost)>> then
    set [brightness v] effect to (20)
  else
    set [brightness v] effect to (-30)
  end
end
```

**New Variable:** Create `Upgrade Cost`

3. **Add purchase code:**

```
When this sprite clicked
if <not <(Cookies) < (Upgrade Cost)>> then
  change [Cookies v] by ((Upgrade Cost) * (-1))
  change [Per Click v] by (1)
  set [Upgrade Cost v] to ((Upgrade Cost) * (2))
  play sound [Coin v] until done
end
```

**What This Does:**
- Shows button brighter when you can afford it
- "Not less than" means equal is enough: 10 cookies buys a 10-cookie upgrade
- Clicking subtracts cookies (cost)
- Increases Per Click by 1
- Doubles the cost for next upgrade

### Part 4: Display Information

1. **Click on UpgradeClick sprite**

2. **Add this script:**

```
When [green flag] clicked
forever
  set [text v] to (join [Click: +1 Cost: ] (Upgrade Cost))
  say (text) for (2) seconds
end
```

**New Variable:** Create `text` (for this sprite only)

Actually, better way - use looks blocks:

```
When [green flag] clicked
forever
  say (join (join [Click +1 (] (Upgrade Cost)) [)])
end
```

This shows: "Click +1 (10)" above the button!

### Part 5: Auto-Clicker (Cursors)

1. **Add a new sprite for "Buy Cursor" button**
   - Paint or duplicate the upgrade button
   - Name it "BuyCursor"
   - Position at x: 120, y: 40

2. **Add this code:**

```
When [green flag] clicked
forever
  say (join (join [Cursor (] (Cursor Cost)) [)])
  if <not <(Cookies) < (Cursor Cost)>> then
    set [brightness v] effect to (20)
  else
    set [brightness v] effect to (-30)
  end
end
```

3. **Add purchase code:**

```
When this sprite clicked
if <not <(Cookies) < (Cursor Cost)>> then
  change [Cookies v] by ((Cursor Cost) * (-1))
  change [Cursors v] by (1)
  set [Cursor Cost v] to ((Cursor Cost) * (1.5))
  change [Per Second v] by (1)
  play sound [Coin v] until done
end
```

**What This Does:**
- Each cursor costs more (multiplied by 1.5)
- Each cursor adds 1 to Per Second
- Shows current cost

### Part 6: Passive Generation

1. **Click on Cookie sprite**

2. **Add this script:**

```
When [green flag] clicked
forever
  wait (1) seconds
  change [Cookies v] by (Per Second)
end
```

Now you earn cookies automatically based on cursors!

### Part 7: Better Display

Let's show cookies rounded nicely.

1. **Create a new sprite called "Display"**
   - Just a text sprite or leave invisible
   - Position at top of screen

2. **Add code:**

```
When [green flag] clicked
forever
  say (join (join [Cookies: ] (round (Cookies))) (join [ | /click: ] (Per Click)))
end
```

Or use `set variable to` to format:

Actually, variables auto-display! Make sure your variable checkboxes are checked.

### Part 8: Add More Upgrades

Create a third upgrade type!

1. **Add sprite "BuyGrandma"**
   - Position at x: 120, y: -20

2. **Create variables:**
   - `Grandma Cost` (set to 100)
   - `Grandmas` (set to 0)

3. **Add code:**

```
When [green flag] clicked
set [Grandma Cost v] to [100]
set [Grandmas v] to [0]
forever
  say (join (join [Grandma (] (Grandma Cost)) [)])
  if <not <(Cookies) < (Grandma Cost)>> then
    set [brightness v] effect to (20)
  else
    set [brightness v] effect to (-30)
  end
end
```

```
When this sprite clicked
if <not <(Cookies) < (Grandma Cost)>> then
  change [Cookies v] by ((Grandma Cost) * (-1))
  change [Grandmas v] by (1)
  set [Grandma Cost v] to ((Grandma Cost) * (1.5))
  change [Per Second v] by (5)
  play sound [Coin v] until done
end
```

Grandmas are worth 5 cookies per second!

## Complete Variable Setup

On Green Flag Clicked (Cookie sprite):
```
set [Cookies v] to [0]
set [Per Click v] to [1]
set [Per Second v] to [0]
set [Cursors v] to [0]
set [Cursor Cost v] to [10]
set [Grandmas v] to [0]
set [Grandma Cost v] to [100]
set [Upgrade Cost v] to [10]
```

## All Sprites Summary

### Cookie Sprite
- Main clicker
- Handles passive generation
- 3 scripts total

### UpgradeClick Sprite
- Increases Per Click
- Shows current cost
- 2 scripts total

### BuyCursor Sprite
- Auto-generates cookies
- Adds to Per Second
- 2 scripts total

### BuyGrandma Sprite
- Better auto-generator
- Adds 5 per second
- 2 scripts total

## Challenges to Try

### Easy Challenges
1. Add more upgrade types:
   - Farm (100/second, costs 1000)
   - Factory (500/second, costs 10000)
2. Add sound effects for all purchases
3. Change cookie sprite costumes when clicking

### Medium Challenges
1. Add a "Reset Game" button
2. Create achievements:
   - "First Cookie!" - Get 1 cookie
   - "Baker" - Get 100 cookies
   - "Cookie Tycoon" - Get 10000 cookies
3. Add prestige system (reset for permanent bonuses)
4. Show "Cookies per Second" calculation

### Hard Challenges
1. Add a golden cookie that appears randomly:
   ```
   When I start as a clone
   go to x: (pick random -200 to 200) y: (pick random -150 to 150)
   show
   wait (5) seconds
   hide
   delete this clone
   ```
   Clicking it gives a huge bonus!

2. Add multipliers (2x production for 30 seconds)
3. Create a save/load system using lists
4. Add buildings that boost other buildings

## Game Balance Tips

Good upgrade progression:
```
Upgrade 1: Cost 10, gives +1/click
Upgrade 2: Cost 20, gives +1/click
Cursor: Cost 10, gives +1/second
Grandma: Cost 100, gives +5/second
Farm: Cost 1000, gives +50/second
```

Each tier should be about 10x more expensive and 10x more powerful!

## Advanced: Calculate Total Per Second

Add this to display sprite:

```
When [green flag] clicked
set [Total Per Second v] to [0]
forever
  set [Total Per Second v] to (((Cursors) * (1)) + ((Grandmas) * (5)))
  say (join [CPS: ] (Total Per Second))
end
```

## Debugging Tips

**Cookies going negative?**
- Make sure you multiply cost by -1 when subtracting
- Use: `change [Cookies v] by ((Cost) * (-1))`

**Can't buy upgrades?**
- Check that cost variable names match exactly
- Ensure `if <not <(Cookies) < (Cost)>>` comparison is correct

**Per Second not working?**
- Make sure wait (1) seconds is BEFORE change Cookies
- Check that Per Second variable is being increased

**Costs not increasing?**
- Verify multiplication: `set [Cost v] to ((Cost) * (1.5))`
- Don't use `change by` - use `set to`

## Math Concepts Used

- **Addition:** Adding cookies
- **Subtraction:** Spending cookies
- **Multiplication:** Scaling costs and production
- **Division:** (Optional) For advanced calculations
- **Exponents:** (Optional) For prestige systems

## What You Learned

Congratulations! You've learned:
- Complex variable interactions
- Game economy design
- Purchase systems
- Passive vs. active gameplay
- Mathematical operations
- UI/UX for games
- Feedback systems (visual & audio)

## Next Steps

Ready for the final challenge? Try the **Pong Game** tutorial to learn about:
- Advanced physics
- AI opponents
- Competitive gameplay
- Precise collision detection

---

**Extension Idea:** Research real idle games like "Cookie Clicker" or "Adventure Capitalist" for inspiration!

# Chase Game - Quick Reference Card

## Player Sprite Code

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

## Chaser Sprite Code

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

## Block Categories

- **Yellow (Events):** When green flag clicked
- **Orange (Control):** forever, if then, stop all
- **Blue (Motion):** move, change x/y, go to, point towards
- **Purple (Looks):** say, next costume
- **Light Blue (Sensing):** touching, key pressed
- **Pink (Sound):** play sound

## Customization Ideas

| Change | Effect |
|--------|--------|
| change x/y by (20) | Player moves faster |
| move (3) steps | Chaser moves slower |
| go to x: (-200) y: (0) | Different start position |
| say [You got me!] | Different message |

## Common Coordinates

```
      y: 180 (top)
         |
x: -240 --- x: 240
(left)      (right)
         |
      y: -180 (bottom)
```

Center: x: 0, y: 0

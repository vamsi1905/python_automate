# Mittens the Math Cat

A math quiz with a talking cat. Mittens reads each question aloud; children answer by voice or by typing.

## How to Play

1. Open `index.html` in any modern browser
2. Click **Start Quiz**
3. Listen to the question, then say the answer or type it and press Enter
4. In Chrome or Edge, allow the microphone when asked. Without one, typing works just as well

If Mittens hears no number, the child gets a second go before the answer is given.

## For Grown-ups: What Happens to a Child's Voice

The quiz has no server, no account and no tracking. It saves nothing.

Speech recognition is the exception, because the browser does it. **Chrome normally sends the recording to Google to turn it into text**, so voice answers also need an internet connection. To keep every answer on the device, open **Settings** and turn off **Answer with the microphone**, or refuse the microphone when the browser asks.

## Browsers

| Browser | Voice answers | Typed answers | Mittens speaks |
|---------|---------------|---------------|----------------|
| Chrome, Edge | Yes | Yes | Yes |
| Safari | Varies | Yes | Yes |
| Firefox | No | Yes | Yes |

## Settings

- Addition, subtraction, multiplication
- Largest number (5 to 50; multiplication stops at 12 x 12)
- Questions per round (5 to 20)
- Voice speed and pitch
- Microphone on or off

## Files

- `index.html`: the page
- `quiz-core.js`: questions, and turning "twenty four" into 24
- `app.js`: speech, buttons and animation
- `style.css`: colours, layout and the cat

To add another way of saying a number, edit `SOUNDS_LIKE` in `quiz-core.js`, then run `node --test tests/quiz-core.test.js` from the project folder.

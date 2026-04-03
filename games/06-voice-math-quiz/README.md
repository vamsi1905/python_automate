# 🐱 Mittens the Math Cat — Voice Quiz

An interactive voice-powered math quiz featuring Mittens, a friendly animated cat tutor. Kids hear questions spoken aloud, answer out loud, and get instant spoken praise with confetti celebrations.

## How to Play

1. Open `index.html` in **Chrome** or **Edge** (required for voice input)
2. Allow microphone access when prompted
3. Click **Start Quiz**
4. Listen to Mittens ask a math question
5. **Say your answer out loud** when the mic turns red
6. Get instant feedback — Mittens celebrates correct answers!

## Features

- **Full voice I/O** — questions spoken, answers heard (Web Speech API)
- **Cute animated cat** — bounces, dances, shakes, and wags its tail
- **Speech bubble** — Mittens reacts in real time
- **Confetti bursts** — big celebrations for correct answers
- **Streak tracking** — extra excitement for 3+ and 5+ in a row
- **Smart number parsing** — understands "seven", "twenty four", etc.
- **Gentle hints** — wrong answers get a helpful tip, not just "wrong!"
- **Settings panel**:
  - Toggle Addition / Subtraction / Multiplication
  - Adjust max number (5–50)
  - Change questions per round (5–20)
  - Fine-tune voice speed and pitch

## Browser Requirements

| Browser | Voice Input | Voice Output |
|---------|-------------|--------------|
| Chrome  | ✅ Full support | ✅ |
| Edge    | ✅ Full support | ✅ |
| Firefox | ❌ (no SpeechRecognition) | ✅ |
| Safari  | ⚠️ Limited | ✅ |

**Best experience: Chrome on a laptop or Chromebook.**

## Technical Stack

- Pure HTML / CSS / JavaScript — zero dependencies
- **SpeechSynthesis API** — text-to-speech (Mittens' voice)
- **SpeechRecognition API** — speech-to-text (child's answer)
- No server required — open the file directly
- No API keys, no cost, works offline in Chrome

## Customisation Tips

- **Change voice**: Edit `WORD_TO_NUM` in `app.js` to add more pronunciations
- **Add operations**: Extend the `makeQuestion()` function for division etc.
- **Cat name**: Search/replace "Mittens" in `app.js` and `index.html`
- **Colour theme**: Edit CSS variables at the top of `style.css`

## File Structure

```
06-voice-math-quiz/
├── index.html   — Main app shell and cat character HTML
├── style.css    — All styling + cat animations
├── app.js       — Quiz logic, speech I/O, number parsing
└── README.md    — This file
```

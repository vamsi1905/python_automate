/* ─────────────────────────────────────────────
   Mittens the Math Cat — Voice Quiz App
   Uses: Web Speech API (SpeechSynthesis + SpeechRecognition)
   No API keys · No installs · Works offline in Chrome
   ───────────────────────────────────────────── */

"use strict";

// ── State ────────────────────────────────────
const state = {
  score: 0,
  streak: 0,
  questionIndex: 0,
  totalQuestions: 10,
  currentQuestion: null,   // { a, b, op, answer, text, spoken }
  quizActive: false,
  listening: false,
  speaking: false,
};

// ── DOM refs ──────────────────────────────────
const $  = id => document.getElementById(id);
const scoreEl    = $("score");
const streakEl   = $("streak");
const qnumEl     = $("qnum");
const qtotalEl   = $("qtotal");
const questionEl = $("questionText");
const questionBox= $("questionBox");
const bubbleText = $("bubbleText");
const statusMsg  = $("statusMsg");
const heardBox   = $("heardBox");
const heardText  = $("heardText");
const micRing    = $("micRing");
const micIcon    = $("micIcon");
const startBtn   = $("startBtn");
const cat        = $("cat");
const mouthInner = $("mouthInner");
const eyeL       = $("eyeL");
const eyeR       = $("eyeR");
const confettiLayer = $("confettiLayer");

// ── Number-word map ───────────────────────────
const WORD_TO_NUM = {
  zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,
  ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,
  seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,
  fifty:50,sixty:60,seventy:70,eighty:80,ninety:90,hundred:100,
  // common kid mis-pronunciations
  won:1, to:2, too:2, fore:4, ate:8, nein:9, fife:5,
  "twenty-one":21,"twenty-two":22,"twenty-three":23,"twenty-four":24,
  "twenty-five":25,"twenty-six":26,"twenty-seven":27,"twenty-eight":28,
  "twenty-nine":29,
};

// ── Speech Synthesis ──────────────────────────
const synth = window.speechSynthesis;
let voices  = [];

function loadVoices() {
  voices = synth.getVoices();
}
synth.onvoiceschanged = loadVoices;
loadVoices();

function pickVoice() {
  // Prefer female English voices for friendly tutor feel
  const preferred = ["Samantha","Karen","Moira","Fiona","Victoria",
                     "Microsoft Zira","Google UK English Female",
                     "Google US English"];
  for (const name of preferred) {
    const v = voices.find(v => v.name.includes(name));
    if (v) return v;
  }
  return voices.find(v => v.lang.startsWith("en")) || voices[0] || null;
}

function speak(text, opts = {}) {
  return new Promise(resolve => {
    if (!synth) { resolve(); return; }
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const rate  = parseFloat($("voiceRate")?.value  ?? 0.85);
    const pitch = parseFloat($("voicePitch")?.value ?? 1.3);
    utter.rate  = opts.rate  ?? rate;
    utter.pitch = opts.pitch ?? pitch;
    utter.volume = 1;
    const v = pickVoice();
    if (v) utter.voice = v;

    utter.onstart = () => {
      state.speaking = true;
      catSpeaking(true);
    };
    utter.onend = utter.onerror = () => {
      state.speaking = false;
      catSpeaking(false);
      resolve();
    };
    synth.speak(utter);
  });
}

// ── Speech Recognition ────────────────────────
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognizer = null;

function buildRecognizer() {
  if (!SpeechRecognition) return null;
  const r = new SpeechRecognition();
  r.continuous      = false;
  r.interimResults  = false;
  r.lang            = "en-US";
  r.maxAlternatives = 5;
  return r;
}

function listenForAnswer() {
  return new Promise((resolve) => {
    if (!SpeechRecognition) {
      // Fallback: typed input
      const ans = prompt("(Mic not available) Type your answer:");
      resolve(ans ? ans.trim() : "");
      return;
    }

    recognizer = buildRecognizer();
    setListening(true);

    let finished = false;
    const done = (result) => {
      if (finished) return;
      finished = true;
      setListening(false);
      recognizer.stop();
      resolve(result);
    };

    // Auto-timeout after 7 seconds
    const timeout = setTimeout(() => done(""), 7000);

    recognizer.onresult = (e) => {
      clearTimeout(timeout);
      // Collect all alternatives across results
      const candidates = [];
      for (let ri = 0; ri < e.results.length; ri++) {
        for (let ai = 0; ai < e.results[ri].length; ai++) {
          candidates.push(e.results[ri][ai].transcript.toLowerCase().trim());
        }
      }
      done(candidates.join("|"));
    };

    recognizer.onerror = (e) => {
      clearTimeout(timeout);
      console.warn("STT error:", e.error);
      done("");
    };

    recognizer.onend = () => {
      clearTimeout(timeout);
      done("");
    };

    try { recognizer.start(); }
    catch(e) { done(""); }
  });
}

// ── Parse spoken answer ───────────────────────
function parseAnswer(raw) {
  if (!raw) return null;

  // Try each candidate (separated by |)
  for (const candidate of raw.split("|")) {
    const n = trySingleCandidate(candidate);
    if (n !== null) return n;
  }
  return null;
}

function trySingleCandidate(text) {
  text = text.trim().toLowerCase()
    .replace(/[^a-z0-9\s\-]/g, "")
    .replace(/\s+/g, " ");

  // Direct number
  const direct = parseInt(text, 10);
  if (!isNaN(direct)) return direct;

  // Single word
  if (WORD_TO_NUM[text] !== undefined) return WORD_TO_NUM[text];

  // Compound: "twenty seven" → 27
  const words = text.split(/[\s\-]+/);
  if (words.length === 2) {
    const tens = WORD_TO_NUM[words[0]];
    const ones = WORD_TO_NUM[words[1]];
    if (tens !== undefined && ones !== undefined && tens >= 20 && ones < 10) {
      return tens + ones;
    }
  }

  // "the answer is 7" → extract number
  const numMatch = text.match(/\d+/);
  if (numMatch) return parseInt(numMatch[0], 10);

  return null;
}

// ── Question generation ───────────────────────
function makeQuestion() {
  const max  = parseInt($("maxNum")?.value ?? 10);
  const ops  = [];
  if ($("opAdd")?.checked !== false) ops.push("+");
  if ($("opSub")?.checked)           ops.push("-");
  if ($("opMul")?.checked)           ops.push("*");
  if (ops.length === 0) ops.push("+");

  const op = ops[Math.floor(Math.random() * ops.length)];
  let a, b;

  if (op === "+") {
    a = randInt(1, max);
    b = randInt(1, max);
  } else if (op === "-") {
    a = randInt(2, max);
    b = randInt(1, a);
  } else {
    a = randInt(2, Math.min(max, 12));
    b = randInt(2, Math.min(max, 12));
  }

  const answer = op === "+" ? a + b : op === "-" ? a - b : a * b;
  const sym    = op === "*" ? "×" : op === "-" ? "−" : "+";
  const text   = `${a} ${sym} ${b} = ?`;

  // Spoken version avoids symbols kids might not know
  const opWord = op === "+" ? "plus" : op === "-" ? "minus" : "times";
  const spoken = `What is ${a} ${opWord} ${b}?`;

  return { a, b, op, answer, text, spoken };
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ── Quiz flow ─────────────────────────────────
async function startQuiz() {
  state.score         = 0;
  state.streak        = 0;
  state.questionIndex = 0;
  state.totalQuestions = parseInt($("qCount")?.value ?? 10);
  state.quizActive    = true;

  updateScoreBar();
  qtotalEl.textContent = state.totalQuestions;
  startBtn.textContent = "Restart";
  $("settingsBtn").disabled = true;
  heardBox.hidden = true;

  catAnimate("bounce");
  await speak(`Hi! I'm Mittens your math cat! Let's do ${state.totalQuestions} questions. Are you ready? Here we go!`);

  while (state.quizActive && state.questionIndex < state.totalQuestions) {
    await runQuestion();
  }

  if (state.quizActive) {
    await endQuiz();
  }
}

async function runQuestion() {
  state.questionIndex++;
  state.currentQuestion = makeQuestion();
  const q = state.currentQuestion;

  // Display question
  updateScoreBar();
  showQuestion(q.text);
  setBubble("Think carefully…");
  catAnimate("thinking");

  // Speak question
  await speak(q.spoken);

  // Show mic and listen
  setStatus("Listening… say your answer!");
  setBubble("I'm listening! 👂");
  heardBox.hidden = true;

  const raw = await listenForAnswer();
  const parsed = parseAnswer(raw);

  // Show what was heard
  if (raw) {
    heardBox.hidden = false;
    heardText.textContent = raw.split("|")[0]; // show best guess
  }

  await checkAnswer(parsed, q);
}

async function checkAnswer(parsed, q) {
  if (parsed === q.answer) {
    await handleCorrect(q);
  } else if (parsed === null) {
    await handleNoAnswer(q);
  } else {
    await handleWrong(parsed, q);
  }
}

async function handleCorrect(q) {
  state.score++;
  state.streak++;
  updateScoreBar();

  catAnimate("bounce");
  setMouth("big-smile");
  setEyes("happy");

  const streakMsg = state.streak >= 5
    ? `${state.streak} in a row! Mittens is doing a happy dance!`
    : state.streak >= 3
    ? `${state.streak} correct in a row! You're on fire!`
    : "";

  const praise = randomFrom([
    "Yes! That's right!",
    "Purr-fect! Well done!",
    "Meow-velous! You got it!",
    "Absolutely correct! I'm so proud of you!",
    "Brilliant! You're a math star!",
    "That's exactly right! High paw!",
  ]);

  setBubble(`${praise} ${streakMsg}`);
  setStatus("Correct! Great job!");
  burstConfetti();

  if (state.streak >= 5) {
    catAnimate("dance");
    await speak(`${praise} ${streakMsg} Meow meow meow!`, { pitch: 1.8 });
  } else {
    await speak(praise);
  }

  await pause(500);
  setMouth("");
  setEyes("normal");
}

async function handleWrong(parsed, q) {
  state.streak = 0;
  updateScoreBar();

  catAnimate("shake");
  const hint = buildHint(q);

  const oops = randomFrom([
    `Hmm, not quite. ${hint}`,
    `Good try! ${hint}`,
    `Almost! ${hint}`,
    `Not this time! ${hint}`,
  ]);

  setBubble(`Try again! ${hint}`);
  setStatus(`You said ${parsed}. The answer was ${q.answer}.`);
  heardBox.hidden = false;
  heardText.textContent = String(parsed);

  await speak(oops);
  await pause(600);
}

async function handleNoAnswer(q) {
  state.streak = 0;
  updateScoreBar();

  const prompt = randomFrom([
    "I didn't quite catch that. That's okay! The answer was…",
    "Hmm, I couldn't hear. No worries! The answer is…",
    "Take your time! The answer was…",
  ]);

  setBubble(`The answer was ${q.answer}. You'll get the next one!`);
  setStatus("Couldn't hear the answer.");
  await speak(`${prompt} ${q.answer}. Keep going, you're doing great!`);
  await pause(600);
}

function buildHint(q) {
  if (q.op === "+") {
    return `Try counting up ${q.b} from ${q.a}. The answer is ${q.answer}.`;
  } else if (q.op === "-") {
    return `Start at ${q.a} and count back ${q.b}. The answer is ${q.answer}.`;
  } else {
    return `${q.a} groups of ${q.b} equals ${q.answer}.`;
  }
}

async function endQuiz() {
  state.quizActive = false;
  $("settingsBtn").disabled = false;

  const pct = Math.round((state.score / state.totalQuestions) * 100);
  const perfect = state.score === state.totalQuestions;

  catAnimate(perfect ? "dance" : "bounce");
  burstConfetti(perfect ? 60 : 30);

  const msg = perfect
    ? `Purr-fect score! ${state.score} out of ${state.totalQuestions}! You're a superstar!`
    : state.score >= state.totalQuestions * 0.8
    ? `Amazing! ${state.score} out of ${state.totalQuestions}! That's ${pct} percent!`
    : state.score >= state.totalQuestions * 0.5
    ? `Well done! ${state.score} out of ${state.totalQuestions}! Keep practising!`
    : `${state.score} out of ${state.totalQuestions}. Don't give up, you'll do better next time!`;

  showQuestion(`${state.score} / ${state.totalQuestions} 🌟`);
  setBubble(msg);
  setStatus("Quiz complete! Press Start to play again.");
  await speak(msg);
  startBtn.textContent = "Play Again!";
}

// ── Cat animations ────────────────────────────
function catAnimate(anim) {
  cat.classList.remove("bounce","dance","shake","thinking");
  void cat.offsetWidth; // reflow
  cat.classList.add(anim);
  cat.addEventListener("animationend", () => cat.classList.remove(anim), { once: true });
}

function catSpeaking(on) {
  mouthInner.classList.toggle("speaking", on);
}

function setMouth(type) {
  mouthInner.className = "mouth-inner";
  if (type) mouthInner.classList.add(type);
}

function setEyes(state) {
  eyeL.classList.remove("happy","blink");
  eyeR.classList.remove("happy","blink");
  if (state === "happy") {
    eyeL.classList.add("happy");
    eyeR.classList.add("happy");
  }
}

// Periodic blink
setInterval(() => {
  if (state.speaking) return;
  eyeL.classList.add("blink");
  eyeR.classList.add("blink");
  setTimeout(() => {
    eyeL.classList.remove("blink");
    eyeR.classList.remove("blink");
  }, 150);
}, 3500 + Math.random() * 2000);

// ── UI helpers ────────────────────────────────
function showQuestion(text) {
  questionEl.textContent = text;
  questionBox.classList.remove("pop");
  void questionBox.offsetWidth;
  questionBox.classList.add("pop");
}

function setBubble(text) {
  bubbleText.textContent = text;
}

function setStatus(text) {
  statusMsg.textContent = text;
}

function setListening(on) {
  state.listening = on;
  micRing.classList.toggle("listening", on);
  micIcon.textContent = on ? "🔴" : "🎤";
  setStatus(on ? "Listening… say your answer!" : "Processing…");
  setBubble(on ? "I'm listening! 👂" : "Hmm, let me think…");
}

function updateScoreBar() {
  scoreEl.textContent  = state.score;
  streakEl.textContent = state.streak;
  qnumEl.textContent   = state.questionIndex;
}

// ── Confetti ──────────────────────────────────
function burstConfetti(count = 35) {
  confettiLayer.innerHTML = "";
  const colors = ["#FF7043","#FFB300","#7B1FA2","#F06292","#43A047","#1565C0","#FF5722"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";
    el.style.setProperty("--dur",   (0.8 + Math.random() * 0.8) + "s");
    el.style.setProperty("--delay", (Math.random() * 0.5) + "s");
    el.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    el.style.left = (10 + Math.random() * 80) + "%";
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.width  = (6 + Math.random() * 8) + "px";
    el.style.height = (6 + Math.random() * 8) + "px";
    confettiLayer.appendChild(el);
  }
  setTimeout(() => { confettiLayer.innerHTML = ""; }, 2500);
}

// ── Stars background ──────────────────────────
function buildStars() {
  const container = $("stars");
  for (let i = 0; i < 80; i++) {
    const s = document.createElement("div");
    s.className = "star";
    const size = 1 + Math.random() * 3;
    s.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      --d:${2 + Math.random()*3}s;
      animation-delay:${Math.random()*3}s;
    `;
    container.appendChild(s);
  }
}
buildStars();

// ── Settings toggle ───────────────────────────
function toggleSettings() {
  const panel = $("settingsPanel");
  panel.hidden = !panel.hidden;
}

// ── Settings live labels ──────────────────────
$("voiceRate")?.addEventListener("input", e => {
  $("voiceRateLabel").textContent = e.target.value;
});
$("voicePitch")?.addEventListener("input", e => {
  $("voicePitchLabel").textContent = e.target.value;
});

// ── Mic ring click (manual listen trigger) ────
micRing.addEventListener("click", () => {
  if (!state.quizActive && !state.listening) {
    speak("Press Start to begin the quiz!");
  }
});

// ── Utility ───────────────────────────────────
function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pause(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ── Browser compatibility check ───────────────
window.addEventListener("DOMContentLoaded", () => {
  if (!SpeechRecognition) {
    setBubble("For best experience, please use Chrome or Edge! 🌐");
    setStatus("Voice input not supported in this browser. Use Chrome.");
  } else {
    setBubble("Press Start and let's learn math together! 🐾");
  }
});

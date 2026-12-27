/* ─────────────────────────────────────────────
   Mittens the Math Cat — Voice Quiz App
   Uses: Web Speech API (SpeechSynthesis + SpeechRecognition)
   Quiz logic lives in quiz-core.js. No API keys, no installs.
   ───────────────────────────────────────────── */

"use strict";

// ── State ────────────────────────────────────
const state = {
  score: 0,
  streak: 0,
  questionIndex: 0,
  totalQuestions: 10,
  currentQuestion: null,   // { a, b, op, answer, text, spoken }
  speaking: false,
  micBlocked: false,       // the browser refused or cannot reach the microphone
};

// Each quiz gets its own run object. Pressing Restart cancels the old one,
// so two quizzes can never talk over each other.
let run = null;
class Cancelled extends Error {}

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
const answerForm = $("answerForm");
const answerInput = $("answerInput");
const { parseAnswer, cleanSettings, makeQuestion, buildHint } = window.QuizCore;

// ── Speech Synthesis ──────────────────────────
const synth = window.speechSynthesis;
let voices  = [];

function loadVoices() {
  voices = synth.getVoices();
}
if (synth) {
  synth.onvoiceschanged = loadVoices;
  loadVoices();
}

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
    utter.rate  = opts.rate  ?? parseFloat($("voiceRate").value);
    utter.pitch = opts.pitch ?? parseFloat($("voicePitch").value);
    const v = pickVoice();
    if (v) utter.voice = v;

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(guard);
      state.speaking = false;
      catSpeaking(false);
      resolve();
    };
    // Some devices have no voices and never report an end. Move on anyway.
    let guard = setTimeout(() => { synth.cancel(); finish(); }, 2500);
    utter.onstart = () => {
      if (settled) return;
      clearTimeout(guard);
      guard = setTimeout(() => { synth.cancel(); finish(); }, 4000 + text.length * 150);
      state.speaking = true;
      catSpeaking(true);
    };
    utter.onend = utter.onerror = finish;
    synth.speak(utter);
  });
}

// ── Getting an answer: microphone, keyboard or both ──
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const LISTEN_MS = 8000;

function canListen() {
  return Boolean(SpeechRecognition) && !state.micBlocked && $("useMic").checked;
}

/* Resolves with { raw, typed }. raw is a list of guesses, best first, and is
   empty when nothing was heard. The typed box is always open; without a
   microphone there is no time limit. */
function getAnswer(me) {
  return new Promise((resolve, reject) => {
    let recognizer = null;
    let timer = null;
    let settled = false;

    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      answerForm.onsubmit = null;
      answerInput.disabled = $("answerBtn").disabled = true;
      me.cancel = null;
      setListening(false);
      if (recognizer) {
        recognizer.onresult = recognizer.onerror = recognizer.onend = null;
        try { recognizer.abort(); } catch { /* already stopped */ }
      }
      if (result) resolve(result); else reject(new Cancelled());
    };
    me.cancel = () => finish(null);

    answerInput.value = "";
    answerInput.disabled = $("answerBtn").disabled = false;
    // On a phone, focusing opens the keyboard over the cat, so only do it
    // there when typing is the only way to answer.
    if (!canListen() || window.matchMedia("(pointer: fine)").matches) {
      answerInput.focus({ preventScroll: true });
    }
    answerForm.onsubmit = (e) => {
      e.preventDefault();
      const text = answerInput.value.trim();
      if (text) finish({ raw: [text], typed: true });
    };

    const typeOnly = (message) => {
      clearTimeout(timer);
      setListening(false);
      setStatus(message);
      setBubble("Type your answer below!");
    };

    if (!canListen()) {
      typeOnly("Type your answer, then press Enter.");
      return;
    }

    const heardNothing = () => {
      // Do not interrupt a child who is part-way through typing.
      if (answerInput.value.trim()) typeOnly("Finish typing, then press Enter.");
      else finish({ raw: [], typed: false });
    };

    recognizer = new SpeechRecognition();
    recognizer.lang = "en-US";
    recognizer.interimResults = false;
    recognizer.maxAlternatives = 5;
    recognizer.onresult = (e) => {
      const guesses = [];
      for (const result of e.results) {
        for (const guess of result) guesses.push(guess.transcript.trim());
      }
      finish({ raw: guesses, typed: false });
    };
    const micFailed = () => {
      state.micBlocked = true;
      recognizer.onend = null;
      typeOnly("The microphone is not working, so type your answer.");
    };
    const startedAt = Date.now();
    let silence = false;
    recognizer.onerror = (e) => {
      if (e.error === "no-speech") silence = true; // onend follows
      else if (e.error !== "aborted") micFailed();
    };
    recognizer.onend = () => {
      // Some browsers offer speech recognition but give up at once. That is
      // a broken microphone, and must not cost the child the question.
      if (!silence && Date.now() - startedAt < 2000) micFailed();
      else heardNothing();
    };
    timer = setTimeout(heardNothing, LISTEN_MS);
    setListening(true);
    try {
      recognizer.start();
    } catch {
      micFailed();
    }
  });
}

// ── Quiz flow ─────────────────────────────────
function readSettings() {
  const ops = [];
  if ($("opAdd").checked) ops.push("+");
  if ($("opSub").checked) ops.push("-");
  if ($("opMul").checked) ops.push("*");
  const clean = cleanSettings({ ops, max: $("maxNum").value, count: $("qCount").value });
  // Show the values really in use.
  $("maxNum").value = clean.max;
  $("qCount").value = clean.count;
  $("opAdd").checked = clean.ops.includes("+");
  return clean;
}

// Waits for a step, then stops here if Restart was pressed meanwhile.
async function step(me, promise) {
  const value = await promise;
  if (me !== run) throw new Cancelled();
  return value;
}

async function startQuiz() {
  const old = run;
  const me = { cancel: null, settings: readSettings() };
  run = me;
  old?.cancel?.();
  synth?.cancel();

  state.score = 0;
  state.streak = 0;
  state.questionIndex = 0;
  state.currentQuestion = null;
  state.totalQuestions = me.settings.count;

  updateScoreBar();
  qtotalEl.textContent = state.totalQuestions;
  startBtn.textContent = "Restart";
  $("settingsBtn").disabled = true;
  $("settingsPanel").hidden = true;
  $("settingsBtn").setAttribute("aria-expanded", "false");
  answerForm.hidden = false;
  answerInput.value = "";
  answerInput.disabled = $("answerBtn").disabled = true;
  heardBox.hidden = true;
  setMouth("");
  setEyes("normal");
  showQuestion("Get ready!");
  setStatus("");

  try {
    catAnimate("bounce");
    setBubble("Here we go!");
    await step(me, speak(`Hi! I'm Mittens your math cat! Let's do ${state.totalQuestions} questions. Here we go!`));
    while (state.questionIndex < state.totalQuestions) await runQuestion(me);
    await endQuiz(me);
  } catch (e) {
    if (!(e instanceof Cancelled)) throw e;
  }
}

async function runQuestion(me) {
  state.questionIndex++;
  const q = makeQuestion(me.settings, state.currentQuestion);
  state.currentQuestion = q;
  updateScoreBar();
  showQuestion(q.text);
  setBubble("Think carefully…");
  setStatus("");
  heardBox.hidden = true;
  catAnimate("thinking");
  await step(me, speak(q.spoken));

  let reply = await step(me, getAnswer(me));
  let parsed = parseAnswer(reply.raw);
  if (parsed === null) {
    // One more go before the answer is given away.
    showHeard(reply);
    setBubble("Try once more. You can say it or type it.");
    await step(me, speak("I didn't catch a number. Try once more!"));
    reply = await step(me, getAnswer(me));
    parsed = parseAnswer(reply.raw);
  }
  showHeard(reply);

  if (parsed === q.answer) await handleCorrect(me);
  else if (parsed === null) await handleNoAnswer(me, q);
  else await handleWrong(me, parsed, q);
}

function showHeard({ raw, typed }) {
  heardBox.hidden = raw.length === 0;
  if (raw.length) {
    $("heardLabel").textContent = typed ? "You typed:" : "I heard:";
    heardText.textContent = raw[0];
  }
}

async function handleCorrect(me) {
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
    await step(me, speak(`${praise} ${streakMsg} Meow meow meow!`, { pitch: 1.8 }));
  } else {
    await step(me, speak(praise));
  }

  await step(me, pause(500));
  setMouth("");
  setEyes("normal");
}

async function handleWrong(me, parsed, q) {
  state.streak = 0;
  updateScoreBar();

  catAnimate("shake");
  const hint = buildHint(q);

  const oops = randomFrom([
    `Hmm, not quite. ${hint}`,
    `Good try! ${hint}`,
    `Not this time! ${hint}`,
  ]);

  setBubble(hint);
  setStatus(`You said ${parsed}. The answer is ${q.answer}.`);

  await step(me, speak(oops));
  await step(me, pause(600));
}

async function handleNoAnswer(me, q) {
  state.streak = 0;
  updateScoreBar();

  const lead = randomFrom([
    "I didn't quite catch that. That's okay! The answer is",
    "Hmm, I couldn't hear a number. No worries! The answer is",
  ]);

  setBubble(`The answer is ${q.answer}. You'll get the next one!`);
  setStatus("No number heard this time.");
  await step(me, speak(`${lead} ${q.answer}. Let's try the next one!`));
  await step(me, pause(600));
}

async function endQuiz(me) {
  $("settingsBtn").disabled = false;
  answerForm.hidden = true;
  startBtn.textContent = "Play Again!";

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
  setStatus("Quiz complete! Press Play Again for another round.");
  await step(me, speak(msg));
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
  micRing.classList.toggle("listening", on);
  micIcon.textContent = on ? "🔴" : "🎤";
  micRing.hidden = !canListen();
  if (on) {
    setStatus("Listening… say your answer, or type it!");
    setBubble("I'm listening! 👂");
  }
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
  $("settingsBtn").setAttribute("aria-expanded", String(!panel.hidden));
}
$("settingsBtn").addEventListener("click", toggleSettings);
startBtn.addEventListener("click", startQuiz);

// ── Settings live labels ──────────────────────
$("voiceRate")?.addEventListener("input", e => {
  $("voiceRateLabel").textContent = e.target.value;
});
$("voicePitch")?.addEventListener("input", e => {
  $("voicePitchLabel").textContent = e.target.value;
});

// ── Utility ───────────────────────────────────
function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pause(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ── First screen ──────────────────────────────
function showMicState() {
  micRing.hidden = !canListen();
  $("useMic").disabled = !SpeechRecognition;
  $("micNote").hidden = !canListen();
  if (SpeechRecognition) {
    setBubble("Press Start and let's learn math together! 🐾");
    setStatus("Ready when you are!");
  } else {
    $("useMic").checked = false;
    setBubble("Press Start! I'll ask, and you type the answer. 🐾");
    setStatus("This browser cannot listen, so answers are typed.");
  }
}
$("useMic").addEventListener("change", () => { state.micBlocked = false; showMicState(); });
showMicState();

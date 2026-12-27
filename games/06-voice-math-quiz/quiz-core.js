/* Mittens the Math Cat: quiz logic with no page or speech code in it.
   A plain script (not a module) so index.html still works when opened
   straight from a folder. Node loads the same file for the tests. */

(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.QuizCore = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const ONES = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
    eight: 8, nine: 9,
  };
  const TEENS = {
    ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
    sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  };
  const TENS = {
    twenty: 20, thirty: 30, forty: 40, fourty: 40, fifty: 50, sixty: 60,
    seventy: 70, eighty: 80, ninety: 90,
  };
  // Words a speech service often writes when a child says a number.
  // They only count alone or straight after a tens word ("twenty to").
  const SOUNDS_LIKE = {
    won: 1, to: 2, too: 2, tree: 3, free: 3, for: 4, fore: 4, fife: 5,
    sicks: 6, ate: 8, nein: 9, tin: 10,
  };
  const OPERATORS = new Set(["plus", "minus", "times"]);

  function tokenize(text) {
    return String(text)
      .toLowerCase()
      .replace(/([a-z])-(?=[a-z])/g, "$1 ")   // twenty-four
      .replace(/\+/g, " plus ")
      .replace(/[-−–]/g, " minus ")
      .replace(/[×*]/g, " times ")
      .replace(/(\d)\s*x\s*(?=\d)/g, "$1 times ")
      .replace(/=/g, " equals ")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean);
  }

  function ones(token) {
    if (token === undefined) return null;
    if (/^[1-9]$/.test(token)) return Number(token);
    return ONES[token] > 0 ? ONES[token] : null;
  }

  // Reads a number below 100 starting at tokens[i].
  function readSmall(tokens, i) {
    const t = tokens[i];
    if (t === undefined) return null;
    const tens = TENS[t] ?? (/^[2-9]0$/.test(t) ? Number(t) : undefined);
    if (tens !== undefined) {
      const next = tokens[i + 1];
      const unit = ones(next) ?? SOUNDS_LIKE[next];
      if (unit !== undefined && unit !== null && unit < 10) {
        return { value: tens + unit, next: i + 2 };
      }
      return { value: tens, next: i + 1 };
    }
    if (TEENS[t] !== undefined) return { value: TEENS[t], next: i + 1 };
    if (ONES[t] !== undefined) return { value: ONES[t], next: i + 1 };
    if (/^\d+$/.test(t)) return { value: Number(t), next: i + 1 };
    return null;
  }

  function readNumber(tokens, i) {
    let hundreds = null;
    let j = i;
    if (tokens[i] === "hundred") {
      hundreds = 100;
      j = i + 1;
    } else if (tokens[i + 1] === "hundred" && (ones(tokens[i]) || tokens[i] === "a")) {
      hundreds = (ones(tokens[i]) || 1) * 100;
      j = i + 2;
    }
    if (hundreds === null) return readSmall(tokens, i);
    const k = tokens[j] === "and" ? j + 1 : j;
    const rest = readSmall(tokens, k);
    if (rest && rest.value > 0 && rest.value < 100) {
      return { value: hundreds + rest.value, next: rest.next };
    }
    return { value: hundreds, next: j };
  }

  /* The number a child gave, or null. The last number wins, so
     "three plus four is seven" is 7 and "six, no, eight" is 8. Repeating
     the question without an answer ("three plus four") is null. */
  function numberFrom(text) {
    const tokens = tokenize(text);
    if (tokens.length === 1 && SOUNDS_LIKE[tokens[0]] !== undefined) {
      return SOUNDS_LIKE[tokens[0]];
    }
    let last = null;
    for (let i = 0; i < tokens.length;) {
      const found = readNumber(tokens, i);
      if (found) {
        last = { value: found.value, before: tokens[i - 1] };
        i = found.next;
      } else {
        i += 1;
      }
    }
    if (!last || OPERATORS.has(last.before)) return null;
    return last.value;
  }

  // Speech services return several guesses, best first.
  function parseAnswer(guesses) {
    for (const guess of [].concat(guesses ?? [])) {
      const n = numberFrom(guess);
      if (n !== null) return n;
    }
    return null;
  }

  function clampInt(value, min, max, fallback) {
    const n = Number.parseInt(value, 10);
    if (Number.isNaN(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function cleanSettings(raw = {}) {
    const ops = ["+", "-", "*"].filter((op) => (raw.ops ?? ["+"]).includes(op));
    return {
      ops: ops.length ? ops : ["+"],
      max: clampInt(raw.max, 5, 50, 10),
      count: clampInt(raw.count, 5, 20, 10),
    };
  }

  function makeQuestion(settings, previous = null, random = Math.random) {
    const { ops, max } = cleanSettings(settings);
    const int = (lo, hi) => Math.floor(random() * (hi - lo + 1)) + lo;
    let q;
    // Avoid asking the same thing twice running.
    for (let tries = 0; tries < 5; tries++) {
      const op = ops[int(0, ops.length - 1)];
      let a, b;
      if (op === "+") { a = int(1, max); b = int(1, max); }
      else if (op === "-") { a = int(2, max); b = int(1, a); }
      else { a = int(2, Math.min(max, 12)); b = int(2, Math.min(max, 12)); }
      const answer = op === "+" ? a + b : op === "-" ? a - b : a * b;
      const sign = { "+": "+", "-": "−", "*": "×" }[op];
      const word = { "+": "plus", "-": "minus", "*": "times" }[op];
      q = { a, b, op, answer, text: `${a} ${sign} ${b} = ?`, spoken: `What is ${a} ${word} ${b}?` };
      if (!previous || previous.text !== q.text) break;
    }
    return q;
  }

  function buildHint(q) {
    if (q.op === "+") return `Start at ${q.a} and count up ${q.b}. The answer is ${q.answer}.`;
    if (q.op === "-") return `Start at ${q.a} and count back ${q.b}. The answer is ${q.answer}.`;
    return `${q.a} groups of ${q.b} make ${q.answer}.`;
  }

  return { numberFrom, parseAnswer, cleanSettings, makeQuestion, buildHint };
});

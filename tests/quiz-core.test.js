const test = require("node:test");
const assert = require("node:assert/strict");
const { numberFrom, parseAnswer, cleanSettings, makeQuestion, buildHint } =
  require("../games/06-voice-math-quiz/quiz-core.js");

const cases = {
  "7": 7, "0": 0, "seven": 7, "Seven!": 7, "24": 24, "twenty four": 24, "twenty-four": 24,
  "20 4": 24, "twenty to": 22, "one hundred": 100, "a hundred and five": 105,
  "one hundred forty four": 144, "144": 144, "the answer is seven": 7, "is it 12?": 12,
  "three plus four is seven": 7, "3 + 4 = 7": 7, "6 x 7 = 42": 42, "six no eight": 8,
  "to": 2, "ate": 8, "won": 1, "for": 4,
};
for (const [said, expected] of Object.entries(cases)) {
  test(`"${said}" is ${expected}`, () => assert.equal(numberFrom(said), expected));
}

for (const said of ["", "   ", "banana", "I want to go", "three plus four", "6 x 7", "9 - 2"]) {
  test(`"${said}" is not an answer`, () => assert.equal(numberFrom(said), null));
}

test("every number up to 144 is understood in words", () => {
  const small = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen",
    "eighteen", "nineteen"];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const say = (n) => n < 20 ? small[n]
    : n < 100 ? tens[Math.floor(n / 10)] + (n % 10 ? ` ${small[n % 10]}` : "")
    : "one hundred" + (n % 100 ? ` ${say(n % 100)}` : "");
  for (let n = 0; n <= 144; n++) assert.equal(numberFrom(say(n)), n, say(n));
});

test("the first guess with a number wins", () => {
  assert.equal(parseAnswer(["heaven", "seven", "eleven"]), 7);
  assert.equal(parseAnswer([]), null);
  assert.equal(parseAnswer(undefined), null);
});

test("bad settings fall back to safe ones", () => {
  assert.deepEqual(cleanSettings({ ops: [], max: "", count: "999" }), { ops: ["+"], max: 10, count: 20 });
  assert.deepEqual(cleanSettings({ ops: ["*"], max: "-3", count: "5" }), { ops: ["*"], max: 5, count: 5 });
});

test("questions are correct, in range and never negative", () => {
  for (const op of ["+", "-", "*"]) {
    for (let i = 0; i < 2000; i++) {
      const q = makeQuestion({ ops: [op], max: 50, count: 10 });
      const right = op === "+" ? q.a + q.b : op === "-" ? q.a - q.b : q.a * q.b;
      assert.equal(q.answer, right);
      assert.ok(q.answer >= 0 && q.answer <= 144);
      assert.ok(q.a <= 50 && q.b <= 50 && q.b >= 1);
      assert.match(buildHint(q), new RegExp(`\\b${q.answer}\\.$`));
    }
  }
});

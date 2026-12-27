const { test, expect } = require("@playwright/test");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const page_url = pathToFileURL(
  path.join(__dirname, "../../games/06-voice-math-quiz/index.html")).href;

/* Replaces the browser's voice and ears. window.ears decides what the
   microphone does: a list of guesses, "silence", "blocked", "quits" or "waiting". */
async function open(page, ears) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript((ears) => {
    window.ears = ears;
    window.said = [];
    window.listening = 0;
    window.maxListening = 0;
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    let now = null;
    Object.defineProperty(window, "speechSynthesis", { value: {
      getVoices: () => [],
      cancel() { const u = now; now = null; u?.onerror?.({}); },
      speak(u) {
        now = u;
        window.said.push(u.text);
        setTimeout(() => { if (now === u) u.onstart?.({}); }, 1);
        setTimeout(() => { if (now === u) { now = null; u.onend?.({}); } }, 15);
      },
    } });
    class Ears {
      start() {
        window.listening++;
        window.maxListening = Math.max(window.maxListening, window.listening);
        this.on = true;
        setTimeout(() => {
          if (!this.on || window.ears === "waiting") return;
          if (window.ears === "blocked") { this.onerror?.({ error: "not-allowed" }); this.stop(); return; }
          if (window.ears === "quits") { this.stop(); return; }
          if (window.ears === "silence") { this.onerror?.({ error: "no-speech" }); this.stop(); return; }
          const guesses = window.ears === "right" ? [`the answer is ${window.solve()}`] : window.ears;
          this.onresult?.({ results: [guesses.map((transcript) => ({ transcript }))] });
        }, 10);
      }
      stop() { if (!this.on) return; this.on = false; window.listening--; this.onend?.({}); }
      abort() { this.stop(); }
    }
    window.solve = () => {
      const [, a, op, b] = document.getElementById("questionText").textContent.match(/(\d+) (.) (\d+)/);
      return op === "+" ? +a + +b : op === "−" ? a - b : a * b;
    };
    window.webkitSpeechRecognition = window.SpeechRecognition = ears === "none" ? undefined : Ears;
  }, ears);
  await page.goto(page_url);
  return errors;
}

async function shortRound(page) {
  await page.getByRole("button", { name: /Settings/ }).click();
  await page.getByLabel("Questions per round").fill("5");
}

async function typeAnswer(page, text) {
  const box = page.getByLabel("Type your answer");
  await expect(box).toBeEnabled();
  await box.fill(String(text));
  await box.press("Enter");
}

test("a whole round by voice", async ({ page }) => {
  const errors = await open(page, "right");
  await shortRound(page);
  await page.getByRole("button", { name: "Start Quiz" }).click();
  await expect(page.locator("#questionText")).toContainText("5 / 5", { timeout: 20_000 });
  await expect(page.getByRole("button", { name: "Play Again!" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("a whole round by typing in a browser that cannot listen", async ({ page }) => {
  const errors = await open(page, "none");
  await expect(page.getByRole("status")).toContainText("answers are typed");
  await shortRound(page);
  await page.getByRole("button", { name: "Start Quiz" }).click();
  for (let n = 1; n <= 5; n++) {
    await expect(page.locator("#qnum")).toHaveText(String(n));
    await expect(page.getByLabel("Type your answer")).toBeEnabled();
    await typeAnswer(page, await page.evaluate(() => window.solve()));
  }
  await expect(page.locator("#questionText")).toContainText("5 / 5");
  expect(errors).toEqual([]);
});

test("a blocked microphone switches to typing and stays there", async ({ page }) => {
  await open(page, "blocked");
  await page.getByRole("button", { name: "Start Quiz" }).click();
  await expect(page.getByRole("status")).toContainText("microphone is not working");
  await typeAnswer(page, await page.evaluate(() => window.solve()));
  await expect(page.locator("#score")).toHaveText("1");
  await expect(page.locator("#qnum")).toHaveText("2");
  await expect(page.getByLabel("Type your answer")).toBeEnabled();
  await expect(page.locator("#micRing")).toBeHidden();
});

test("a microphone that quits at once does not cost the question", async ({ page }) => {
  await open(page, "quits");
  await page.getByRole("button", { name: "Start Quiz" }).click();
  await expect(page.getByRole("status")).toContainText("microphone is not working");
  await expect(page.locator("#qnum")).toHaveText("1");
  await expect(page.getByLabel("Type your answer")).toBeEnabled();
});

test("typing works while the microphone is open", async ({ page }) => {
  await open(page, "waiting");
  await page.getByRole("button", { name: "Start Quiz" }).click();
  await expect(page.locator("#micRing")).toHaveClass(/listening/);
  await typeAnswer(page, await page.evaluate(() => window.solve()));
  await expect(page.locator("#score")).toHaveText("1");
});

test("silence earns a second go, then the answer", async ({ page }) => {
  await open(page, "silence");
  await page.getByRole("button", { name: "Start Quiz" }).click();
  await expect(page.getByRole("status")).toContainText("No number heard");
  const said = await page.evaluate(() => window.said);
  expect(said.filter((s) => s.includes("Try once more"))).toHaveLength(1);
  await expect(page.locator("#score")).toHaveText("0");
});

test("a wrong answer shows the right one", async ({ page }) => {
  await open(page, ["99"]);
  await page.getByRole("button", { name: "Start Quiz" }).click();
  await expect(page.getByRole("status")).toContainText(/You said 99\. The answer is \d+\./);
});

test("Restart replaces the running quiz", async ({ page }) => {
  const errors = await open(page, "waiting");
  await page.getByRole("button", { name: "Start Quiz" }).click();
  await expect(page.locator("#micRing")).toHaveClass(/listening/);
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Restart" }).click();
  await expect(page.locator("#micRing")).toHaveClass(/listening/);
  await expect(page.locator("#qnum")).toHaveText("1");
  expect(await page.evaluate(() => [window.listening, window.maxListening])).toEqual([1, 1]);
  await typeAnswer(page, await page.evaluate(() => window.solve()));
  await expect(page.locator("#qnum")).toHaveText("2");
  expect(errors).toEqual([]);
});

test("the microphone can be turned off", async ({ page }) => {
  await open(page, "right");
  await page.getByRole("button", { name: /Settings/ }).click();
  await page.getByLabel("Answer with the microphone").uncheck();
  await page.getByRole("button", { name: "Start Quiz" }).click();
  await expect(page.getByRole("status")).toContainText("Type your answer");
  expect(await page.evaluate(() => window.maxListening)).toBe(0);
});

test("nothing runs off the side of the screen", async ({ page }) => {
  await open(page, "waiting");
  await page.getByRole("button", { name: "Start Quiz" }).click();
  await expect(page.locator("#micRing")).toHaveClass(/listening/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

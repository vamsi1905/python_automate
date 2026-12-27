const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "tests/page",
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  projects: [
    { name: "laptop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { width: 360, height: 740 } } },
  ],
});

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 100000,

  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'on',
    trace: 'on',
  },

  reporter: [
    ['html', { open: 'never' }]
  ],
});
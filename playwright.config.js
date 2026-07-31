// @ts-check
const {test} = require('@playwright/test');

const config = ({
  testDir: './tests',
  /* Run tests in files in parallel */
  timeout: 30*1000,
  expect : {
    timeout: 5000,
  },
  
  reporter : 'html',

  use: {
    browser: 'chromium',
    headless: false
    // screenshot: 'on',
    // trace: 'on'
  },
});

module.exports = config

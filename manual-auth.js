/**
 * Manual Authentication Script
 * Opens browser, waits for you to login, then saves the session.
 *
 * Run: node manual-auth.js
 */

const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const AUTH_FILE = path.join(__dirname, 'auth-state.json');
const BASE_URL = 'https://msm-qa.web.app';

async function manualAuth() {
  console.log('');
  console.log('='.repeat(60));
  console.log('MSM QA - Manual Authentication');
  console.log('='.repeat(60));
  console.log('');
  console.log('Opening browser... Please complete login:');
  console.log('1. Click "Sign in with Microsoft"');
  console.log('2. Login with your account');
  console.log('3. Complete OTP verification');
  console.log('4. Once you see the Dashboard, come back here');
  console.log('');
  console.log('='.repeat(60));

  const browser = await chromium.launch({
    headless: false,
    slowMo: 50
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });

  const page = await context.newPage();
  await page.goto(BASE_URL);

  console.log('');
  console.log('Browser opened at:', BASE_URL);
  console.log('');

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  await new Promise((resolve) => {
    rl.question('Press ENTER after you have logged in successfully... ', () => {
      rl.close();
      resolve();
    });
  });

  console.log('');
  console.log('Saving authentication state...');

  // Take screenshot
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }
  await page.screenshot({
    path: path.join(screenshotDir, 'auth-success.png'),
    fullPage: true
  });

  // Save storage state
  await context.storageState({ path: AUTH_FILE });

  console.log('');
  console.log('='.repeat(60));
  console.log('SUCCESS! Authentication saved.');
  console.log('');
  console.log('Auth file:', AUTH_FILE);
  console.log('Screenshot:', path.join(screenshotDir, 'auth-success.png'));
  console.log('');
  console.log('You can now run tests with: npm test');
  console.log('='.repeat(60));

  await browser.close();
}

manualAuth().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});

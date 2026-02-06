/**
 * Auto Authentication Script
 * Opens browser, auto-detects login success, saves session.
 *
 * Run: node auto-auth.js
 */

const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const AUTH_FILE = path.join(__dirname, 'auth-state.json');
const BASE_URL = 'https://msm-qa.web.app';

async function autoAuth() {
  console.log('');
  console.log('='.repeat(60));
  console.log('MSM QA - Auto Authentication Detection');
  console.log('='.repeat(60));
  console.log('');
  console.log('Opening browser...');
  console.log('Please complete login. The script will auto-detect success.');
  console.log('');

  const browser = await chromium.launch({
    headless: false,
    channel: 'chrome', // Use system Chrome
    slowMo: 50,
    args: ['--start-maximized']
  });

  const context = await browser.newContext({
    viewport: null // Full screen
  });

  // Set default timeout to 10 minutes
  context.setDefaultTimeout(600000);
  context.setDefaultNavigationTimeout(600000);

  const page = await context.newPage();
  await page.goto(BASE_URL);

  console.log('Waiting for login... (max 10 minutes)');
  console.log('');

  try {
    // Wait for successful login by detecting dashboard/authenticated state
    await page.waitForFunction(() => {
      const url = window.location.href;
      const hasToken = localStorage.getItem('authToken') ||
                       localStorage.getItem('token') ||
                       localStorage.getItem('accessToken');
      const isAuthenticated = url.includes('dashboard') ||
                             url.includes('inventory') ||
                             url.includes('sales') ||
                             url.includes('upload') ||
                             hasToken;
      return isAuthenticated;
    }, { timeout: 600000 }); // 10 minutes

    console.log('Login detected! Saving authentication state...');
    console.log('');

    // Wait a moment for everything to settle
    await page.waitForTimeout(2000);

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

    console.log('='.repeat(60));
    console.log('SUCCESS! Authentication saved.');
    console.log('');
    console.log('Current URL:', page.url());
    console.log('Auth file:', AUTH_FILE);
    console.log('Screenshot: screenshots/auth-success.png');
    console.log('');
    console.log('You can now run tests with: npm test');
    console.log('='.repeat(60));

  } catch (error) {
    console.error('Error or timeout:', error.message);
    await page.screenshot({
      path: path.join(__dirname, 'screenshots', 'auth-timeout.png'),
      fullPage: true
    });
  } finally {
    await browser.close();
  }
}

autoAuth().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});

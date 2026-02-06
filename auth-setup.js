/**
 * Authentication Setup Script
 *
 * This script opens a browser for manual login.
 * After successful login, it saves the authentication state
 * which can be reused by all test files.
 *
 * Run: node auth-setup.js
 */

const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const AUTH_FILE = path.join(__dirname, 'auth-state.json');
const BASE_URL = 'https://msm-qa.web.app';

async function setupAuth() {
  console.log('='.repeat(60));
  console.log('MSM QA - Authentication Setup');
  console.log('='.repeat(60));
  console.log('');
  console.log('A browser window will open.');
  console.log('Please complete the login process:');
  console.log('1. Click "Sign in with Microsoft"');
  console.log('2. Select your @midalloy.com account');
  console.log('3. Complete OTP verification');
  console.log('4. Wait until you see the Dashboard');
  console.log('');
  console.log('The script will automatically save your session.');
  console.log('='.repeat(60));
  console.log('');

  const browser = await chromium.launch({
    headless: false,
    slowMo: 100
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });

  const page = await context.newPage();

  try {
    // Navigate to login page
    await page.goto(BASE_URL);
    console.log('Opened login page...');

    // Wait for user to complete login and reach dashboard
    // We detect successful login by checking for dashboard elements
    console.log('Waiting for login to complete...');
    console.log('(Complete the login process in the browser)');

    // Wait for navigation to dashboard or any authenticated page
    // This waits up to 5 minutes for manual login
    await page.waitForFunction(() => {
      // Check if we're past the login page
      const url = window.location.href;
      const hasAuthToken = localStorage.getItem('authToken') ||
                          localStorage.getItem('token') ||
                          localStorage.getItem('accessToken');
      return hasAuthToken || url.includes('/dashboard') || url.includes('/inventory');
    }, { timeout: 600000 }); // 10 minutes for manual login

    console.log('Login detected! Saving authentication state...');

    // Take a screenshot as proof
    await page.screenshot({
      path: path.join(__dirname, 'screenshots', 'auth-success.png'),
      fullPage: true
    });

    // Save the storage state (cookies + localStorage)
    await context.storageState({ path: AUTH_FILE });

    console.log('');
    console.log('='.repeat(60));
    console.log('Authentication saved successfully!');
    console.log(`Auth file: ${AUTH_FILE}`);
    console.log('Screenshot: screenshots/auth-success.png');
    console.log('');
    console.log('You can now run the tests with: npx playwright test');
    console.log('='.repeat(60));

  } catch (error) {
    console.error('Error during authentication setup:', error.message);
    await page.screenshot({
      path: path.join(__dirname, 'screenshots', 'auth-error.png'),
      fullPage: true
    });
  } finally {
    await browser.close();
  }
}

// Check if auth state already exists
if (fs.existsSync(AUTH_FILE)) {
  console.log('Existing auth state found.');
  console.log('Delete auth-state.json to re-authenticate.');
  console.log('');

  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question('Re-authenticate? (y/N): ', async (answer) => {
    rl.close();
    if (answer.toLowerCase() === 'y') {
      fs.unlinkSync(AUTH_FILE);
      await setupAuth();
    } else {
      console.log('Using existing auth state.');
      process.exit(0);
    }
  });
} else {
  setupAuth();
}

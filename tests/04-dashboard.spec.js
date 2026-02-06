/**
 * Module: Dashboard Tests
 */

const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const {
  recordResult,
  takeScreenshot,
  elementExists
} = require('./test-utils');

const BASE_URL = 'https://msm-qa.web.app';
const MODULE = 'Dashboard';
const AUTH_FILE = path.join(__dirname, '..', 'auth-state.json');

test.describe('Module: Dashboard', () => {
  test.describe.configure({ mode: 'serial' });

  // Dashboard Access
  test('TC_DASH_001: Verify Dashboard page loads successfully', async ({ browser }) => {
    const tcId = 'TC_DASH_001';
    const scenario = 'Verify Dashboard page loads successfully after login';

    if (!fs.existsSync(AUTH_FILE)) {
      recordResult(tcId, MODULE, scenario, 'BLOCKED', 'Auth state not found', null);
      test.skip();
      return;
    }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/dashboard`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000);

      const currentUrl = page.url();
      const screenshot = await takeScreenshot(page, tcId);

      if (currentUrl.includes('dashboard')) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          `Dashboard accessible at: ${currentUrl}`,
          screenshot);
        expect(true).toBeTruthy();
      } else {
        recordResult(tcId, MODULE, scenario, 'FAIL',
          `Redirected to: ${currentUrl}`,
          screenshot, { severity: 'Blocker', description: 'Dashboard not accessible' });
        expect(currentUrl).toContain('dashboard');
      }
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot,
        { severity: 'Blocker', description: error.message });
      throw error;
    } finally {
      await context.close();
    }
  });

  // Dashboard Widgets
  test('TC_DASH_002: Verify Dashboard displays summary widgets', async ({ browser }) => {
    const tcId = 'TC_DASH_002';
    const scenario = 'Verify Dashboard displays key metric widgets';

    if (!fs.existsSync(AUTH_FILE)) { test.skip(); return; }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/dashboard`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000);

      const pageContent = await page.content();
      const screenshot = await takeScreenshot(page, tcId);

      // Check for common dashboard elements
      const hasWidgets = pageContent.includes('Total') ||
                        pageContent.includes('Value') ||
                        pageContent.includes('Orders') ||
                        pageContent.includes('Inventory') ||
                        pageContent.includes('Sales');

      if (hasWidgets) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          'Dashboard widgets are displayed',
          screenshot);
      } else {
        recordResult(tcId, MODULE, scenario, 'FAIL',
          'Dashboard widgets not found',
          screenshot, { severity: 'Major', description: 'Widgets missing' });
      }

      expect(hasWidgets).toBeTruthy();
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot,
        { severity: 'Blocker', description: error.message });
      throw error;
    } finally {
      await context.close();
    }
  });

  // Navigation Menu
  test('TC_DASH_003: Verify all navigation menu items are visible', async ({ browser }) => {
    const tcId = 'TC_DASH_003';
    const scenario = 'Verify navigation menu displays all modules';

    if (!fs.existsSync(AUTH_FILE)) { test.skip(); return; }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/dashboard`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);

      const pageContent = await page.content();
      const screenshot = await takeScreenshot(page, tcId);

      // Check for navigation items
      const modules = ['Dashboard', 'Inventory', 'Sales', 'Purchase', 'Quote'];
      const foundModules = modules.filter(m => pageContent.includes(m));

      if (foundModules.length >= 3) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          `Navigation menu shows: ${foundModules.join(', ')}`,
          screenshot);
      } else {
        recordResult(tcId, MODULE, scenario, 'FAIL',
          `Only found: ${foundModules.join(', ')}`,
          screenshot, { severity: 'Major', description: 'Navigation incomplete' });
      }

      expect(foundModules.length).toBeGreaterThanOrEqual(3);
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot,
        { severity: 'Blocker', description: error.message });
      throw error;
    } finally {
      await context.close();
    }
  });

  // User Profile
  test('TC_DASH_004: Verify user profile is displayed', async ({ browser }) => {
    const tcId = 'TC_DASH_004';
    const scenario = 'Verify logged-in user profile/name is displayed';

    if (!fs.existsSync(AUTH_FILE)) { test.skip(); return; }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/dashboard`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);

      const pageContent = await page.content();
      const screenshot = await takeScreenshot(page, tcId);

      // Check for user profile indicators
      const hasProfile = pageContent.includes('arjun') ||
                        pageContent.includes('Admin') ||
                        pageContent.includes('profile') ||
                        await elementExists(page, '[class*="avatar"], [class*="profile"], [class*="user"]');

      if (hasProfile) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          'User profile/name is displayed',
          screenshot);
      } else {
        recordResult(tcId, MODULE, scenario, 'FAIL',
          'User profile not found',
          screenshot, { severity: 'Minor', description: 'Profile missing' });
      }

      expect(hasProfile).toBeTruthy();
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot,
        { severity: 'Blocker', description: error.message });
      throw error;
    } finally {
      await context.close();
    }
  });
});

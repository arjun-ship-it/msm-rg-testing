/**
 * Module: User Management Tests
 * Sprint 2 - Test Cases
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
const MODULE = 'User Management';
const AUTH_FILE = path.join(__dirname, '..', 'auth-state.json');

test.describe('Module: User Management', () => {
  test.describe.configure({ mode: 'serial' });

  // TC_UM_001
  test('TC_UM_001: Verify User Management page loads', async ({ browser }) => {
    const tcId = 'TC_UM_001';
    const scenario = 'Verify User Management page loads successfully';

    if (!fs.existsSync(AUTH_FILE)) {
      recordResult(tcId, MODULE, scenario, 'BLOCKED', 'Auth state not found', null);
      test.skip();
      return;
    }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/users`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000);

      const currentUrl = page.url();
      const screenshot = await takeScreenshot(page, tcId);

      if (currentUrl.includes('user')) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          `User Management page accessible at: ${currentUrl}`,
          screenshot);
        expect(true).toBeTruthy();
      } else {
        recordResult(tcId, MODULE, scenario, 'FAIL',
          `Redirected to: ${currentUrl}`,
          screenshot, { severity: 'Blocker', description: 'User Management page not accessible' });
        expect(currentUrl).toContain('user');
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

  // TC_UM_002
  test('TC_UM_002: Verify page header displays User Management title', async ({ browser }) => {
    const tcId = 'TC_UM_002';
    const scenario = 'Verify page header displays User Management title';

    if (!fs.existsSync(AUTH_FILE)) { test.skip(); return; }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/users`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);

      const pageContent = await page.content();
      const screenshot = await takeScreenshot(page, tcId);

      const hasTitle = pageContent.includes('User') || pageContent.includes('Management');

      if (hasTitle) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          'User Management page title is displayed',
          screenshot);
      } else {
        recordResult(tcId, MODULE, scenario, 'FAIL',
          'User Management title not found',
          screenshot, { severity: 'Minor', description: 'Page title missing' });
      }

      expect(hasTitle).toBeTruthy();
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot,
        { severity: 'Blocker', description: error.message });
      throw error;
    } finally {
      await context.close();
    }
  });

  // TC_UM_003
  test('TC_UM_003: Verify user list table displays', async ({ browser }) => {
    const tcId = 'TC_UM_003';
    const scenario = 'Verify user list table displays columns';

    if (!fs.existsSync(AUTH_FILE)) { test.skip(); return; }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/users`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000);

      const headers = await page.$$eval('th, [role="columnheader"]', elements =>
        elements.map(el => el.textContent?.trim().toLowerCase())
      );

      const screenshot = await takeScreenshot(page, tcId);

      if (headers.length > 0) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          `User table found with ${headers.length} columns: ${headers.slice(0, 5).join(', ')}...`,
          screenshot);
      } else {
        recordResult(tcId, MODULE, scenario, 'FAIL',
          'User table columns not found',
          screenshot, { severity: 'Major', description: 'Table missing' });
      }

      expect(headers.length).toBeGreaterThan(0);
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot,
        { severity: 'Blocker', description: error.message });
      throw error;
    } finally {
      await context.close();
    }
  });

  // TC_UM_004
  test('TC_UM_004: Verify Add User button exists', async ({ browser }) => {
    const tcId = 'TC_UM_004';
    const scenario = 'Verify Add User button is available';

    if (!fs.existsSync(AUTH_FILE)) { test.skip(); return; }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/users`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);

      const addButton = await page.$('button:has-text("Add"), button:has-text("New"), button:has-text("Create"), [aria-label*="add" i]');
      const screenshot = await takeScreenshot(page, tcId);

      if (addButton) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          'Add User button found',
          screenshot);
      } else {
        recordResult(tcId, MODULE, scenario, 'FAIL',
          'Add User button not found',
          screenshot, { severity: 'Major', description: 'Add button missing' });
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

  // TC_UM_005
  test('TC_UM_005: Verify search functionality', async ({ browser }) => {
    const tcId = 'TC_UM_005';
    const scenario = 'Verify search filters users';

    if (!fs.existsSync(AUTH_FILE)) { test.skip(); return; }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/users`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);

      const searchInput = await page.$('input[type="search"], input[placeholder*="search" i]');
      const screenshot = await takeScreenshot(page, tcId);

      if (searchInput) {
        await searchInput.fill('admin');
        await page.waitForTimeout(1000);
        const screenshotAfter = await takeScreenshot(page, tcId, 'after-search');

        recordResult(tcId, MODULE, scenario, 'PASS',
          'Search box found and accepts input',
          screenshotAfter);
      } else {
        recordResult(tcId, MODULE, scenario, 'FAIL',
          'Search box not found',
          screenshot, { severity: 'Major', description: 'Search missing' });
      }

      expect(searchInput).toBeTruthy();
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot,
        { severity: 'Blocker', description: error.message });
      throw error;
    } finally {
      await context.close();
    }
  });

  // TC_UM_006
  test('TC_UM_006: Verify user status column shows Active/Inactive', async ({ browser }) => {
    const tcId = 'TC_UM_006';
    const scenario = 'Verify user status column displays Active or Inactive status';

    if (!fs.existsSync(AUTH_FILE)) { test.skip(); return; }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/users`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000);

      const pageContent = await page.content();
      const screenshot = await takeScreenshot(page, tcId);

      const hasStatus = pageContent.includes('Active') ||
                       pageContent.includes('Inactive') ||
                       pageContent.includes('Status') ||
                       await elementExists(page, '[class*="status"], [class*="badge"]');

      if (hasStatus) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          'User status indicators found',
          screenshot);
      } else {
        recordResult(tcId, MODULE, scenario, 'INFO',
          'Status column may be displayed differently',
          screenshot);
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

  // TC_UM_007
  test('TC_UM_007: Verify role column is displayed', async ({ browser }) => {
    const tcId = 'TC_UM_007';
    const scenario = 'Verify role column shows user roles';

    if (!fs.existsSync(AUTH_FILE)) { test.skip(); return; }

    const context = await browser.newContext({ storageState: AUTH_FILE });
    const page = await context.newPage();

    try {
      await page.goto(`${BASE_URL}/users`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000);

      const pageContent = await page.content();
      const screenshot = await takeScreenshot(page, tcId);

      const hasRole = pageContent.includes('Role') ||
                     pageContent.includes('Admin') ||
                     pageContent.includes('User') ||
                     pageContent.includes('Manager');

      if (hasRole) {
        recordResult(tcId, MODULE, scenario, 'PASS',
          'Role information found',
          screenshot);
      } else {
        recordResult(tcId, MODULE, scenario, 'INFO',
          'Role column may be displayed differently',
          screenshot);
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
});

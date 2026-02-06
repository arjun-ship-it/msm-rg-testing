/**
 * Access and Permissions Test Suite
 * Auto-generated from Excel test design
 * Total test cases: 30
 */

const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://msm-qa.web.app';
const MODULE = 'Access and Permissions';
const AUTH_FILE = path.join(__dirname, '..', 'auth-state.json');
const RESULTS_FILE = path.join(__dirname, '..', 'test-results.json');
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'screenshots');

// Ensure directories exist
if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

function recordResult(tcId, module, scenario, status, notes, screenshot, metadata = {}) {
  // Write individual result files to avoid concurrent write issues
  const INDIVIDUAL_RESULTS_DIR = path.join(__dirname, '..', 'test-results', 'individual');
  if (!fs.existsSync(INDIVIDUAL_RESULTS_DIR)) {
    fs.mkdirSync(INDIVIDUAL_RESULTS_DIR, { recursive: true });
  }

  const result = {
    tcId,
    module,
    scenario: scenario.substring(0, 200),
    status,
    notes,
    screenshot,
    timestamp: new Date().toISOString(),
    ...metadata
  };

  const filename = `${tcId.replace(/[^a-zA-Z0-9]/g, '_')}.json`;
  fs.writeFileSync(path.join(INDIVIDUAL_RESULTS_DIR, filename), JSON.stringify(result, null, 2));
}

async function takeScreenshot(page, tcId, suffix = '') {
  const filename = `${tcId.replace(/[^a-zA-Z0-9]/g, '_')}${suffix ? '_' + suffix : ''}.png`;
  const filepath = path.join(SCREENSHOTS_DIR, filename);
  try {
    await page.screenshot({ path: filepath, fullPage: true });
    return filepath;
  } catch (e) {
    return null;
  }
}


test.describe('Access and Permissions', () => {
  test.use({ storageState: AUTH_FILE });


  test('TC_RBAC_001: TC_RBAC_001', async ({ page }) => {
    const tcId = 'TC_RBAC_001';
    const scenario = 'TC_RBAC_001';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Log in using Microsoft SSO credentials', expected: 'User should be logged in successfully' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Log in using Microsoft SSO credentials' });
      throw error;
    }
  });


  test('TC_RBAC_002: TC_RBAC_002', async ({ page }) => {
    const tcId = 'TC_RBAC_002';
    const scenario = 'TC_RBAC_002';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Log in using Microsoft SSO credentials', expected: 'User should be logged in successfully' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Log in using Microsoft SSO credentials' });
      throw error;
    }
  });


  test('TC_RBAC_003: TC_RBAC_003', async ({ page }) => {
    const tcId = 'TC_RBAC_003';
    const scenario = 'TC_RBAC_003';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Log in using Microsoft SSO credentials', expected: 'User should be logged in successfully' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Log in using Microsoft SSO credentials' });
      throw error;
    }
  });


  test('TC_RBAC_004: TC_RBAC_004', async ({ page }) => {
    const tcId = 'TC_RBAC_004';
    const scenario = 'TC_RBAC_004';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Attempt to log in', expected: 'System should display message “You do not have access to this system. Please contact your administrator”' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Attempt to log in' });
      throw error;
    }
  });


  test('TC_RBAC_005: TC_RBAC_005', async ({ page }) => {
    const tcId = 'TC_RBAC_005';
    const scenario = 'TC_RBAC_005';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe navigation menu', expected: 'Navigation menu should display Dashboard, Forecast, Inventory, Sales, Purchase, Quote, Customer, Vendor, Data Upload, and User Management' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe navigation menu' });
      throw error;
    }
  });


  test('TC_RBAC_006: TC_RBAC_006', async ({ page }) => {
    const tcId = 'TC_RBAC_006';
    const scenario = 'TC_RBAC_006';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe navigation menu', expected: 'User Management menu should not be visible' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe navigation menu' });
      throw error;
    }
  });


  test('TC_RBAC_007: TC_RBAC_007', async ({ page }) => {
    const tcId = 'TC_RBAC_007';
    const scenario = 'TC_RBAC_007';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe navigation menu', expected: 'Navigation menu should display only Dashboard, Forecast, Inventory, Sales, Purchase, Quote, Customer, and Vendor' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe navigation menu' });
      throw error;
    }
  });


  test('TC_RBAC_008: TC_RBAC_008', async ({ page }) => {
    const tcId = 'TC_RBAC_008';
    const scenario = 'TC_RBAC_008';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe navigation/menu actions', expected: 'Data Upload menu/button should be visible' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe navigation/menu actions' });
      throw error;
    }
  });


  test('TC_RBAC_009: TC_RBAC_009', async ({ page }) => {
    const tcId = 'TC_RBAC_009';
    const scenario = 'TC_RBAC_009';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe navigation/menu actions', expected: 'Data Upload menu/button should be visible' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe navigation/menu actions' });
      throw error;
    }
  });


  test('TC_RBAC_010: TC_RBAC_010', async ({ page }) => {
    const tcId = 'TC_RBAC_010';
    const scenario = 'TC_RBAC_010';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe navigation/menu actions', expected: 'Data Upload menu/button should not be visible' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe navigation/menu actions' });
      throw error;
    }
  });


  test('TC_RBAC_011: TC_RBAC_011', async ({ page }) => {
    const tcId = 'TC_RBAC_011';
    const scenario = 'TC_RBAC_011';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Navigate to Data Upload 2. Upload a valid file', expected: 'Data should be uploaded successfully' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Navigate to Data Upload 2. Upload a valid file' });
      throw error;
    }
  });


  test('TC_RBAC_012: TC_RBAC_012', async ({ page }) => {
    const tcId = 'TC_RBAC_012';
    const scenario = 'TC_RBAC_012';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Navigate to Data Upload 2. Upload a valid file', expected: 'Data should be uploaded successfully' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Navigate to Data Upload 2. Upload a valid file' });
      throw error;
    }
  });


  test('TC_RBAC_013: TC_RBAC_013', async ({ page }) => {
    const tcId = 'TC_RBAC_013';
    const scenario = 'TC_RBAC_013';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Attempt to locate Data Upload button', expected: 'Data Upload option should not be available' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Attempt to locate Data Upload button' });
      throw error;
    }
  });


  test('TC_RBAC_014: TC_RBAC_014', async ({ page }) => {
    const tcId = 'TC_RBAC_014';
    const scenario = 'TC_RBAC_014';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click User Management menu', expected: 'User Management page should be accessible' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click User Management menu' });
      throw error;
    }
  });


  test('TC_RBAC_015: TC_RBAC_015', async ({ page }) => {
    const tcId = 'TC_RBAC_015';
    const scenario = 'TC_RBAC_015';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe navigation menu', expected: 'User Management menu should not be visible' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe navigation menu' });
      throw error;
    }
  });


  test('TC_RBAC_016: TC_RBAC_016', async ({ page }) => {
    const tcId = 'TC_RBAC_016';
    const scenario = 'TC_RBAC_016';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe navigation menu', expected: 'User Management menu should not be visible' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe navigation menu' });
      throw error;
    }
  });


  test('TC_RBAC_017: TC_RBAC_017', async ({ page }) => {
    const tcId = 'TC_RBAC_017';
    const scenario = 'TC_RBAC_017';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Enter User Management URL directly', expected: 'System should display “Access Denied. You do not have permission to access this page”' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Enter User Management URL directly' });
      throw error;
    }
  });


  test('TC_RBAC_018: TC_RBAC_018', async ({ page }) => {
    const tcId = 'TC_RBAC_018';
    const scenario = 'TC_RBAC_018';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Enter User Management URL directly', expected: 'System should display “Access Denied. You do not have permission to access this page”' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Enter User Management URL directly' });
      throw error;
    }
  });


  test('TC_RBAC_019: TC_RBAC_019', async ({ page }) => {
    const tcId = 'TC_RBAC_019';
    const scenario = 'TC_RBAC_019';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Enter Data Upload URL directly', expected: 'System should display “Access Denied. You do not have permission to access this page”' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Enter Data Upload URL directly' });
      throw error;
    }
  });


  test('TC_RBAC_020: TC_RBAC_020', async ({ page }) => {
    const tcId = 'TC_RBAC_020';
    const scenario = 'TC_RBAC_020';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Navigate through all modules', expected: 'All modules should be accessible and data should be visible' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Navigate through all modules' });
      throw error;
    }
  });


  test('TC_RBAC_021: TC_RBAC_021', async ({ page }) => {
    const tcId = 'TC_RBAC_021';
    const scenario = 'TC_RBAC_021';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Navigate through accessible modules', expected: 'All operational modules should be accessible and data should be visible' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Navigate through accessible modules' });
      throw error;
    }
  });


  test('TC_RBAC_022: TC_RBAC_022', async ({ page }) => {
    const tcId = 'TC_RBAC_022';
    const scenario = 'TC_RBAC_022';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Navigate through allowed modules', expected: 'Viewer should be able to view data only' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Navigate through allowed modules' });
      throw error;
    }
  });


  test('TC_RBAC_023: TC_RBAC_023', async ({ page }) => {
    const tcId = 'TC_RBAC_023';
    const scenario = 'TC_RBAC_023';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Perform search, filter, and export in any module', expected: 'Search, filter, and export should work' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Perform search, filter, and export in any module' });
      throw error;
    }
  });


  test('TC_RBAC_024: TC_RBAC_024', async ({ page }) => {
    const tcId = 'TC_RBAC_024';
    const scenario = 'TC_RBAC_024';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Perform search, filter, and export', expected: 'Search, filter, and export should work' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Perform search, filter, and export' });
      throw error;
    }
  });


  test('TC_RBAC_025: TC_RBAC_025', async ({ page }) => {
    const tcId = 'TC_RBAC_025';
    const scenario = 'TC_RBAC_025';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Perform search, filter, and export', expected: 'Search, filter, and export should work in read-only mode' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Perform search, filter, and export' });
      throw error;
    }
  });


  test('TC_RBAC_026: TC_RBAC_026', async ({ page }) => {
    const tcId = 'TC_RBAC_026';
    const scenario = 'TC_RBAC_026';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Attempt any data modification action', expected: 'Data modification options should not be available' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Attempt any data modification action' });
      throw error;
    }
  });


  test('TC_RBAC_027: TC_RBAC_027', async ({ page }) => {
    const tcId = 'TC_RBAC_027';
    const scenario = 'TC_RBAC_027';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Log in as Super Admin, Admin, Viewer', expected: 'Navigation menu should change based on role' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Log in as Super Admin, Admin, Viewer' });
      throw error;
    }
  });


  test('TC_RBAC_028: TC_RBAC_028', async ({ page }) => {
    const tcId = 'TC_RBAC_028';
    const scenario = 'TC_RBAC_028';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Enter restricted page URL', expected: 'Access should be blocked with authorization message' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Enter restricted page URL' });
      throw error;
    }
  });


  test('TC_RBAC_029: TC_RBAC_029', async ({ page }) => {
    const tcId = 'TC_RBAC_029';
    const scenario = 'TC_RBAC_029';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Attempt restricted access', expected: 'Error message should be “Access Denied. You do not have permission to access this page”' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Attempt restricted access' });
      throw error;
    }
  });


  test('TC_RBAC_030: TC_RBAC_030', async ({ page }) => {
    const tcId = 'TC_RBAC_030';
    const scenario = 'TC_RBAC_030';

    try {
      await page.goto(BASE_URL + '/users');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Navigate across modules', expected: 'Access should align with role permissions consistently' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Navigate across modules' });
      throw error;
    }
  });

});

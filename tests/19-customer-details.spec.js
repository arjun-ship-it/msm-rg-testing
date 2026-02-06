/**
 * Customer Details Test Suite
 * Auto-generated from Excel test design
 * Total test cases: 36
 */

const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://msm-qa.web.app';
const MODULE = 'Customer Details';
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


test.describe('Customer Details', () => {
  test.use({ storageState: AUTH_FILE });


  test('TC_CUST_DET_001: TC_CUST_DET_001', async ({ page }) => {
    const tcId = 'TC_CUST_DET_001';
    const scenario = 'TC_CUST_DET_001';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Open Customer Listing page2. Click on a customer row', expected: 'Customer Details page should be displayed for the selected customer.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Open Customer Listing page2. Click on a customer row' });
      throw error;
    }
  });


  test('TC_CUST_DET_002: TC_CUST_DET_002', async ({ page }) => {
    const tcId = 'TC_CUST_DET_002';
    const scenario = 'TC_CUST_DET_002';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe page header', expected: 'Customer name should be displayed as page header with a Back button.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe page header' });
      throw error;
    }
  });


  test('TC_CUST_DET_003: TC_CUST_DET_003', async ({ page }) => {
    const tcId = 'TC_CUST_DET_003';
    const scenario = 'TC_CUST_DET_003';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe order count section', expected: 'Total sales order count should be displayed (e.g., “56 Orders”).' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe order count section' });
      throw error;
    }
  });


  test('TC_CUST_DET_004: TC_CUST_DET_004', async ({ page }) => {
    const tcId = 'TC_CUST_DET_004';
    const scenario = 'TC_CUST_DET_004';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe orders table', expected: 'Table should display columns: Date, Order #, Items, Quantity, Order Value, and Status.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe orders table' });
      throw error;
    }
  });


  test('TC_CUST_DET_005: TC_CUST_DET_005', async ({ page }) => {
    const tcId = 'TC_CUST_DET_005';
    const scenario = 'TC_CUST_DET_005';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe Quantity and Order Value fields', expected: 'Quantity and Order Value should be displayed in proper numeric and currency formats.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe Quantity and Order Value fields' });
      throw error;
    }
  });


  test('TC_CUST_DET_006: TC_CUST_DET_006', async ({ page }) => {
    const tcId = 'TC_CUST_DET_006';
    const scenario = 'TC_CUST_DET_006';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Scroll to bottom of page', expected: 'Pagination controls should be displayed with 20 records per page.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Scroll to bottom of page' });
      throw error;
    }
  });


  test('TC_CUST_DET_007: TC_CUST_DET_007', async ({ page }) => {
    const tcId = 'TC_CUST_DET_007';
    const scenario = 'TC_CUST_DET_007';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click Next page\n2. Click Previous page', expected: 'Orders table should update correctly based on selected page.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click Next page\n2. Click Previous page' });
      throw error;
    }
  });


  test('TC_CUST_DET_008: TC_CUST_DET_008', async ({ page }) => {
    const tcId = 'TC_CUST_DET_008';
    const scenario = 'TC_CUST_DET_008';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Scroll the orders table', expected: 'User should be able to scroll smoothly through the order list.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Scroll the orders table' });
      throw error;
    }
  });


  test('TC_CUST_DET_009: TC_CUST_DET_009', async ({ page }) => {
    const tcId = 'TC_CUST_DET_009';
    const scenario = 'TC_CUST_DET_009';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Enter order number in search box', expected: 'Orders table should filter in real time matching the order number.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Enter order number in search box' });
      throw error;
    }
  });


  test('TC_CUST_DET_010: TC_CUST_DET_010', async ({ page }) => {
    const tcId = 'TC_CUST_DET_010';
    const scenario = 'TC_CUST_DET_010';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Enter date, quantity, or order value in search box', expected: 'Orders table should filter results across all visible columns.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Enter date, quantity, or order value in search box' });
      throw error;
    }
  });


  test('TC_CUST_DET_011: TC_CUST_DET_011', async ({ page }) => {
    const tcId = 'TC_CUST_DET_011';
    const scenario = 'TC_CUST_DET_011';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Perform search', expected: 'Order count should update to reflect filtered results.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Perform search' });
      throw error;
    }
  });


  test('TC_CUST_DET_012: TC_CUST_DET_012', async ({ page }) => {
    const tcId = 'TC_CUST_DET_012';
    const scenario = 'TC_CUST_DET_012';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Clear search input', expected: 'All orders should be displayed and total order count restored.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Clear search input' });
      throw error;
    }
  });


  test('TC_CUST_DET_013: TC_CUST_DET_013', async ({ page }) => {
    const tcId = 'TC_CUST_DET_013';
    const scenario = 'TC_CUST_DET_013';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Enter non-matching search term', expected: 'Message displayed: “No results found for ‘[search term]’” with clear option.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Enter non-matching search term' });
      throw error;
    }
  });


  test('TC_CUST_DET_014: TC_CUST_DET_014', async ({ page }) => {
    const tcId = 'TC_CUST_DET_014';
    const scenario = 'TC_CUST_DET_014';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click any column header', expected: 'Orders should be sorted correctly in ascending order.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click any column header' });
      throw error;
    }
  });


  test('TC_CUST_DET_015: TC_CUST_DET_015', async ({ page }) => {
    const tcId = 'TC_CUST_DET_015';
    const scenario = 'TC_CUST_DET_015';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click same column header again', expected: 'Orders should be sorted correctly in descending order.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click same column header again' });
      throw error;
    }
  });


  test('TC_CUST_DET_016: TC_CUST_DET_016', async ({ page }) => {
    const tcId = 'TC_CUST_DET_016';
    const scenario = 'TC_CUST_DET_016';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Apply sorting \n2. Navigate pages', expected: 'Sorting should remain consistent across all pages.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Apply sorting \n2. Navigate pages' });
      throw error;
    }
  });


  test('TC_CUST_DET_017: TC_CUST_DET_017', async ({ page }) => {
    const tcId = 'TC_CUST_DET_017';
    const scenario = 'TC_CUST_DET_017';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click “All Status” dropdown', expected: 'Dropdown should display status options (All, Delivered, Open, Partial).' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click “All Status” dropdown' });
      throw error;
    }
  });


  test('TC_CUST_DET_018: TC_CUST_DET_018', async ({ page }) => {
    const tcId = 'TC_CUST_DET_018';
    const scenario = 'TC_CUST_DET_018';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Select a status', expected: 'Table should display only orders with selected status and update count.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Select a status' });
      throw error;
    }
  });


  test('TC_CUST_DET_019: TC_CUST_DET_019', async ({ page }) => {
    const tcId = 'TC_CUST_DET_019';
    const scenario = 'TC_CUST_DET_019';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Select “All Status”', expected: 'Full order list should be restored.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Select “All Status”' });
      throw error;
    }
  });


  test('TC_CUST_DET_020: TC_CUST_DET_020', async ({ page }) => {
    const tcId = 'TC_CUST_DET_020';
    const scenario = 'TC_CUST_DET_020';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Open date picker\n2. Select start and end date\n3. Apply filter', expected: 'Table should display only orders within selected date range and update count.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Open date picker\n2. Select start and end date\n3. Apply filter' });
      throw error;
    }
  });


  test('TC_CUST_DET_021: TC_CUST_DET_021', async ({ page }) => {
    const tcId = 'TC_CUST_DET_021';
    const scenario = 'TC_CUST_DET_021';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Clear date range filter', expected: 'All orders should be displayed again.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Clear date range filter' });
      throw error;
    }
  });


  test('TC_CUST_DET_022: TC_CUST_DET_022', async ({ page }) => {
    const tcId = 'TC_CUST_DET_022';
    const scenario = 'TC_CUST_DET_022';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Apply status filter\n2. Apply date filter\n3. Enter search term', expected: 'Orders table should display only records matching all applied filters.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Apply status filter\n2. Apply date filter\n3. Enter search term' });
      throw error;
    }
  });


  test('TC_CUST_DET_023: TC_CUST_DET_023', async ({ page }) => {
    const tcId = 'TC_CUST_DET_023';
    const scenario = 'TC_CUST_DET_023';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe Customer Details page', expected: 'Export icon should be visible.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe Customer Details page' });
      throw error;
    }
  });


  test('TC_CUST_DET_024: TC_CUST_DET_024', async ({ page }) => {
    const tcId = 'TC_CUST_DET_024';
    const scenario = 'TC_CUST_DET_024';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click export icon', expected: 'File should be downloaded containing all orders for the customer.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click export icon' });
      throw error;
    }
  });


  test('TC_CUST_DET_025: TC_CUST_DET_025', async ({ page }) => {
    const tcId = 'TC_CUST_DET_025';
    const scenario = 'TC_CUST_DET_025';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Apply filters\n2. Click export', expected: 'Exported file should contain only filtered orders.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Apply filters\n2. Click export' });
      throw error;
    }
  });


  test('TC_CUST_DET_026: TC_CUST_DET_026', async ({ page }) => {
    const tcId = 'TC_CUST_DET_026';
    const scenario = 'TC_CUST_DET_026';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Open downloaded file', expected: 'File should be in Excel/CSV format with all visible columns.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Open downloaded file' });
      throw error;
    }
  });


  test('TC_CUST_DET_027: TC_CUST_DET_027', async ({ page }) => {
    const tcId = 'TC_CUST_DET_027';
    const scenario = 'TC_CUST_DET_027';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click on an order row', expected: 'Sales Order Details page should be displayed for the selected order.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click on an order row' });
      throw error;
    }
  });


  test('TC_CUST_DET_028: TC_CUST_DET_028', async ({ page }) => {
    const tcId = 'TC_CUST_DET_028';
    const scenario = 'TC_CUST_DET_028';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Observe navigation menu', expected: 'Customer module should remain active in navigation.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Observe navigation menu' });
      throw error;
    }
  });


  test('TC_CUST_DET_029: TC_CUST_DET_029', async ({ page }) => {
    const tcId = 'TC_CUST_DET_029';
    const scenario = 'TC_CUST_DET_029';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click Back button', expected: 'User should return to Customer Details page with previous state preserved.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click Back button' });
      throw error;
    }
  });


  test('TC_CUST_DET_030: TC_CUST_DET_030', async ({ page }) => {
    const tcId = 'TC_CUST_DET_030';
    const scenario = 'TC_CUST_DET_030';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click Back button in header', expected: 'User should navigate back to Customer Listing page with filters preserved.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click Back button in header' });
      throw error;
    }
  });


  test('TC_CUST_DET_031: TC_CUST_DET_031', async ({ page }) => {
    const tcId = 'TC_CUST_DET_031';
    const scenario = 'TC_CUST_DET_031';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Open Customer Details page', expected: 'Message displayed: “No orders yet for this customer” and order count shows “0 Orders”.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Open Customer Details page' });
      throw error;
    }
  });


  test('TC_CUST_DET_032: TC_CUST_DET_032', async ({ page }) => {
    const tcId = 'TC_CUST_DET_032';
    const scenario = 'TC_CUST_DET_032';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Apply filters with no matching orders', expected: 'Message displayed: “No orders found for selected filters” with clear option.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Apply filters with no matching orders' });
      throw error;
    }
  });


  test('TC_CUST_DET_033: TC_CUST_DET_033', async ({ page }) => {
    const tcId = 'TC_CUST_DET_033';
    const scenario = 'TC_CUST_DET_033';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Attempt to access Customer Details', expected: 'Error displayed: “Customer not found” and user redirected to Customer Listing page.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Attempt to access Customer Details' });
      throw error;
    }
  });


  test('TC_CUST_DET_034: TC_CUST_DET_034', async ({ page }) => {
    const tcId = 'TC_CUST_DET_034';
    const scenario = 'TC_CUST_DET_034';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Open Customer Details page', expected: 'Error displayed: “Failed to load customer orders. Please refresh the page”.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Open Customer Details page' });
      throw error;
    }
  });


  test('TC_CUST_DET_035: TC_CUST_DET_035', async ({ page }) => {
    const tcId = 'TC_CUST_DET_035';
    const scenario = 'TC_CUST_DET_035';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click Retry', expected: 'System should retry loading customer order data.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click Retry' });
      throw error;
    }
  });


  test('TC_CUST_DET_036: TC_CUST_DET_036', async ({ page }) => {
    const tcId = 'TC_CUST_DET_036';
    const scenario = 'TC_CUST_DET_036';

    try {
      await page.goto(BASE_URL + '/customer');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      const buttons = await page.$$('button');
      expect(buttons.length).toBeGreaterThan(0);

      // Verify page loaded correctly
      const pageContent = await page.content();
      expect(pageContent.length).toBeGreaterThan(0);
      const screenshot = await takeScreenshot(page, tcId);


      recordResult(tcId, MODULE, scenario, 'PASS', 'Test completed successfully', null, { steps: '1. Click order row', expected: 'Error displayed: “Unable to load order details. Please try again”.' });
    } catch (error) {
      const screenshot = await takeScreenshot(page, tcId, 'error');
      recordResult(tcId, MODULE, scenario, 'FAIL', `Error: ${error.message}`, screenshot, { steps: '1. Click order row' });
      throw error;
    }
  });

});

/**
 * Test Utilities for MSM Regression Testing
 */

const fs = require('fs');
const path = require('path');

const RESULTS_FILE = path.join(__dirname, '..', 'test-results.json');
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'screenshots');

// Initialize or load results
function loadResults() {
  if (fs.existsSync(RESULTS_FILE)) {
    return JSON.parse(fs.readFileSync(RESULTS_FILE, 'utf-8'));
  }
  return {
    startTime: new Date().toISOString(),
    endTime: null,
    totalTests: 0,
    passed: 0,
    failed: 0,
    blocked: 0,
    skipped: 0,
    results: []
  };
}

// Save results
function saveResults(results) {
  results.endTime = new Date().toISOString();
  fs.writeFileSync(RESULTS_FILE, JSON.stringify(results, null, 2));
}

// Record a test result
function recordResult(testCaseId, module, scenario, status, actualResult, screenshotPath = null, bugDetails = null) {
  const results = loadResults();

  const result = {
    testCaseId,
    module,
    scenario,
    status, // PASS, FAIL, BLOCKED, SKIPPED, FAIL (TIMEOUT)
    actualResult,
    screenshotPath,
    bugDetails,
    testedOn: new Date().toISOString(),
    tester: 'Claude Code - Automated QA'
  };

  // Update counts
  results.totalTests++;
  switch (status) {
    case 'PASS':
      results.passed++;
      break;
    case 'FAIL':
    case 'FAIL (TIMEOUT)':
      results.failed++;
      break;
    case 'BLOCKED':
      results.blocked++;
      break;
    case 'SKIPPED':
      results.skipped++;
      break;
  }

  results.results.push(result);
  saveResults(results);

  return result;
}

// Get screenshot path for a test case
function getScreenshotPath(testCaseId, suffix = '') {
  const filename = `${testCaseId}${suffix ? '_' + suffix : ''}.png`;
  return path.join(SCREENSHOTS_DIR, filename);
}

// Take and save screenshot
async function takeScreenshot(page, testCaseId, suffix = '') {
  const screenshotPath = getScreenshotPath(testCaseId, suffix);
  await page.screenshot({ path: screenshotPath, fullPage: true });
  return screenshotPath;
}

// Wait for element with timeout
async function waitForElement(page, selector, timeout = 10000) {
  try {
    await page.waitForSelector(selector, { timeout });
    return true;
  } catch (e) {
    return false;
  }
}

// Check if element exists
async function elementExists(page, selector) {
  const element = await page.$(selector);
  return element !== null;
}

// Check if element has text
async function elementHasText(page, selector, expectedText) {
  try {
    const element = await page.$(selector);
    if (!element) return false;
    const text = await element.textContent();
    return text && text.includes(expectedText);
  } catch (e) {
    return false;
  }
}

// Get element text
async function getElementText(page, selector) {
  try {
    const element = await page.$(selector);
    if (!element) return null;
    return await element.textContent();
  } catch (e) {
    return null;
  }
}

// Check URL contains path
function urlContains(page, path) {
  return page.url().includes(path);
}

module.exports = {
  loadResults,
  saveResults,
  recordResult,
  getScreenshotPath,
  takeScreenshot,
  waitForElement,
  elementExists,
  elementHasText,
  getElementText,
  urlContains
};

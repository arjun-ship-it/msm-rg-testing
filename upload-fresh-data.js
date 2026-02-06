/**
 * Upload Fresh Data Script
 * Uses Playwright to upload data files through the MSM UI
 */

const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const AUTH_FILE = path.join(__dirname, 'auth-state.json');
const BASE_URL = 'https://msm-qa.web.app';
const DATA_DIR = 'C:\\Users\\arjun\\Downloads\\MSMAIHistoricalData_6Yeasrs';

const DATA_FILES = [
  { file: 'auraoqryProductsProductGroups.xlsx', type: 'product_data' },
  { file: 'auraoqryPastInventoryDtl_6yrs.xlsx', type: 'inventory' },
  { file: 'auraoqrySalesOrderHdrDtl_6yrs.xlsx', type: 'sales_orders' },
  { file: 'auraoqryPOHdrDtl_6yrs.xlsx', type: 'purchase_orders' },
  { file: 'auraoQuoteHdrDtl_6yrs.xlsx', type: 'quote_history' },
];

async function uploadData() {
  console.log('');
  console.log('='.repeat(60));
  console.log('MSM QA - Fresh Data Upload');
  console.log('='.repeat(60));
  console.log('');

  if (!fs.existsSync(AUTH_FILE)) {
    console.error('Auth state not found. Run authentication first.');
    process.exit(1);
  }

  const browser = await chromium.launch({
    headless: false,
    channel: 'chrome',
    slowMo: 100
  });

  const context = await browser.newContext({
    storageState: AUTH_FILE,
    viewport: null
  });
  context.setDefaultTimeout(120000);

  const page = await context.newPage();

  try {
    // Navigate to Data Upload page
    console.log('Navigating to Data Upload page...');
    await page.goto(`${BASE_URL}/upload`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    // Take screenshot
    await page.screenshot({ path: path.join(__dirname, 'screenshots', 'upload-page.png'), fullPage: true });
    console.log('Screenshot saved: upload-page.png');

    // Check current URL
    console.log('Current URL:', page.url());

    // Look for upload button or area
    const pageContent = await page.content();
    console.log('Page loaded. Looking for upload elements...');

    // Try to find file input or upload button
    const fileInput = await page.$('input[type="file"]');
    const uploadButton = await page.$('button:has-text("Upload"), button:has-text("Browse"), [class*="upload"]');

    if (fileInput) {
      console.log('File input found');
    }
    if (uploadButton) {
      console.log('Upload button found');
    }

    console.log('');
    console.log('Manual step required:');
    console.log('The browser window is open. Please upload the data files manually.');
    console.log('');
    console.log('Data files location:', DATA_DIR);
    console.log('');
    console.log('Files to upload:');
    DATA_FILES.forEach((f, i) => {
      console.log(`  ${i + 1}. ${f.file} (${f.type})`);
    });
    console.log('');

    // Wait for user to complete uploads
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    await new Promise((resolve) => {
      rl.question('Press ENTER when all uploads are complete... ', () => {
        rl.close();
        resolve();
      });
    });

    // Take final screenshot
    await page.screenshot({ path: path.join(__dirname, 'screenshots', 'upload-complete.png'), fullPage: true });
    console.log('Screenshot saved: upload-complete.png');

    console.log('');
    console.log('Upload session complete.');

  } catch (error) {
    console.error('Error:', error.message);
    await page.screenshot({ path: path.join(__dirname, 'screenshots', 'upload-error.png'), fullPage: true });
  } finally {
    await browser.close();
  }
}

uploadData().catch(console.error);

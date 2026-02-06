/**
 * Automated Data Upload Script
 * Uses Playwright to upload data files through the MSM UI
 */

const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const AUTH_FILE = path.join(__dirname, 'auth-state.json');
const BASE_URL = 'https://msm-qa.web.app';
const DATA_DIR = 'C:\\Users\\arjun\\Downloads\\MSMAIHistoricalData_6Yeasrs';

// Files with their expected data types
const DATA_FILES = [
  { file: 'auraoqryProductsProductGroups.xlsx', type: 'Products' },
  { file: 'auraoqryPastInventoryDtl_6yrs.xlsx', type: 'Inventory' },
  { file: 'auraoqrySalesOrderHdrDtl_6yrs.xlsx', type: 'Sales' },
  { file: 'auraoqryPOHdrDtl_6yrs.xlsx', type: 'Purchase' },
  { file: 'auraoQuoteHdrDtl_6yrs.xlsx', type: 'Quote' },
];

async function waitForNoOverlay(page, timeout = 30000) {
  try {
    await page.waitForFunction(() => {
      const overlay = document.querySelector('[class*="overlay"]');
      return !overlay || overlay.style.display === 'none' || getComputedStyle(overlay).display === 'none';
    }, { timeout });
  } catch (e) {
    // Overlay check timeout, continue anyway
  }
}

async function uploadData() {
  console.log('');
  console.log('='.repeat(60));
  console.log('MSM QA - Automated Data Upload');
  console.log('='.repeat(60));
  console.log('');

  if (!fs.existsSync(AUTH_FILE)) {
    console.error('Auth state not found. Run authentication first.');
    process.exit(1);
  }

  const browser = await chromium.launch({
    headless: false,
    channel: 'chrome',
    slowMo: 150
  });

  const context = await browser.newContext({
    storageState: AUTH_FILE,
    viewport: null
  });
  context.setDefaultTimeout(60000);

  const page = await context.newPage();

  try {
    for (let i = 0; i < DATA_FILES.length; i++) {
      const { file: fileName, type: dataType } = DATA_FILES[i];
      const filePath = path.join(DATA_DIR, fileName);

      console.log(`\n[${i + 1}/${DATA_FILES.length}] Uploading: ${fileName} (Type: ${dataType})`);

      if (!fs.existsSync(filePath)) {
        console.error(`  File not found: ${filePath}`);
        continue;
      }

      // Navigate to upload page fresh each time
      await page.goto(`${BASE_URL}/upload`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000);

      // Wait for any overlay to clear
      await waitForNoOverlay(page);

      // Click "Upload Data" button to open modal
      console.log('  Opening upload modal...');
      await page.click('button:has-text("Upload Data")');
      await page.waitForTimeout(2000);

      // Find and set file input
      console.log('  Selecting file...');
      const fileInput = await page.$('input[type="file"]');
      if (!fileInput) {
        console.log('  File input not found.');
        await page.keyboard.press('Escape');
        continue;
      }

      await fileInput.setInputFiles(filePath);
      await page.waitForTimeout(2000);

      // Take screenshot after file selection
      await page.screenshot({
        path: path.join(__dirname, 'screenshots', `upload-file-selected-${i + 1}.png`),
        fullPage: true
      });

      // Click the "Select Type" dropdown
      console.log(`  Selecting type: ${dataType}...`);

      // Find and click the select dropdown within the file row
      // The dropdown shows "Select Type" and has a chevron
      try {
        // Click on the dropdown button that contains "Select Type"
        await page.click('text="Select Type"', { force: true });
        await page.waitForTimeout(1000);

        // Take screenshot of dropdown
        await page.screenshot({
          path: path.join(__dirname, 'screenshots', `upload-dropdown-${i + 1}.png`),
          fullPage: true
        });

        // Find and click the matching option
        // Try different selectors for the dropdown option
        const optionSelectors = [
          `text="${dataType}"`,
          `li:has-text("${dataType}")`,
          `[role="option"]:has-text("${dataType}")`,
          `div[class*="option"]:has-text("${dataType}")`,
          `span:has-text("${dataType}")`
        ];

        let clicked = false;
        for (const selector of optionSelectors) {
          try {
            const option = await page.$(selector);
            if (option) {
              await option.click({ force: true });
              clicked = true;
              console.log(`    Selected with: ${selector}`);
              break;
            }
          } catch (e) {
            // Try next selector
          }
        }

        if (!clicked) {
          console.log('    Could not find option, trying keyboard navigation...');
          // Try keyboard navigation
          await page.keyboard.press('ArrowDown');
          await page.waitForTimeout(200);
          await page.keyboard.press('Enter');
        }

        await page.waitForTimeout(1000);

      } catch (e) {
        console.log(`  Type selection error: ${e.message}`);
      }

      // Take screenshot before clicking upload
      await page.screenshot({
        path: path.join(__dirname, 'screenshots', `upload-ready-${i + 1}.png`),
        fullPage: true
      });

      // Click the Upload button with force
      console.log('  Clicking Upload button...');
      try {
        await page.click('button:has-text("Upload"):not(:has-text("Upload Data")):not(:has-text("Cancel"))', { force: true });
      } catch (e) {
        // Try evaluating click via JavaScript
        await page.evaluate(() => {
          const buttons = document.querySelectorAll('button');
          for (const btn of buttons) {
            if (btn.textContent.trim() === 'Upload' && !btn.textContent.includes('Data')) {
              btn.click();
              break;
            }
          }
        });
      }

      // Wait for upload processing
      const fileSize = fs.statSync(filePath).size;
      const baseWait = 30000; // 30 seconds minimum
      const sizeBasedWait = Math.ceil(fileSize / 20000) * 1000; // ~1s per 20KB
      const waitTime = Math.max(baseWait, sizeBasedWait);

      console.log(`  Processing (${(fileSize / 1024 / 1024).toFixed(2)} MB)...`);
      console.log(`  Waiting ${waitTime / 1000}s for completion...`);

      // Wait for upload to complete
      await page.waitForTimeout(waitTime);

      // Check if modal closed (upload success)
      const modalStillOpen = await page.$('text="Upload Files"');
      if (modalStillOpen) {
        console.log('  Modal still open, waiting more...');
        await page.waitForTimeout(30000);
      }

      // Take screenshot after upload
      await page.screenshot({
        path: path.join(__dirname, 'screenshots', `upload-after-${i + 1}.png`),
        fullPage: true
      });

      // Close modal if still open
      await page.keyboard.press('Escape');
      await page.waitForTimeout(2000);

      console.log(`  Done: ${fileName}`);
    }

    console.log('\n' + '='.repeat(60));
    console.log('All uploads completed!');
    console.log('='.repeat(60));

    // Navigate to upload page to verify results
    await page.goto(`${BASE_URL}/upload`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    // Take final screenshot showing upload history
    await page.screenshot({
      path: path.join(__dirname, 'screenshots', 'upload-final-results.png'),
      fullPage: true
    });

    console.log('\nFinal screenshot saved. Check upload history in the app.');

  } catch (error) {
    console.error('Error:', error.message);
    await page.screenshot({
      path: path.join(__dirname, 'screenshots', 'upload-error.png'),
      fullPage: true
    });
  } finally {
    await browser.close();
  }
}

uploadData().catch(console.error);

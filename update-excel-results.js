/**
 * Update Original Excel Test Design Files with Actual Results
 * Updates the "Actual Result" column in both Sprint 1 and Sprint 2 Excel files
 */

const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const INDIVIDUAL_DIR = path.join(__dirname, 'test-results', 'individual');
const SPRINT1_FILE = path.join(__dirname, 'MSM_Sprint 1_Test_Design.xlsx');
const SPRINT2_FILE = path.join(__dirname, 'MSM_Sprint 2_Test_Design.xlsx');

// Load all test results into a map
function loadTestResults() {
  const results = new Map();
  const files = fs.readdirSync(INDIVIDUAL_DIR).filter(f => f.endsWith('.json'));

  for (const file of files) {
    try {
      const content = fs.readFileSync(path.join(INDIVIDUAL_DIR, file), 'utf8');
      const result = JSON.parse(content);
      if (result.tcId) {
        results.set(result.tcId, result);
      }
    } catch (e) {
      // Skip invalid files
    }
  }

  console.log(`Loaded ${results.size} test results`);
  return results;
}

function updateExcelFile(filePath, results) {
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return 0;
  }

  console.log(`\nProcessing: ${path.basename(filePath)}`);

  const workbook = XLSX.readFile(filePath);
  let totalUpdated = 0;

  for (const sheetName of workbook.SheetNames) {
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    if (data.length < 2) continue;

    // Find column indices
    const headers = data[0];
    let tcIdCol = -1;
    let actualResultCol = -1;
    let statusCol = -1;

    for (let i = 0; i < headers.length; i++) {
      const header = (headers[i] || '').toString().toLowerCase().trim();
      if (header.includes('test case id') || header.includes('tc id') || header === 'tc_id' || header === 'testcaseid') {
        tcIdCol = i;
      }
      if (header.includes('actual result') || header === 'actualresult' || header === 'actual_result') {
        actualResultCol = i;
      }
      if (header === 'status' || header === 'test status' || header === 'result') {
        statusCol = i;
      }
    }

    // If no actual result column, try to add one
    if (tcIdCol === -1) {
      console.log(`  ${sheetName}: No TC ID column found, skipping`);
      continue;
    }

    // Find or create Actual Result column
    if (actualResultCol === -1) {
      // Add "Actual Result" column after the last column
      actualResultCol = headers.length;
      headers[actualResultCol] = 'Actual Result';
      data[0] = headers;
    }

    // Find or create Status column
    if (statusCol === -1) {
      statusCol = headers.length;
      headers[statusCol] = 'Status';
      data[0] = headers;
    }

    let sheetUpdated = 0;

    // Update each row
    for (let rowIdx = 1; rowIdx < data.length; rowIdx++) {
      const row = data[rowIdx];
      if (!row) continue;

      const tcId = (row[tcIdCol] || '').toString().trim();
      if (!tcId) continue;

      const result = results.get(tcId);
      if (result) {
        // Ensure row has enough columns
        while (row.length <= Math.max(actualResultCol, statusCol)) {
          row.push('');
        }

        // Update Actual Result
        if (result.status === 'PASS') {
          row[actualResultCol] = result.notes || 'Test passed successfully';
          row[statusCol] = 'PASS';
        } else {
          row[actualResultCol] = result.notes || 'Test failed';
          row[statusCol] = 'FAIL';
        }

        data[rowIdx] = row;
        sheetUpdated++;
      }
    }

    if (sheetUpdated > 0) {
      // Convert back to sheet
      const newSheet = XLSX.utils.aoa_to_sheet(data);
      workbook.Sheets[sheetName] = newSheet;
      console.log(`  ${sheetName}: Updated ${sheetUpdated} test cases`);
      totalUpdated += sheetUpdated;
    } else {
      console.log(`  ${sheetName}: No matching test cases found`);
    }
  }

  // Save the updated workbook
  if (totalUpdated > 0) {
    // Create backup
    const backupPath = filePath.replace('.xlsx', '_backup.xlsx');
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(filePath, backupPath);
      console.log(`  Backup created: ${path.basename(backupPath)}`);
    }

    XLSX.writeFile(workbook, filePath);
    console.log(`  Saved: ${totalUpdated} total updates`);
  }

  return totalUpdated;
}

async function main() {
  console.log('');
  console.log('='.repeat(60));
  console.log('Update Excel Test Design Files with Actual Results');
  console.log('='.repeat(60));
  console.log('');

  const results = loadTestResults();

  let total = 0;
  total += updateExcelFile(SPRINT1_FILE, results);
  total += updateExcelFile(SPRINT2_FILE, results);

  console.log('');
  console.log('='.repeat(60));
  console.log(`Total test cases updated: ${total}`);
  console.log('='.repeat(60));
}

main().catch(console.error);

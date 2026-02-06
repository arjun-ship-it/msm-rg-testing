/**
 * Generate Test Data Excel Files
 * Creates test data with current month and last month dates
 * for testing scenarios that require recent data
 */

const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const SOURCE_DIR = 'C:\\Users\\arjun\\Downloads\\MSMAIHistoricalData_6Yeasrs';
const OUTPUT_DIR = path.join(__dirname, 'test-data');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Get current and last month dates
const now = new Date();
const currentYear = now.getFullYear();
const currentMonth = now.getMonth(); // 0-indexed

function getRandomDate(year, month) {
  const day = Math.floor(Math.random() * 28) + 1;
  return new Date(year, month, day);
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatExcelDate(date) {
  // Excel date serial number (days since 1900-01-01)
  const excelEpoch = new Date(1899, 11, 30);
  const days = Math.floor((date - excelEpoch) / (24 * 60 * 60 * 1000));
  return days;
}

async function analyzeAndGenerateTestData() {
  console.log('');
  console.log('='.repeat(60));
  console.log('MSM Test Data Generator');
  console.log('='.repeat(60));
  console.log('');
  console.log(`Current Date: ${formatDate(now)}`);
  console.log(`Output Directory: ${OUTPUT_DIR}`);
  console.log('');

  const files = [
    { file: 'auraoqryPastInventoryDtl_6yrs.xlsx', type: 'inventory' },
    { file: 'auraoqrySalesOrderHdrDtl_6yrs.xlsx', type: 'sales' },
    { file: 'auraoqryPOHdrDtl_6yrs.xlsx', type: 'purchase' },
    { file: 'auraoQuoteHdrDtl_6yrs.xlsx', type: 'quote' },
  ];

  for (const { file, type } of files) {
    const filePath = path.join(SOURCE_DIR, file);

    if (!fs.existsSync(filePath)) {
      console.log(`SKIP: ${file} not found`);
      continue;
    }

    console.log(`Processing: ${file}`);

    try {
      // Read the source file
      const workbook = XLSX.readFile(filePath, { cellDates: true });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      if (data.length < 2) {
        console.log(`  SKIP: No data rows found`);
        continue;
      }

      const headers = data[0];
      console.log(`  Columns: ${headers.length}`);
      console.log(`  Total rows: ${data.length - 1}`);

      // Find date columns
      const dateColumns = [];
      headers.forEach((header, index) => {
        const headerLower = (header || '').toString().toLowerCase();
        if (headerLower.includes('date') || headerLower.includes('dt') ||
            headerLower.includes('time') || headerLower.includes('created') ||
            headerLower.includes('updated') || headerLower.includes('orddate') ||
            headerLower.includes('shipdate') || headerLower.includes('invdate')) {
          dateColumns.push({ index, name: header });
        }
      });

      console.log(`  Date columns found: ${dateColumns.map(d => d.name).join(', ')}`);

      // Sample a few rows from the source data
      const sampleRows = data.slice(1, Math.min(51, data.length));

      // Generate test data with current/last month dates
      const testData = [headers];

      // Generate 20 rows for current month
      for (let i = 0; i < 20; i++) {
        const sourceRow = sampleRows[i % sampleRows.length];
        const newRow = [...sourceRow];

        // Update date columns to current month
        for (const { index } of dateColumns) {
          if (newRow[index]) {
            newRow[index] = getRandomDate(currentYear, currentMonth);
          }
        }

        // Modify some unique identifiers to avoid duplicates
        if (type === 'sales' || type === 'purchase' || type === 'quote') {
          // Update order/quote numbers
          for (let j = 0; j < headers.length; j++) {
            const headerLower = (headers[j] || '').toString().toLowerCase();
            if (headerLower.includes('orderno') || headerLower.includes('ordernum') ||
                headerLower.includes('quoteno') || headerLower.includes('pono')) {
              if (typeof newRow[j] === 'string' || typeof newRow[j] === 'number') {
                newRow[j] = `TEST-${currentYear}${String(currentMonth + 1).padStart(2, '0')}-${String(i + 1).padStart(4, '0')}`;
              }
            }
          }
        }

        testData.push(newRow);
      }

      // Generate 15 rows for last month
      const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

      for (let i = 0; i < 15; i++) {
        const sourceRow = sampleRows[(i + 20) % sampleRows.length];
        const newRow = [...sourceRow];

        // Update date columns to last month
        for (const { index } of dateColumns) {
          if (newRow[index]) {
            newRow[index] = getRandomDate(lastMonthYear, lastMonth);
          }
        }

        // Modify unique identifiers
        if (type === 'sales' || type === 'purchase' || type === 'quote') {
          for (let j = 0; j < headers.length; j++) {
            const headerLower = (headers[j] || '').toString().toLowerCase();
            if (headerLower.includes('orderno') || headerLower.includes('ordernum') ||
                headerLower.includes('quoteno') || headerLower.includes('pono')) {
              if (typeof newRow[j] === 'string' || typeof newRow[j] === 'number') {
                newRow[j] = `TEST-${lastMonthYear}${String(lastMonth + 1).padStart(2, '0')}-${String(i + 1).padStart(4, '0')}`;
              }
            }
          }
        }

        testData.push(newRow);
      }

      // Create output workbook
      const outputWB = XLSX.utils.book_new();
      const outputWS = XLSX.utils.aoa_to_sheet(testData);
      XLSX.utils.book_append_sheet(outputWB, outputWS, sheetName);

      const outputFileName = `test_${type}_${formatDate(now).replace(/-/g, '')}.xlsx`;
      const outputPath = path.join(OUTPUT_DIR, outputFileName);

      XLSX.writeFile(outputWB, outputPath);

      console.log(`  Created: ${outputFileName} (${testData.length - 1} rows)`);
      console.log(`    - Current month rows: 20`);
      console.log(`    - Last month rows: 15`);
      console.log('');

    } catch (error) {
      console.log(`  ERROR: ${error.message}`);
      console.log('');
    }
  }

  console.log('='.repeat(60));
  console.log('Test data generation complete!');
  console.log('='.repeat(60));
  console.log('');
  console.log(`Files saved to: ${OUTPUT_DIR}`);
  console.log('');
  console.log('You can upload these files to test date-specific features.');
}

analyzeAndGenerateTestData().catch(console.error);

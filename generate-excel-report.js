/**
 * Excel Report Generator for MSM Regression Testing
 * Generates test-report.xlsx with conditional formatting and summary
 */

const ExcelJS = require('exceljs');
const fs = require('fs');
const path = require('path');

const RESULTS_FILE = path.join(__dirname, 'test-results.json');
const TEST_CASES_FILE = path.join(__dirname, 'all_test_cases.json');
const REPORT_FILE = path.join(__dirname, 'test-report.xlsx');

async function generateReport() {
  console.log('Generating Excel Report...');

  // Load test results
  let results = { results: [] };
  if (fs.existsSync(RESULTS_FILE)) {
    results = JSON.parse(fs.readFileSync(RESULTS_FILE, 'utf-8'));
  }

  // Load all test cases
  let allTestCases = {};
  if (fs.existsSync(TEST_CASES_FILE)) {
    allTestCases = JSON.parse(fs.readFileSync(TEST_CASES_FILE, 'utf-8'));
  }

  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Claude Code - Automated QA';
  workbook.created = new Date();

  // ============ SUMMARY SHEET ============
  const summarySheet = workbook.addWorksheet('Summary', {
    properties: { tabColor: { argb: '4472C4' } }
  });

  // Summary header
  summarySheet.mergeCells('A1:F1');
  summarySheet.getCell('A1').value = 'MSM Regression Test Report - Summary';
  summarySheet.getCell('A1').font = { bold: true, size: 16, color: { argb: 'FFFFFF' } };
  summarySheet.getCell('A1').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '4472C4' } };
  summarySheet.getCell('A1').alignment = { horizontal: 'center' };

  // Test execution info
  summarySheet.getCell('A3').value = 'Test Execution Information';
  summarySheet.getCell('A3').font = { bold: true, size: 12 };

  summarySheet.getCell('A4').value = 'Environment:';
  summarySheet.getCell('B4').value = 'QA Server (GCP Cloud Run)';
  summarySheet.getCell('A5').value = 'Test Date:';
  summarySheet.getCell('B5').value = new Date().toISOString().split('T')[0];
  summarySheet.getCell('A6').value = 'Tester:';
  summarySheet.getCell('B6').value = 'Claude Code - Automated QA';

  // Calculate statistics
  const stats = {
    total: results.totalTests || 0,
    passed: results.passed || 0,
    failed: results.failed || 0,
    blocked: results.blocked || 0,
    skipped: results.skipped || 0
  };

  const passRate = stats.total > 0 ? ((stats.passed / stats.total) * 100).toFixed(1) : 0;

  // Statistics table
  summarySheet.getCell('A8').value = 'Test Execution Statistics';
  summarySheet.getCell('A8').font = { bold: true, size: 12 };

  const statsStartRow = 9;
  const statsData = [
    ['Metric', 'Count', 'Percentage'],
    ['Total Test Cases', stats.total, '100%'],
    ['Passed', stats.passed, `${passRate}%`],
    ['Failed', stats.failed, `${stats.total > 0 ? ((stats.failed / stats.total) * 100).toFixed(1) : 0}%`],
    ['Blocked', stats.blocked, `${stats.total > 0 ? ((stats.blocked / stats.total) * 100).toFixed(1) : 0}%`],
    ['Skipped', stats.skipped, `${stats.total > 0 ? ((stats.skipped / stats.total) * 100).toFixed(1) : 0}%`]
  ];

  statsData.forEach((row, index) => {
    const rowNum = statsStartRow + index;
    summarySheet.getCell(`A${rowNum}`).value = row[0];
    summarySheet.getCell(`B${rowNum}`).value = row[1];
    summarySheet.getCell(`C${rowNum}`).value = row[2];

    if (index === 0) {
      // Header row
      ['A', 'B', 'C'].forEach(col => {
        summarySheet.getCell(`${col}${rowNum}`).font = { bold: true };
        summarySheet.getCell(`${col}${rowNum}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'D9E1F2' } };
      });
    } else if (row[0] === 'Passed') {
      summarySheet.getCell(`A${rowNum}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'C6EFCE' } };
    } else if (row[0] === 'Failed') {
      summarySheet.getCell(`A${rowNum}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC7CE' } };
    } else if (row[0] === 'Blocked') {
      summarySheet.getCell(`A${rowNum}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEB9C' } };
    } else if (row[0] === 'Skipped') {
      summarySheet.getCell(`A${rowNum}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'D9D9D9' } };
    }
  });

  // Overall verdict
  summarySheet.getCell('A17').value = 'Overall Verdict:';
  summarySheet.getCell('A17').font = { bold: true, size: 12 };
  const verdict = stats.failed > 0 ? 'FAIL' : (stats.passed > 0 ? 'PASS' : 'PENDING');
  summarySheet.getCell('B17').value = verdict;
  summarySheet.getCell('B17').font = { bold: true, size: 12, color: { argb: verdict === 'PASS' ? '006100' : (verdict === 'FAIL' ? '9C0006' : '000000') } };

  // Bugs found
  const bugs = results.results.filter(r => r.bugDetails);
  summarySheet.getCell('A19').value = 'Bugs Found:';
  summarySheet.getCell('A19').font = { bold: true, size: 12 };
  summarySheet.getCell('B19').value = bugs.length;

  if (bugs.length > 0) {
    summarySheet.getCell('A20').value = 'Bug List';
    summarySheet.getCell('A20').font = { bold: true };

    bugs.forEach((bug, index) => {
      summarySheet.getCell(`A${21 + index}`).value = `${bug.testCaseId}: ${bug.bugDetails.description || 'No description'} (${bug.bugDetails.severity || 'Unknown'})`;
    });
  }

  // Set column widths for summary
  summarySheet.getColumn('A').width = 25;
  summarySheet.getColumn('B').width = 40;
  summarySheet.getColumn('C').width = 15;

  // ============ DETAILED RESULTS SHEET ============
  const detailSheet = workbook.addWorksheet('Test Results', {
    properties: { tabColor: { argb: '70AD47' } }
  });

  // Headers
  const headers = [
    'TC ID', 'Module', 'Test Case Title', 'Priority', 'Test Type',
    'Preconditions', 'Test Steps', 'Expected Result', 'Actual Result',
    'Status', 'Severity', 'Bug Description', 'Tested On', 'Tester'
  ];

  const headerRow = detailSheet.addRow(headers);
  headerRow.font = { bold: true, color: { argb: 'FFFFFF' } };
  headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '4472C4' } };
  headerRow.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };

  // Add test results
  results.results.forEach(result => {
    const row = detailSheet.addRow([
      result.testCaseId,
      result.module,
      result.scenario,
      'High', // Default priority
      'Functional', // Default type
      '', // Preconditions from original test case
      '', // Test steps from original test case
      '', // Expected result from original test case
      result.actualResult,
      result.status,
      result.bugDetails?.severity || '',
      result.bugDetails?.description || '',
      result.testedOn,
      result.tester
    ]);

    // Apply conditional formatting based on status
    const statusCell = row.getCell(10);
    switch (result.status) {
      case 'PASS':
        statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'C6EFCE' } };
        statusCell.font = { color: { argb: '006100' } };
        break;
      case 'FAIL':
      case 'FAIL (TIMEOUT)':
        statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC7CE' } };
        statusCell.font = { color: { argb: '9C0006' } };
        break;
      case 'BLOCKED':
        statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEB9C' } };
        statusCell.font = { color: { argb: '9C5700' } };
        break;
      case 'SKIPPED':
        statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'D9D9D9' } };
        break;
    }
  });

  // Set column widths
  const columnWidths = [15, 20, 40, 10, 12, 30, 40, 40, 50, 12, 10, 40, 20, 25];
  columnWidths.forEach((width, index) => {
    detailSheet.getColumn(index + 1).width = width;
  });

  // Add auto-filter
  detailSheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: results.results.length + 1, column: headers.length }
  };

  // ============ MODULE-WISE SHEETS ============
  // Group results by module
  const moduleResults = {};
  results.results.forEach(result => {
    if (!moduleResults[result.module]) {
      moduleResults[result.module] = [];
    }
    moduleResults[result.module].push(result);
  });

  // Create sheet for each module
  Object.keys(moduleResults).forEach(moduleName => {
    const moduleSheet = workbook.addWorksheet(moduleName.substring(0, 31), {
      properties: { tabColor: { argb: '70AD47' } }
    });

    const moduleHeaders = ['TC ID', 'Scenario', 'Status', 'Actual Result', 'Tested On'];
    const moduleHeaderRow = moduleSheet.addRow(moduleHeaders);
    moduleHeaderRow.font = { bold: true, color: { argb: 'FFFFFF' } };
    moduleHeaderRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '70AD47' } };

    moduleResults[moduleName].forEach(result => {
      const row = moduleSheet.addRow([
        result.testCaseId,
        result.scenario,
        result.status,
        result.actualResult,
        result.testedOn
      ]);

      const statusCell = row.getCell(3);
      switch (result.status) {
        case 'PASS':
          statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'C6EFCE' } };
          break;
        case 'FAIL':
        case 'FAIL (TIMEOUT)':
          statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC7CE' } };
          break;
        case 'BLOCKED':
          statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEB9C' } };
          break;
        case 'SKIPPED':
          statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'D9D9D9' } };
          break;
      }
    });

    moduleSheet.getColumn(1).width = 20;
    moduleSheet.getColumn(2).width = 50;
    moduleSheet.getColumn(3).width = 12;
    moduleSheet.getColumn(4).width = 60;
    moduleSheet.getColumn(5).width = 20;
  });

  // Save workbook
  await workbook.xlsx.writeFile(REPORT_FILE);
  console.log(`Report generated: ${REPORT_FILE}`);
  console.log(`Total tests: ${stats.total}`);
  console.log(`Passed: ${stats.passed} (${passRate}%)`);
  console.log(`Failed: ${stats.failed}`);
  console.log(`Blocked: ${stats.blocked}`);
  console.log(`Skipped: ${stats.skipped}`);
}

generateReport().catch(console.error);

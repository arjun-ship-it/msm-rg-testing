/**
 * Generate Final Comprehensive Test Report
 * Creates Excel report from individual test results
 */

const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const INDIVIDUAL_DIR = path.join(__dirname, 'test-results', 'individual');
const OUTPUT_FILE = path.join(__dirname, 'MSM_Test_Report_Complete.xlsx');

async function generateReport() {
  console.log('');
  console.log('='.repeat(60));
  console.log('MSM Test Report Generator');
  console.log('='.repeat(60));
  console.log('');

  // Read all individual result files
  const files = fs.readdirSync(INDIVIDUAL_DIR).filter(f => f.endsWith('.json'));
  console.log(`Found ${files.length} test result files`);

  const results = [];
  const moduleStats = {};

  for (const file of files) {
    try {
      const content = fs.readFileSync(path.join(INDIVIDUAL_DIR, file), 'utf8');
      const result = JSON.parse(content);
      results.push(result);

      // Track module stats
      const module = result.module || 'Unknown';
      if (!moduleStats[module]) {
        moduleStats[module] = { passed: 0, failed: 0, total: 0 };
      }
      moduleStats[module].total++;
      if (result.status === 'PASS') {
        moduleStats[module].passed++;
      } else {
        moduleStats[module].failed++;
      }
    } catch (e) {
      console.log(`Error parsing ${file}: ${e.message}`);
    }
  }

  console.log(`Parsed ${results.length} results`);

  // Sort by module and test ID
  results.sort((a, b) => {
    if (a.module !== b.module) return a.module.localeCompare(b.module);
    return (a.tcId || '').localeCompare(b.tcId || '');
  });

  // Create workbook
  const wb = XLSX.utils.book_new();

  // Summary sheet
  const summaryData = [
    ['MSM Regression Test Report'],
    ['Generated', new Date().toISOString()],
    [''],
    ['Overall Summary'],
    ['Total Tests', results.length],
    ['Passed', results.filter(r => r.status === 'PASS').length],
    ['Failed', results.filter(r => r.status === 'FAIL').length],
    ['Pass Rate', `${((results.filter(r => r.status === 'PASS').length / results.length) * 100).toFixed(1)}%`],
    [''],
    ['Module Summary'],
    ['Module', 'Total', 'Passed', 'Failed', 'Pass Rate']
  ];

  Object.keys(moduleStats).sort().forEach(module => {
    const stats = moduleStats[module];
    const passRate = ((stats.passed / stats.total) * 100).toFixed(1);
    summaryData.push([module, stats.total, stats.passed, stats.failed, `${passRate}%`]);
  });

  const summaryWS = XLSX.utils.aoa_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(wb, summaryWS, 'Summary');

  // Detailed results sheet
  const detailHeaders = ['Test Case ID', 'Module', 'Scenario', 'Status', 'Notes', 'Timestamp'];
  const detailData = [detailHeaders];

  results.forEach(r => {
    detailData.push([
      r.tcId || '',
      r.module || '',
      (r.scenario || '').substring(0, 200),
      r.status || '',
      (r.notes || '').substring(0, 300),
      r.timestamp || ''
    ]);
  });

  const detailWS = XLSX.utils.aoa_to_sheet(detailData);

  // Set column widths
  detailWS['!cols'] = [
    { wch: 20 },  // Test Case ID
    { wch: 30 },  // Module
    { wch: 60 },  // Scenario
    { wch: 10 },  // Status
    { wch: 50 },  // Notes
    { wch: 25 }   // Timestamp
  ];

  XLSX.utils.book_append_sheet(wb, detailWS, 'All Test Results');

  // Failed tests sheet
  const failedResults = results.filter(r => r.status === 'FAIL');
  if (failedResults.length > 0) {
    const failedData = [detailHeaders];
    failedResults.forEach(r => {
      failedData.push([
        r.tcId || '',
        r.module || '',
        (r.scenario || '').substring(0, 200),
        r.status || '',
        (r.notes || '').substring(0, 300),
        r.timestamp || ''
      ]);
    });
    const failedWS = XLSX.utils.aoa_to_sheet(failedData);
    XLSX.utils.book_append_sheet(wb, failedWS, 'Failed Tests');
  }

  // Module-wise sheets
  const modules = [...new Set(results.map(r => r.module))].sort();
  modules.forEach(module => {
    const moduleResults = results.filter(r => r.module === module);
    const moduleData = [['Test Case ID', 'Scenario', 'Status', 'Notes']];

    moduleResults.forEach(r => {
      moduleData.push([
        r.tcId || '',
        (r.scenario || '').substring(0, 150),
        r.status || '',
        (r.notes || '').substring(0, 200)
      ]);
    });

    const moduleWS = XLSX.utils.aoa_to_sheet(moduleData);
    // Truncate sheet name to 31 chars (Excel limit)
    const sheetName = module.substring(0, 31).replace(/[\\\/\*\?\[\]:]/g, '_');
    XLSX.utils.book_append_sheet(wb, moduleWS, sheetName);
  });

  // Write file
  XLSX.writeFile(wb, OUTPUT_FILE);

  console.log('');
  console.log('='.repeat(60));
  console.log('Report Generated Successfully!');
  console.log('='.repeat(60));
  console.log('');
  console.log(`Output: ${OUTPUT_FILE}`);
  console.log('');
  console.log('Summary:');
  console.log(`  Total Tests: ${results.length}`);
  console.log(`  Passed: ${results.filter(r => r.status === 'PASS').length}`);
  console.log(`  Failed: ${results.filter(r => r.status === 'FAIL').length}`);
  console.log(`  Pass Rate: ${((results.filter(r => r.status === 'PASS').length / results.length) * 100).toFixed(1)}%`);
  console.log('');
  console.log('Module Breakdown:');
  Object.keys(moduleStats).sort().forEach(module => {
    const stats = moduleStats[module];
    console.log(`  ${module}: ${stats.passed}/${stats.total} passed`);
  });
}

generateReport().catch(console.error);

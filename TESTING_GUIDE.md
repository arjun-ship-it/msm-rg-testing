# MSM Regression Testing - Complete Execution Guide

This document describes the end-to-end process for executing regression tests for the MSM QA application. Use this as a reference to understand and execute the complete testing workflow.

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Prerequisites](#prerequisites)
3. [Project Structure](#project-structure)
4. [End-to-End Testing Workflow](#end-to-end-testing-workflow)
5. [Step-by-Step Execution](#step-by-step-execution)
6. [Test Reports](#test-reports)
7. [Troubleshooting](#troubleshooting)

---

## Project Overview

| Item | Details |
|------|---------|
| **Application** | MSM (Mid-South Metals) Inventory Management System |
| **QA URL** | https://msm-qa.web.app |
| **Backend API** | https://qa-inventory-service-351869598296.us-central1.run.app |
| **Test Framework** | Playwright |
| **Total Test Cases** | 828 (from Excel test design files) |
| **Modules Covered** | 22 modules |
| **Authentication** | Microsoft SSO (Azure AD) |

---

## Prerequisites

### 1. Node.js & npm
```bash
node --version  # Should be v16+
npm --version
```

### 2. Install Dependencies
```bash
cd C:\Users\arjun\Downloads\msm-regression-testing
npm install
```

### 3. Install Playwright Browsers
```bash
npx playwright install chromium
```

### 4. Authentication State
The tests require a valid authentication state file (`auth-state.json`) containing Microsoft SSO session cookies and tokens.

---

## Project Structure

```
msm-regression-testing/
├── tests/                          # Playwright test spec files
│   ├── 01-user-sign-in.spec.js
│   ├── 02-inventory-listing.spec.js
│   ├── ... (24 spec files total)
│   └── test-utils.js
├── test-results/
│   └── individual/                 # Individual test result JSON files
├── test-data/                      # Generated test data with current dates
├── screenshots/                    # Test screenshots
├── MSM_Sprint 1_Test_Design.xlsx   # Original test design (Sprint 1)
├── MSM_Sprint 2_Test_Design.xlsx   # Original test design (Sprint 2)
├── MSM_Sprint 1_Test_Design_backup.xlsx  # With actual results
├── MSM_Sprint 2_Test_Design_backup.xlsx  # With actual results
├── auth-state.json                 # Authentication state (DO NOT COMMIT)
├── playwright.config.js            # Playwright configuration
├── generate-all-tests.js           # Generates test specs from Excel
├── api-upload-data.js              # Upload data via backend API
├── generate-test-data.js           # Generate test data with current dates
├── update-excel-results.js         # Update Excel with actual results
└── generate-final-report.js        # Generate comprehensive Excel report
```

---

## End-to-End Testing Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    MSM REGRESSION TESTING FLOW                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 1: AUTHENTICATION                                          │
│ - Run manual-auth.js to capture Microsoft SSO session           │
│ - Saves auth-state.json with cookies/tokens                     │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 2: DATA PREPARATION (Optional)                             │
│ - Truncate database tables if fresh data needed                 │
│ - Upload data via api-upload-data.js                            │
│ - Or generate test data with generate-test-data.js              │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 3: GENERATE TEST CASES (If needed)                         │
│ - Run generate-all-tests.js                                     │
│ - Reads Excel test design files                                 │
│ - Creates 24 Playwright spec files with 828 tests               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 4: EXECUTE TESTS                                           │
│ - Run: npx playwright test                                      │
│ - Uses 4 parallel workers                                       │
│ - Takes ~30 minutes for full suite                              │
│ - Results saved to test-results/individual/                     │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 5: GENERATE REPORTS                                        │
│ - Run generate-final-report.js                                  │
│ - Creates MSM_Test_Report_Complete.xlsx                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 6: UPDATE EXCEL TEST DESIGN                                │
│ - Run update-excel-results.js                                   │
│ - Updates "Actual Result" column in backup Excel files          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Step-by-Step Execution

### Step 1: Authentication Setup

The MSM application uses Microsoft SSO. You need to capture the auth session:

```bash
# Option A: Manual authentication (opens browser for login)
node manual-auth.js

# This will:
# 1. Open browser to https://msm-qa.web.app
# 2. Wait for you to complete Microsoft SSO login
# 3. Save session to auth-state.json
```

**Important:** The `auth-state.json` contains sensitive tokens. Never commit this file to git.

### Step 2: Data Upload (Optional)

If you need to upload fresh data to the QA environment:

```bash
# Upload data files via backend API
node api-upload-data.js
```

**Data files location:** `C:\Users\arjun\Downloads\MSMAIHistoricalData_6Yeasrs`

| File | Upload Type |
|------|-------------|
| auraoqryProductsProductGroups.xlsx | product_data |
| auraoqryPastInventoryDtl_6yrs.xlsx | inventory |
| auraoqrySalesOrderHdrDtl_6yrs.xlsx | sales_order |
| auraoqryPOHdrDtl_6yrs.xlsx | purchase_order |
| auraoQuoteHdrDtl_6yrs.xlsx | quote |

**API Endpoint:** `POST https://qa-inventory-service-351869598296.us-central1.run.app/api/data-upload/`

### Step 3: Generate Test Cases (If Needed)

If test spec files don't exist or need regeneration:

```bash
node generate-all-tests.js
```

This reads from:
- `MSM_Sprint 1_Test_Design.xlsx` (9 modules, 385 tests)
- `MSM_Sprint 2_Test_Design.xlsx` (13 modules, 443 tests)

And generates 24 spec files in the `tests/` directory.

### Step 4: Execute All Tests

```bash
# Run all tests with parallel execution (4 workers)
npx playwright test

# Run specific module
npx playwright test tests/02-inventory-listing.spec.js

# Run with visible browser
npx playwright test --headed

# Run single test file with verbose output
npx playwright test tests/01-user-sign-in.spec.js --reporter=list
```

**Configuration:** `playwright.config.js`
- Workers: 4 (parallel execution)
- Timeout: 60 seconds per test
- Browser: Chromium
- Headless: Yes (default)

### Step 5: Generate Reports

After test execution:

```bash
# Generate comprehensive Excel report
node generate-final-report.js
```

**Output:** `MSM_Test_Report_Complete.xlsx`
- Summary sheet with pass/fail statistics
- All Test Results sheet
- Failed Tests sheet
- Individual module sheets

### Step 6: Update Excel Test Design Files

To update the original test design files with actual results:

```bash
node update-excel-results.js
```

**Updates:**
- `MSM_Sprint 1_Test_Design_backup.xlsx` - Actual Result column
- `MSM_Sprint 2_Test_Design_backup.xlsx` - Actual Result column

---

## Test Reports

### Report Files Generated

| File | Description |
|------|-------------|
| `MSM_Test_Report_Complete.xlsx` | Comprehensive report with all results |
| `test-report.xlsx` | Summary report |
| `test-results/individual/*.json` | Individual test result files |
| `test-results/results.json` | Playwright JSON report |
| `test-results/html-report/` | Playwright HTML report |

### Viewing HTML Report

```bash
npx playwright show-report test-results/html-report
```

---

## Quick Reference Commands

```bash
# Navigate to project
cd C:\Users\arjun\Downloads\msm-regression-testing

# Install dependencies
npm install

# Authenticate (manual login)
node manual-auth.js

# Upload data to QA
node api-upload-data.js

# Generate test specs from Excel
node generate-all-tests.js

# Run ALL tests (828 tests, ~30 mins)
npx playwright test

# Run specific module
npx playwright test tests/02-inventory-listing.spec.js

# Generate Excel report
node generate-final-report.js

# Update Excel with actual results
node update-excel-results.js

# View HTML report
npx playwright show-report test-results/html-report

# Push changes to GitHub
git add . && git commit -m "Update test results" && git push
```

---

## Troubleshooting

### Issue: Authentication Expired
```bash
# Re-run authentication
node manual-auth.js
```

### Issue: Tests Timing Out
- Check network connectivity to https://msm-qa.web.app
- Increase timeout in `playwright.config.js`

### Issue: Selector Not Found
- The UI may have changed
- Inspect the page and update selectors in the spec file

### Issue: Data Not Loading
- Verify data was uploaded successfully
- Check API endpoint is accessible
- Verify auth token is valid

---

## Module List (22 Modules)

| # | Module | Spec File | Tests |
|---|--------|-----------|-------|
| 1 | User Sign In | 01-user-sign-in.spec.js | 25 |
| 2 | Inventory Listing | 02-inventory-listing.spec.js | 42 |
| 3 | Sales Listing | 03-sales-listing.spec.js | 62 |
| 4 | Dashboard | 04-dashboard.spec.js | 4 |
| 5 | Upload Data | 05-upload-data.spec.js | 27 |
| 6 | Data Upload Listing | 06-data-upload-listing.spec.js | 28 |
| 7 | Sales Order Details | 07-sales-order-details.spec.js | 40 |
| 8 | Purchase Listing | 08-purchase-listing.spec.js | 62 |
| 9 | Quote Listing | 09-quote-listing.spec.js | 64 |
| 10 | Vendor Listing | 10-vendor-listing.spec.js | 32 |
| 11 | Customer Listing | 11-customer-listing.spec.js | 31 |
| 12 | Forecast Listing | 12-forecast-listing.spec.js | 31 |
| 13 | Product Details | 13-product-details.spec.js | 39 |
| 14 | User Management | 14-user-management.spec.js | 7 |
| 15 | Purchase Order Details | 15-purchase-order-details.spec.js | 29 |
| 16 | Quote Details | 16-quote-details.spec.js | 31 |
| 17 | Vendor Details | 17-vendor-details.spec.js | 39 |
| 18 | Access & Permissions | 18-access-permissions.spec.js | 30 |
| 19 | Customer Details | 19-customer-details.spec.js | 36 |
| 20 | Product Sales History | 20-product-sales-history.spec.js | 45 |
| 21 | Product Quote History | 21-product-quote-history.spec.js | 45 |
| 22 | Product Purchase | 22-product-purchase.spec.js | 47 |
| 23 | Product Pricing | 23-product-pricing.spec.js | 18 |
| 24 | Product Stock Status | 24-product-stock-status.spec.js | 25 |

---

## Last Execution Results

| Metric | Value |
|--------|-------|
| Total Tests | 839 |
| Passed | 833 |
| Failed | 2 |
| Pass Rate | 99.3% |
| Execution Time | ~29 minutes |

**Failed Tests:**
1. `TC_UD_007` (Upload Data) - Page timeout
2. `TC_UM_003` (User Management) - Selector mismatch

---

## GitHub Repository

**URL:** https://github.com/arjun-ship-it/msm-rg-testing

```bash
# Clone repository
git clone https://github.com/arjun-ship-it/msm-rg-testing.git

# After making changes
git add .
git commit -m "Your message"
git push
```

---

*Last Updated: February 2026*
*Generated by Claude Code*

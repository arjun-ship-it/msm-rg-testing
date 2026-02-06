/**
 * API-Based Data Upload Script
 * Uploads files directly via the backend API
 */

const fs = require('fs');
const path = require('path');
const FormData = require('form-data');

const AUTH_FILE = path.join(__dirname, 'auth-state.json');
const DATA_DIR = 'C:\\Users\\arjun\\Downloads\\MSMAIHistoricalData_6Yeasrs';
const API_URL = 'https://qa-inventory-service-351869598296.us-central1.run.app/api/data-upload/';

// Files with their API data types
// Valid types: inventory, sales_order, purchase_order, quote, product_data
const DATA_FILES = [
  { file: 'auraoqryProductsProductGroups.xlsx', type: 'product_data' },
  { file: 'auraoqryPastInventoryDtl_6yrs.xlsx', type: 'inventory' },
  { file: 'auraoqrySalesOrderHdrDtl_6yrs.xlsx', type: 'sales_order' },
  { file: 'auraoqryPOHdrDtl_6yrs.xlsx', type: 'purchase_order' },
  { file: 'auraoQuoteHdrDtl_6yrs.xlsx', type: 'quote' },
];

async function getAuthToken() {
  try {
    const authState = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));

    // Find the access token from cookies or localStorage
    const cookies = authState.cookies || [];
    const origins = authState.origins || [];

    // Look for token in localStorage
    for (const origin of origins) {
      const storage = origin.localStorage || [];
      for (const item of storage) {
        if (item.name === 'authToken' || item.name === 'accessToken' || item.name === 'token' || item.name === 'auth_token') {
          return item.value;
        }
      }
    }

    // Look in cookies
    for (const cookie of cookies) {
      if (cookie.name === 'accessToken' || cookie.name === 'access_token' || cookie.name === 'token') {
        return cookie.value;
      }
    }

    console.log('Auth state structure:', JSON.stringify(authState, null, 2).slice(0, 2000));
    return null;
  } catch (error) {
    console.error('Error reading auth state:', error.message);
    return null;
  }
}

async function uploadFile(filePath, dataType, token) {
  const FormData = (await import('form-data')).default;
  const fetch = (await import('node-fetch')).default;

  const form = new FormData();
  form.append('file', fs.createReadStream(filePath));
  form.append('upload_type', dataType);

  const headers = {
    ...form.getHeaders(),
    'Authorization': `Bearer ${token}`,
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: headers,
      body: form,
    });

    const result = await response.json();
    return { success: response.ok, status: response.status, data: result };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function main() {
  console.log('');
  console.log('='.repeat(60));
  console.log('MSM QA - API Data Upload');
  console.log('='.repeat(60));
  console.log('');

  const token = await getAuthToken();

  if (!token) {
    console.error('Could not find auth token in auth-state.json');
    console.log('');
    console.log('Looking for token in auth state...');

    // Try to print what's in the auth state
    try {
      const authState = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));
      console.log('Origins found:', authState.origins?.length || 0);
      if (authState.origins) {
        for (const origin of authState.origins) {
          console.log('  Origin:', origin.origin);
          console.log('    localStorage items:', origin.localStorage?.length || 0);
          if (origin.localStorage) {
            for (const item of origin.localStorage) {
              console.log(`      ${item.name}: ${item.value?.slice(0, 50)}...`);
            }
          }
        }
      }
    } catch (e) {
      console.error('Error:', e.message);
    }

    return;
  }

  console.log('Token found:', token.slice(0, 30) + '...');
  console.log('');

  for (let i = 0; i < DATA_FILES.length; i++) {
    const { file, type } = DATA_FILES[i];
    const filePath = path.join(DATA_DIR, file);

    console.log(`[${i + 1}/${DATA_FILES.length}] Uploading: ${file} (Type: ${type})`);

    if (!fs.existsSync(filePath)) {
      console.log(`  SKIP: File not found`);
      continue;
    }

    const fileSize = fs.statSync(filePath).size;
    console.log(`  Size: ${(fileSize / 1024 / 1024).toFixed(2)} MB`);

    const result = await uploadFile(filePath, type, token);

    if (result.success) {
      console.log(`  SUCCESS: ${JSON.stringify(result.data).slice(0, 100)}`);
    } else {
      console.log(`  FAILED: Status ${result.status}`);
      console.log(`  Response: ${JSON.stringify(result.data || result.error).slice(0, 200)}`);
    }

    console.log('');
  }

  console.log('='.repeat(60));
  console.log('Upload process completed');
  console.log('='.repeat(60));
}

main().catch(console.error);

// Simple Supabase Auth Test
// Run this with: node test-auth-simple.js

// Load environment variables from .env.local
const fs = require('fs');
const path = require('path');

// Read .env.local file
const envPath = path.join(__dirname, '.env.local');
let SUPABASE_URL = '';
let SUPABASE_ANON_KEY = '';

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const lines = envContent.split('\n');
  
  lines.forEach(line => {
    if (line.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) {
      SUPABASE_URL = line.split('=')[1];
    }
    if (line.startsWith('NEXT_PUBLIC_SUPABASE_ANON_KEY=')) {
      SUPABASE_ANON_KEY = line.split('=')[1];
    }
  });
}

console.log('🧪 Supabase Auth Test');
console.log('==================\n');

console.log('🔧 Configuration:');
console.log('URL:', SUPABASE_URL ? '✅ Set' : '❌ Missing');
console.log('Key:', SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing');

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.log('\n❌ Cannot proceed - missing environment variables');
  process.exit(1);
}

// Create a simple test using curl commands
console.log('\n🌐 Running Supabase Tests...\n');

// Test 1: Check if Supabase URL is accessible
console.log('1. Testing Supabase URL accessibility...');
const { execSync } = require('child_process');

try {
  const response = execSync(`curl -s -o /dev/null -w "%{http_code}" "${SUPABASE_URL}/rest/v1/"`, { encoding: 'utf8' });
  if (response === '200') {
    console.log('✅ Supabase URL is accessible');
  } else {
    console.log(`❌ Supabase URL returned status: ${response}`);
  }
} catch (error) {
  console.log('❌ Failed to reach Supabase URL');
}

// Test 2: Check if auth endpoint works
console.log('\n2. Testing Supabase Auth endpoint...');
try {
  const response = execSync(`curl -s -o /dev/null -w "%{http_code}" "${SUPABASE_URL}/auth/v1/user"`, { encoding: 'utf8' });
  if (response === '401' || response === '400') {
    console.log('✅ Supabase Auth endpoint is working (expected 401/400 without auth)');
  } else {
    console.log(`⚠️ Supabase Auth endpoint returned: ${response}`);
  }
} catch (error) {
  console.log('❌ Failed to reach Supabase Auth endpoint');
}

// Test 3: Check if we can list tables (basic connectivity)
console.log('\n3. Testing database connectivity...');
try {
  const response = execSync(`curl -s -H "apikey: ${SUPABASE_ANON_KEY}" -H "Authorization: Bearer ${SUPABASE_ANON_KEY}" "${SUPABASE_URL}/rest/v1/profiles?select=count&limit=1"`, { encoding: 'utf8' });
  
  if (response.includes('count') || response.includes('[]')) {
    console.log('✅ Database connectivity working');
    console.log('📊 Response:', response.substring(0, 100));
  } else {
    console.log('⚠️ Unexpected database response:', response.substring(0, 100));
  }
} catch (error) {
  console.log('❌ Database connectivity failed');
  console.log('Error:', error.message);
}

console.log('\n📋 Next Steps:');
console.log('1. Open test-supabase.html in your browser');
console.log('2. Your Supabase URL and Key should be auto-filled');
console.log('3. Click "Initialize Supabase"');
console.log('4. Test signup, login, and OAuth flows');

console.log('\n🔗 Test URLs:');
console.log(`Supabase URL: ${SUPABASE_URL}`);
console.log(`Auth URL: ${SUPABASE_URL}/auth/v1/`);
console.log(`API URL: ${SUPABASE_URL}/rest/v1/`);

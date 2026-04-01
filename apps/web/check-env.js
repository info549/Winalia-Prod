// Check Environment Variables
const fs = require('fs');
const path = require('path');

console.log('🔍 Checking Environment Variables...\n');

// Check for .env.local file
const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  console.log('✅ .env.local file found');
  
  const envContent = fs.readFileSync(envPath, 'utf8');
  const lines = envContent.split('\n');
  
  const requiredVars = [
    'NEXT_PUBLIC_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY'
  ];
  
  const foundVars = {};
  const missingVars = [];
  
  lines.forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      const [key, value] = match;
      if (requiredVars.includes(key)) {
        foundVars[key] = value;
      }
    }
  });
  
  console.log('\n📋 Environment Variables:');
  requiredVars.forEach(varName => {
    if (foundVars[varName]) {
      const value = foundVars[varName];
      console.log(`✅ ${varName}: ${value.substring(0, 20)}...`);
    } else {
      console.log(`❌ ${varName}: MISSING`);
      missingVars.push(varName);
    }
  });
  
  if (missingVars.length > 0) {
    console.log('\n❌ Missing required variables:');
    missingVars.forEach(varName => {
      console.log(`   - ${varName}`);
    });
  } else {
    console.log('\n✅ All required environment variables are set!');
  }
  
} else {
  console.log('❌ .env.local file not found');
  console.log('\n📝 Create .env.local with:');
  console.log('NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co');
  console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key');
}

console.log('\n🌐 To run the test:');
console.log('1. Open test-supabase.html in your browser');
console.log('2. Enter your Supabase URL and Anon Key');
console.log('3. Click "Initialize Supabase"');
console.log('4. Run the individual tests');

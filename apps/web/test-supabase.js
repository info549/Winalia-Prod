// Test Supabase Connection & Auth
// Run this in your browser console or as a Node.js script

// Import Supabase (adjust path for your environment)
// For browser: Supabase should be available globally
// For Node: npm install @supabase/supabase-js

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'your-supabase-url';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key';

console.log('🧪 Testing Supabase Connection...');
console.log('URL:', SUPABASE_URL);
console.log('Key:', SUPABASE_ANON_KEY ? 'Set' : 'Missing');

// Test 1: Basic Connection
async function testConnection() {
  try {
    const { createClient } = window.supabase || require('@supabase/supabase-js');
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    
    console.log('✅ Supabase client created');
    return supabase;
  } catch (error) {
    console.error('❌ Failed to create Supabase client:', error);
    return null;
  }
}

// Test 2: Test Signup
async function testSignup(supabase) {
  try {
    console.log('🧪 Testing signup...');
    
    const { data, error } = await supabase.auth.signUp({
      email: 'test+' + Date.now() + '@example.com',
      password: 'TestPassword123!',
      options: {
        data: {
          username: 'testuser_' + Date.now(),
          date_of_birth: '1990-01-01'
        }
      }
    });
    
    if (error) {
      console.error('❌ Signup failed:', error.message);
      return { success: false, error: error.message };
    }
    
    console.log('✅ Signup successful:', data.user?.email);
    console.log('📧 Check email for verification link');
    return { success: true, data };
  } catch (error) {
    console.error('❌ Signup error:', error);
    return { success: false, error: error.message };
  }
}

// Test 3: Test Login
async function testLogin(supabase, email, password) {
  try {
    console.log('🧪 Testing login...');
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    
    if (error) {
      console.error('❌ Login failed:', error.message);
      return { success: false, error: error.message };
    }
    
    console.log('✅ Login successful:', data.user?.email);
    console.log('🎫 Session created:', !!data.session);
    return { success: true, data };
  } catch (error) {
    console.error('❌ Login error:', error);
    return { success: false, error: error.message };
  }
}

// Test 4: Test Session
async function testSession(supabase) {
  try {
    console.log('🧪 Testing session...');
    
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('❌ Session check failed:', error.message);
      return { success: false, error: error.message };
    }
    
    console.log('✅ Session active:', !!session);
    if (session) {
      console.log('👤 User:', session.user?.email);
      console.log('⏰ Expires at:', new Date(session.expires_at * 1000));
    }
    return { success: true, session };
  } catch (error) {
    console.error('❌ Session error:', error);
    return { success: false, error: error.message };
  }
}

// Test 5: Test Profile Creation
async function testProfile(supabase) {
  try {
    console.log('🧪 Testing profile access...');
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      console.log('❌ No authenticated user');
      return { success: false, error: 'No user' };
    }
    
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    
    if (error) {
      console.error('❌ Profile fetch failed:', error.message);
      return { success: false, error: error.message };
    }
    
    console.log('✅ Profile found:', profile?.username || 'No username');
    console.log('📋 Onboarding completed:', profile?.onboarding_completed);
    return { success: true, profile };
  } catch (error) {
    console.error('❌ Profile error:', error);
    return { success: false, error: error.message };
  }
}

// Test 6: Test OAuth (Google)
async function testGoogleOAuth(supabase) {
  try {
    console.log('🧪 Testing Google OAuth...');
    
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/auth/callback',
        scopes: 'profile email'
      }
    });
    
    if (error) {
      console.error('❌ Google OAuth failed:', error.message);
      return { success: false, error: error.message };
    }
    
    console.log('✅ Google OAuth initiated');
    console.log('🔗 Redirect URL:', data.url);
    return { success: true, url: data.url };
  } catch (error) {
    console.error('❌ Google OAuth error:', error);
    return { success: false, error: error.message };
  }
}

// Test 7: Test Logout
async function testLogout(supabase) {
  try {
    console.log('🧪 Testing logout...');
    
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      console.error('❌ Logout failed:', error.message);
      return { success: false, error: error.message };
    }
    
    console.log('✅ Logout successful');
    return { success: true };
  } catch (error) {
    console.error('❌ Logout error:', error);
    return { success: false, error: error.message };
  }
}

// Run All Tests
async function runAllTests() {
  console.log('🚀 Starting Supabase Tests...\n');
  
  const supabase = await testConnection();
  if (!supabase) {
    console.log('❌ Cannot continue - connection failed');
    return;
  }
  
  // Test signup
  const signupResult = await testSignup(supabase);
  if (!signupResult.success) return;
  
  // Test login (you'll need to verify email first)
  console.log('\n⚠️  Note: You need to verify the email before testing login');
  console.log('⚠️  Or use an existing verified account');
  
  // Uncomment to test with existing account
  // const loginResult = await testLogin(supabase, 'your-email@example.com', 'your-password');
  // if (!loginResult.success) return;
  
  // Test session
  await testSession(supabase);
  
  // Test profile
  await testProfile(supabase);
  
  // Test OAuth (will open popup/redirect)
  console.log('\n⚠️  OAuth test will redirect you - be ready!');
  // await testGoogleOAuth(supabase);
  
  // Test logout
  // await testLogout(supabase);
  
  console.log('\n✨ Tests completed!');
}

// Auto-run if in browser
if (typeof window !== 'undefined') {
  // Browser environment
  window.runSupabaseTests = runAllTests;
  console.log('🎮 Ready! Run: runSupabaseTests()');
} else {
  // Node environment
  runAllTests();
}

// Test Supabase Connection
// Run with: node test-supabase-connection.js

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

async function testSupabaseConnection() {
  console.log('🔍 Testing Supabase Connection...\n');

  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Missing Supabase environment variables');
    console.log('Required: SUPABASE_URL and SUPABASE_ANON_KEY');
    return;
  }

  console.log('✅ Environment variables found');
  console.log(`📡 Supabase URL: ${supabaseUrl}`);

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Test 1: Basic connection
    console.log('\n🧪 Test 1: Basic Connection');
    const { data: healthCheck, error: healthError } = await supabase
      .from('users')
      .select('count')
      .limit(1);

    if (healthError) {
      console.log('❌ Basic connection failed:', healthError.message);
      console.log('💡 This might be expected if the database schema is not set up yet');
    } else {
      console.log('✅ Basic connection successful');
    }

    // Test 2: Check if tables exist
    console.log('\n🧪 Test 2: Table Structure Check');
    const tables = ['users', 'products', 'nft_drops', 'orders', 'order_items', 'reviews', 'notifications'];
    
    for (const table of tables) {
      try {
        const { error } = await supabase
          .from(table)
          .select('count')
          .limit(1);
        
        if (error) {
          console.log(`❌ Table '${table}' not accessible:`, error.message);
        } else {
          console.log(`✅ Table '${table}' accessible`);
        }
      } catch (err) {
        console.log(`❌ Table '${table}' error:`, err.message);
      }
    }

    // Test 3: Try to fetch sample data
    console.log('\n🧪 Test 3: Sample Data Fetch');
    try {
      const { data: users, error: usersError } = await supabase
        .from('users')
        .select('id, email, name, role')
        .limit(3);

      if (usersError) {
        console.log('❌ Users fetch failed:', usersError.message);
      } else {
        console.log('✅ Users fetch successful');
        console.log(`📊 Found ${users?.length || 0} users`);
        if (users && users.length > 0) {
          console.log('👤 Sample user:', users[0]);
        }
      }
    } catch (err) {
      console.log('❌ Users fetch error:', err.message);
    }

    console.log('\n🎉 Supabase connection test completed!');
    console.log('\n📝 Next steps:');
    console.log('1. Run the SQL schema in your Supabase dashboard');
    console.log('2. Set up your environment variables in .env.local');
    console.log('3. Test your application');

  } catch (error) {
    console.error('❌ Connection test failed:', error.message);
  }
}

testSupabaseConnection();

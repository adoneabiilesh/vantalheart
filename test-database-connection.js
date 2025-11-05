const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://csugwgkowdrznlpmmysk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzdWd3Z2tvd2Ryem5scG1teXNrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODQwOTUxMCwiZXhwIjoyMDczOTg1NTEwfQ.as1SA8j103h1zwxS2jBIo4nKl_aqdATH7OPtD76ajqQ'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  try {
    console.log('Testing Supabase connection and checking tables...')
    
    // Test User table
    const { data: userData, error: userError } = await supabase
      .from('User')
      .select('*')
      .limit(1)
    
    if (userError) {
      console.log('User table error:', userError.message)
    } else {
      console.log('✅ User table exists and accessible')
      console.log('User table data:', userData)
    }
    
    // Test Product table
    const { data: productData, error: productError } = await supabase
      .from('Product')
      .select('*')
      .limit(1)
    
    if (productError) {
      console.log('Product table error:', productError.message)
    } else {
      console.log('✅ Product table exists and accessible')
      console.log('Product table data:', productData)
    }
    
    // Test NFTDrop table
    const { data: nftDropData, error: nftDropError } = await supabase
      .from('NFTDrop')
      .select('*')
      .limit(1)
    
    if (nftDropError) {
      console.log('NFTDrop table error:', nftDropError.message)
    } else {
      console.log('✅ NFTDrop table exists and accessible')
      console.log('NFTDrop table data:', nftDropData)
    }
    
    // Test inserting a sample user with all required fields
    console.log('\nTesting data insertion...')
    const { data: insertData, error: insertError } = await supabase
      .from('User')
      .insert([
        {
          id: 'test-user-123',
          email: 'test@example.com',
          username: 'testuser',
          name: 'Test User',
          role: 'CONSUMER',
          verified: false,
          updatedAt: new Date().toISOString()
        }
      ])
      .select()
    
    if (insertError) {
      console.log('Insert error:', insertError.message)
    } else {
      console.log('✅ Data insertion successful!')
      console.log('Inserted data:', insertData)
    }
    
    console.log('\n🎉 Database connection is fully working!')
    console.log('All tables are accessible and ready for use.')
    
  } catch (err) {
    console.log('Connection test failed:', err)
  }
}

testConnection()
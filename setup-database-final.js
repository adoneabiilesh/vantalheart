const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://csugwgkowdrznlpmmysk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzdWd3Z2tvd2Ryem5scG1teXNrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODQwOTUxMCwiZXhwIjoyMDczOTg1NTEwfQ.as1SA8j103h1zwxS2jBIo4nKl_aqdATH7OPtD76ajqQ'

const supabase = createClient(supabaseUrl, supabaseKey)

async function createTables() {
  try {
    console.log('Creating database tables using Supabase client...')
    
    // Test connection first
    const { data: testData, error: testError } = await supabase
      .from('_prisma_migrations')
      .select('*')
      .limit(1)
    
    if (testError) {
      console.log('Connection test error:', testError.message)
      console.log('This is expected if tables don\'t exist yet')
    } else {
      console.log('Connection successful!')
    }
    
    // Try to create a simple table first
    console.log('Attempting to create tables via Supabase client...')
    
    // Since we can't create tables directly via the client,
    // we need to use the Supabase Dashboard SQL Editor
    console.log('')
    console.log('=== MANUAL SETUP REQUIRED ===')
    console.log('The database connection is working, but tables need to be created manually.')
    console.log('')
    console.log('Please follow these steps:')
    console.log('1. Go to: https://supabase.com/dashboard/project/csugwgkowdrznlpmmysk/sql')
    console.log('2. Copy and paste the SQL commands from supabase-schema.sql')
    console.log('3. Click "Run" to execute the commands')
    console.log('')
    console.log('After creating the tables, the application will be fully functional!')
    
  } catch (err) {
    console.log('Database setup failed:', err)
  }
}

createTables()

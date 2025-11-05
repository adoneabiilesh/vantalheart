const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://csugwgkowdrznlpmmysk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzdWd3Z2tvd2Ryem5scG1teXNrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODQwOTUxMCwiZXhwIjoyMDczOTg1NTEwfQ.as1SA8j103h1zwxS2jBIo4nKl_aqdATH7OPtD76ajqQ'

const supabase = createClient(supabaseUrl, supabaseKey)

async function createTables() {
  try {
    console.log('Creating database tables using Supabase client...')
    
    // First, let's check if we can access the database
    const { data: testData, error: testError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .limit(1)
    
    if (testError) {
      console.log('Database access error:', testError.message)
      return
    }
    
    console.log('Database access successful!')
    console.log('Existing tables:', testData)
    
    // Create User table
    const { error: userError } = await supabase
      .from('User')
      .select('id')
      .limit(1)
    
    if (userError && userError.code === 'PGRST116') {
      console.log('User table does not exist, creating...')
      // The table doesn't exist, we need to create it via SQL
      console.log('Note: Tables need to be created via Supabase Dashboard SQL Editor')
    } else {
      console.log('User table exists or error:', userError?.message || 'OK')
    }
    
  } catch (err) {
    console.log('Database setup failed:', err)
  }
}

createTables()

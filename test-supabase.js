const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://csugwgkowdrznlpmmysk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzdWd3Z2tvd2Ryem5scG1teXNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg0MDk1MTAsImV4cCI6MjA3Mzk4NTUxMH0.IMlmXidc4HcFWBlAoCT_UaibmehOnzRWzOea7lZ4Klg'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  try {
    console.log('Testing Supabase connection...')
    const { data, error } = await supabase.from('_prisma_migrations').select('*').limit(1)
    
    if (error) {
      console.log('Connection error:', error.message)
    } else {
      console.log('Connection successful!')
      console.log('Data:', data)
    }
  } catch (err) {
    console.log('Connection failed:', err)
  }
}

testConnection()
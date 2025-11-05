const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://csugwgkowdrznlpmmysk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzdWd3Z2tvd2Ryem5scG1teXNrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODQwOTUxMCwiZXhwIjoyMDczOTg1NTEwfQ.as1SA8j103h1zwxS2jBIo4nKl_aqdATH7OPtD76ajqQ'

const supabase = createClient(supabaseUrl, supabaseKey)

async function createTables() {
  try {
    console.log('Creating database tables...')
    
    // Create User table
    const { error: userError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS "User" (
          "id" TEXT NOT NULL PRIMARY KEY,
          "email" TEXT NOT NULL UNIQUE,
          "username" TEXT NOT NULL UNIQUE,
          "name" TEXT,
          "role" "UserRole" NOT NULL DEFAULT 'CONSUMER',
          "walletAddress" TEXT,
          "verified" BOOLEAN NOT NULL DEFAULT false,
          "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          "updatedAt" TIMESTAMP(3) NOT NULL
        );
      `
    })
    
    if (userError) {
      console.log('User table error:', userError.message)
    } else {
      console.log('User table created successfully')
    }
    
    // Create Product table
    const { error: productError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS "Product" (
          "id" TEXT NOT NULL PRIMARY KEY,
          "name" TEXT NOT NULL,
          "description" TEXT,
          "price" DECIMAL(10,2) NOT NULL,
          "salePrice" DECIMAL(10,2),
          "images" TEXT[],
          "category" TEXT NOT NULL,
          "nfcId" TEXT,
          "nftAddress" TEXT,
          "exclusiveContent" TEXT,
          "creatorId" TEXT NOT NULL,
          "status" "ProductStatus" NOT NULL DEFAULT 'DRAFT',
          "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          "updatedAt" TIMESTAMP(3) NOT NULL,
          FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
        );
      `
    })
    
    if (productError) {
      console.log('Product table error:', productError.message)
    } else {
      console.log('Product table created successfully')
    }
    
    // Create NFTDrop table
    const { error: nftDropError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS "NFTDrop" (
          "id" TEXT NOT NULL PRIMARY KEY,
          "name" TEXT NOT NULL,
          "description" TEXT,
          "images" TEXT[],
          "mintPrice" DECIMAL(10,2) NOT NULL,
          "maxSupply" INTEGER NOT NULL,
          "currentSupply" INTEGER NOT NULL DEFAULT 0,
          "creatorId" TEXT NOT NULL,
          "status" "DropStatus" NOT NULL DEFAULT 'UPCOMING',
          "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          "updatedAt" TIMESTAMP(3) NOT NULL,
          FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
        );
      `
    })
    
    if (nftDropError) {
      console.log('NFTDrop table error:', nftDropError.message)
    } else {
      console.log('NFTDrop table created successfully')
    }
    
    // Create enums
    const { error: enumError } = await supabase.rpc('exec_sql', {
      sql: `
        DO $$ BEGIN
          CREATE TYPE "UserRole" AS ENUM ('CONSUMER', 'CREATOR', 'ADMIN');
        EXCEPTION
          WHEN duplicate_object THEN null;
        END $$;
        
        DO $$ BEGIN
          CREATE TYPE "ProductStatus" AS ENUM ('DRAFT', 'ACTIVE', 'INACTIVE');
        EXCEPTION
          WHEN duplicate_object THEN null;
        END $$;
        
        DO $$ BEGIN
          CREATE TYPE "DropStatus" AS ENUM ('UPCOMING', 'ACTIVE', 'SOLD_OUT', 'ENDED');
        EXCEPTION
          WHEN duplicate_object THEN null;
        END $$;
      `
    })
    
    if (enumError) {
      console.log('Enum creation error:', enumError.message)
    } else {
      console.log('Enums created successfully')
    }
    
    console.log('Database setup completed!')
    
  } catch (err) {
    console.log('Database setup failed:', err)
  }
}

createTables()

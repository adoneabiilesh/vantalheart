-- SQL Commands to run in Supabase Dashboard SQL Editor
-- Go to: https://supabase.com/dashboard/project/csugwgkowdrznlpmmysk/sql

-- 1. Create UserRole enum
DO $$ BEGIN
  CREATE TYPE "UserRole" AS ENUM ('CONSUMER', 'CREATOR', 'ADMIN');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. Create ProductStatus enum
DO $$ BEGIN
  CREATE TYPE "ProductStatus" AS ENUM ('DRAFT', 'ACTIVE', 'INACTIVE');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 3. Create DropStatus enum
DO $$ BEGIN
  CREATE TYPE "DropStatus" AS ENUM ('UPCOMING', 'ACTIVE', 'SOLD_OUT', 'ENDED');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 4. Create User table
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

-- 5. Create Product table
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

-- 6. Create NFTDrop table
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

-- 7. Create indexes for better performance
CREATE INDEX IF NOT EXISTS "User_email_idx" ON "User"("email");
CREATE INDEX IF NOT EXISTS "User_username_idx" ON "User"("username");
CREATE INDEX IF NOT EXISTS "Product_creatorId_idx" ON "Product"("creatorId");
CREATE INDEX IF NOT EXISTS "Product_category_idx" ON "Product"("category");
CREATE INDEX IF NOT EXISTS "NFTDrop_creatorId_idx" ON "NFTDrop"("creatorId");
CREATE INDEX IF NOT EXISTS "NFTDrop_status_idx" ON "NFTDrop"("status");

-- 8. Enable Row Level Security (RLS)
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Product" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "NFTDrop" ENABLE ROW LEVEL SECURITY;

-- 9. Create RLS policies
-- Users can read their own data
CREATE POLICY "Users can read own data" ON "User" FOR SELECT USING (auth.uid()::text = id);

-- Users can update their own data
CREATE POLICY "Users can update own data" ON "User" FOR UPDATE USING (auth.uid()::text = id);

-- Products are publicly readable
CREATE POLICY "Products are publicly readable" ON "Product" FOR SELECT USING (true);

-- Only creators can manage their products
CREATE POLICY "Creators can manage own products" ON "Product" FOR ALL USING (auth.uid()::text = "creatorId");

-- NFT Drops are publicly readable
CREATE POLICY "NFT Drops are publicly readable" ON "NFTDrop" FOR SELECT USING (true);

-- Only creators can manage their NFT drops
CREATE POLICY "Creators can manage own NFT drops" ON "NFTDrop" FOR ALL USING (auth.uid()::text = "creatorId");

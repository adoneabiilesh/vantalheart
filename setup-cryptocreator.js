#!/usr/bin/env node

/**
 * CryptoCreator Setup Script
 * This script helps set up the CryptoCreator Web3 platform
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up CryptoCreator Web3 Platform...\n');

// Check if .env.local exists
const envPath = path.join(process.cwd(), '.env.local');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env.local file...');
  
  const envContent = `# Database
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here

# Blockchain
SOLANA_RPC_URL=https://api.devnet.solana.com
POLYGON_ZKEVM_RPC_URL=https://rpc.public.zkevm-test.net
POLYGON_ZKEVM_CHAIN_ID=1442

# Payment Processing
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key_here
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret_here

# Image Storage
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name_here
CLOUDINARY_API_KEY=your_cloudinary_api_key_here
CLOUDINARY_API_SECRET=your_cloudinary_api_secret_here

# API Keys
COINMARKETCAP_API_KEY=your_coinmarketcap_api_key_here
ALCHEMY_API_KEY=your_alchemy_api_key_here

# App Configuration
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=CryptoCreator
NEXT_PUBLIC_APP_DESCRIPTION=Where Fashion Meets DeFi`;

  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env.local created successfully!');
} else {
  console.log('✅ .env.local already exists');
}

// Check if node_modules exists
const nodeModulesPath = path.join(process.cwd(), 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('📦 Installing dependencies...');
  console.log('Run: npm install');
} else {
  console.log('✅ Dependencies already installed');
}

console.log('\n🎯 Next Steps:');
console.log('1. Update .env.local with your actual API keys');
console.log('2. Set up your Supabase database with the provided schema');
console.log('3. Configure your Cloudinary account for image storage');
console.log('4. Set up Stripe for payment processing');
console.log('5. Run: npm run dev');
console.log('\n🌟 CryptoCreator is ready to revolutionize fashion with Web3!');

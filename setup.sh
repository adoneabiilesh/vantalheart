#!/bin/bash

# VantelHeart E-commerce Platform Setup Script
echo "🚀 Setting up VantelHeart E-commerce Platform..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local from template..."
    cp env.example .env.local
    echo "⚠️  Please update .env.local with your actual values:"
    echo "   - DATABASE_URL (Supabase or PostgreSQL)"
    echo "   - CLOUDINARY credentials"
    echo "   - NEXTAUTH_SECRET"
    echo "   - STRIPE keys"
    echo "   - SOLANA_RPC_URL"
else
    echo "✅ .env.local already exists"
fi

# Generate Prisma client
echo "🗄️  Generating Prisma client..."
npx prisma generate

# Check if database is configured
if grep -q "your-" .env.local; then
    echo "⚠️  Please update your .env.local file with actual values before running database commands"
    echo "   Run: npx prisma db push (after updating DATABASE_URL)"
else
    echo "🗄️  Pushing database schema..."
    npx prisma db push
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your actual credentials"
echo "2. Run: npm run dev"
echo "3. Open http://localhost:3000"
echo ""
echo "For production deployment:"
echo "1. Set up GitHub repository"
echo "2. Configure Cloudflare Pages"
echo "3. Add environment variables to GitHub Secrets"
echo "4. Push to main branch to trigger deployment"

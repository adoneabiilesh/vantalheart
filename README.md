# CryptoCreator - Web3 Fashion Platform

> **Where Fashion Meets DeFi** - The first fashion-native protocol with NFC wear-to-earn rewards

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-green?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Polygon](https://img.shields.io/badge/Polygon-zkEVM-purple?style=for-the-badge&logo=polygon)](https://polygon.technology/)

## 🚀 Overview

CryptoCreator is a revolutionary Web3 platform that bridges the gap between physical fashion and digital assets. Users can earn crypto rewards by scanning NFC-enabled clothing items, trade creator tokens, participate in DeFi protocols, and engage in community governance.

### ✨ Key Features

- ** NFC Wear-to-Earn**: Scan clothing items to earn crypto rewards
- ** Creator Tokenization**: Launch and trade creator-specific tokens
- **💰 DeFi Integration**: Staking pools, yield farming, and liquidity provision
- **🖼️ NFT Marketplace**: Trade fashion NFTs with physical counterparts
- **🗳️ Governance**: Community-driven decision making
- **⚡ Polygon zkEVM**: Low-cost, high-speed transactions
- **🔐 Secure**: Built with enterprise-grade security

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Heroicons** - Beautiful SVG icons

### Backend
- **tRPC** - End-to-end typesafe APIs
- **NextAuth.js** - Authentication
- **Supabase** - Database and real-time features
- **Zod** - Schema validation

### Blockchain
- **Polygon zkEVM** - Layer 2 scaling solution
- **Solana** - High-performance blockchain
- **Web3.js** - Blockchain interaction

### Services
- **Stripe** - Payment processing
- **Cloudinary** - Image storage and optimization
- **Vercel** - Deployment platform

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- Cloudinary account
- Stripe account

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd vantelheart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example file
   cp .env.example .env.local
   
   # Or run the setup script
   npm run setup
   ```

4. **Configure your environment**
   Update `.env.local` with your actual API keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret
   STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

5. **Set up the database**
   ```bash
   # Run the SQL schema in your Supabase dashboard
   npm run db:setup
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── health/        # Health check
│   │   ├── test-db/       # Database test
│   │   ├── test-api/      # API test
│   │   ├── trpc/          # tRPC endpoints
│   │   └── upload/        # Image upload
│   ├── crypto-creator/    # Web3 platform pages
│   │   ├── defi/          # DeFi dashboard
│   │   ├── governance/    # Governance system
│   │   ├── nft-marketplace/ # NFT marketplace
│   │   └── wallet/        # Wallet management
│   ├── shop/              # E-commerce pages
│   ├── auth/              # Authentication pages
│   └── admin/             # Admin dashboard
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── defi-dashboard.tsx
│   ├── nft-marketplace.tsx
│   ├── governance.tsx
│   ├── product-card.tsx
│   ├── error-boundary.tsx
│   ├── loading.tsx
│   └── notification.tsx
├── contexts/             # React contexts
│   ├── auth-context.tsx
│   └── blockchain-context.tsx
├── lib/                  # Utility libraries
│   ├── auth.ts
│   ├── supabase.ts
│   ├── polygon-config.ts
│   ├── nfc.ts
│   ├── nft.ts
│   ├── stripe.ts
│   ├── cloudinary.ts
│   └── validation.ts
└── server/               # tRPC server
    └── routers/          # API routers
        ├── admin.ts
        ├── creator.ts
        ├── shop.ts
        └── shop-supabase.ts
```

## 🔧 Configuration

### Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your URL and keys
3. Run the provided SQL schema in the SQL editor
4. Enable Row Level Security (RLS) policies

### Cloudinary Setup

1. Create account at [cloudinary.com](https://cloudinary.com)
2. Get your cloud name, API key, and secret
3. Configure image upload settings

### Stripe Setup

1. Create account at [stripe.com](https://stripe.com)
2. Get your publishable and secret keys
3. Set up webhooks for payment processing

### Polygon zkEVM Setup

1. Get testnet access at [polygon.technology](https://polygon.technology)
2. Add network to your wallet
3. Get testnet tokens from faucet

## 🎯 Features

### NFC Integration

The platform includes mock NFC functionality that can be extended:

```typescript
// Generate NFC chip for products
const chipId = await generateNFCChip({
  productName: 'CryptoCreator Hoodie',
  creatorId: 'creator_123'
});

// Read NFC chip data
const data = await readNFCChip(chipId);
```

### DeFi Dashboard

Comprehensive DeFi features including:

- Staking pools with APY rewards
- Yield farming opportunities
- Liquidity provision
- Token swapping

### NFT Marketplace

Fashion-focused NFT marketplace with:

- Physical-digital asset bridging
- Creator royalties
- Exclusive content access
- Rarity-based pricing

### Governance System

Community-driven governance with:

- Proposal creation and voting
- Token-weighted voting power
- Execution delays and quorum requirements
- Discussion forums integration

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

The app can be deployed to any platform supporting Next.js:

- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🔒 Security

- All API routes are protected with proper authentication
- Database queries use parameterized statements
- Row Level Security (RLS) is enabled on all tables
- Environment variables are properly secured
- Input validation using Zod schemas

## 📱 Mobile Support

The platform is fully responsive and includes:

- Mobile-optimized navigation
- Touch-friendly interfaces
- Progressive Web App (PWA) capabilities
- Mobile wallet integration

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Test API endpoints
npm run test:api

# Test database connection
npm run test:db
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Create an issue in the GitHub repository
- Join our Discord community
- Check the documentation wiki

## 🎉 Success!

Your CryptoCreator platform is now ready to revolutionize fashion with Web3! 

Key next steps:
1. Customize the branding and design
2. Integrate real NFC hardware
3. Deploy smart contracts
4. Launch your first creator tokens
5. Build your community

---

**Built with ❤️ by the CryptoCreator team**

[Website](https://cryptocreator.com) • [Documentation](https://docs.cryptocreator.com) • [Discord](https://discord.gg/cryptocreator) • [Twitter](https://twitter.com/cryptocreator)
# CryptoCreator Deployment Guide

This guide will help you deploy your CryptoCreator Web3 platform to production.

## 🚀 Prerequisites

Before deploying, ensure you have:

- [ ] All environment variables configured
- [ ] Database schema deployed
- [ ] External services set up (Stripe, Cloudinary, etc.)
- [ ] Domain name ready (optional)
- [ ] SSL certificate (handled by most platforms)

## 📋 Pre-Deployment Checklist

### 1. Environment Variables

Ensure all production environment variables are set:

```env
# Database
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_supabase_service_role_key

# Authentication
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your_production_nextauth_secret

# Payment Processing
STRIPE_PUBLISHABLE_KEY=your_production_stripe_publishable_key
STRIPE_SECRET_KEY=your_production_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_production_stripe_webhook_secret

# Image Storage
CLOUDINARY_CLOUD_NAME=your_production_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_production_cloudinary_api_key
CLOUDINARY_API_SECRET=your_production_cloudinary_api_secret

# Blockchain
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
POLYGON_ZKEVM_RPC_URL=https://zkevm-rpc.com
POLYGON_ZKEVM_CHAIN_ID=1101

# App Configuration
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_APP_NAME=CryptoCreator
NEXT_PUBLIC_APP_DESCRIPTION=Where Fashion Meets DeFi
```

### 2. Database Setup

1. Create a production Supabase project
2. Run the SQL schema from `supabase-schema-cryptocreator.sql`
3. Enable Row Level Security (RLS)
4. Set up database backups

### 3. External Services

#### Stripe
- Set up production account
- Configure webhooks
- Test payment flows

#### Cloudinary
- Set up production account
- Configure image transformations
- Set up CDN

#### Blockchain
- Switch to mainnet endpoints
- Update contract addresses
- Test transactions

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

#### Steps:

1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Login to Vercel
   vercel login
   
   # Deploy
   vercel
   ```

2. **Configure Environment Variables**
   - Go to your project dashboard
   - Navigate to Settings > Environment Variables
   - Add all production environment variables

3. **Configure Domain**
   - Go to Settings > Domains
   - Add your custom domain
   - Configure DNS records

4. **Deploy**
   ```bash
   # Deploy to production
   vercel --prod
   ```

#### Vercel Configuration

Create `vercel.json`:

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "regions": ["iad1"],
  "functions": {
    "src/app/api/**/*.ts": {
      "maxDuration": 30
    }
  },
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

### Option 2: Netlify

#### Steps:

1. **Build Configuration**
   Create `netlify.toml`:

   ```toml
   [build]
     command = "npm run build"
     publish = ".next"
   
   [build.environment]
     NODE_VERSION = "18"
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

2. **Deploy**
   ```bash
   # Install Netlify CLI
   npm i -g netlify-cli
   
   # Login
   netlify login
   
   # Deploy
   netlify deploy --prod
   ```

### Option 3: AWS Amplify

#### Steps:

1. **Connect Repository**
   - Go to AWS Amplify console
   - Connect your GitHub repository
   - Select the main branch

2. **Configure Build Settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Set Environment Variables**
   - Add all production environment variables
   - Configure build settings

### Option 4: Docker

#### Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci --only=production

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the application
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### Docker Compose

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
      # ... other environment variables
    depends_on:
      - postgres
      - redis

  postgres:
    image: postgres:15
    environment:
      - POSTGRES_DB=cryptocreator
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

## 🔧 Post-Deployment

### 1. Health Checks

Test your deployment:

```bash
# Test API health
curl https://your-domain.com/api/health

# Test database connection
curl https://your-domain.com/api/test-db

# Test API endpoints
curl https://your-domain.com/api/test-api
```

### 2. Monitoring

Set up monitoring for:

- **Uptime**: Use services like UptimeRobot or Pingdom
- **Performance**: Use Vercel Analytics or New Relic
- **Errors**: Use Sentry or LogRocket
- **Database**: Monitor Supabase metrics

### 3. Security

- Enable HTTPS
- Set up security headers
- Configure CORS properly
- Set up rate limiting
- Monitor for security issues

### 4. Backup

- Set up database backups
- Backup environment variables
- Document deployment process
- Test disaster recovery

## 🚨 Troubleshooting

### Common Issues

1. **Build Failures**
   - Check Node.js version
   - Verify all dependencies are installed
   - Check for TypeScript errors

2. **Environment Variables**
   - Ensure all required variables are set
   - Check for typos in variable names
   - Verify values are correct

3. **Database Connection**
   - Check Supabase URL and keys
   - Verify database is accessible
   - Check RLS policies

4. **API Errors**
   - Check API routes are properly configured
   - Verify tRPC setup
   - Check authentication

### Debug Commands

```bash
# Check build locally
npm run build

# Test production build
npm run start

# Check types
npm run type-check

# Lint code
npm run lint
```

## 📊 Performance Optimization

### 1. Image Optimization

- Use Next.js Image component
- Configure Cloudinary transformations
- Implement lazy loading

### 2. Code Splitting

- Use dynamic imports
- Implement route-based splitting
- Optimize bundle size

### 3. Caching

- Set up CDN caching
- Implement API caching
- Use Redis for session storage

### 4. Database Optimization

- Add proper indexes
- Optimize queries
- Use connection pooling

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm run test
      
      - name: Build application
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🎉 Success!

Your CryptoCreator platform is now deployed and ready to revolutionize fashion with Web3!

### Next Steps

1. **Test Everything**: Verify all features work correctly
2. **Monitor Performance**: Set up monitoring and alerts
3. **Gather Feedback**: Collect user feedback and iterate
4. **Scale**: Plan for growth and scaling
5. **Marketing**: Launch your platform to the world!

---

**Happy Deploying! 🚀**

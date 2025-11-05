# Production Setup Guide

This guide will help you deploy your VantelHeart e-commerce application to production.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (or Supabase)
- Supabase account
- Stripe account (for payments)
- Cloudinary account (for image storage)
- Domain name and hosting provider

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/vantelheart"
DIRECT_URL="postgresql://username:password@localhost:5432/vantelheart"

# NextAuth
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-super-secret-nextauth-secret-key-here"

# Supabase
NEXT_PUBLIC_SUPABASE_URL="https://your-project-id.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"

# Stripe
STRIPE_PUBLIC_KEY="pk_live_your_stripe_public_key"
STRIPE_SECRET_KEY="sk_live_your_stripe_secret_key"
STRIPE_WEBHOOK_SECRET="whsec_your_stripe_webhook_secret"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your_cloudinary_cloud_name"
CLOUDINARY_API_KEY="your_cloudinary_api_key"
CLOUDINARY_API_SECRET="your_cloudinary_api_secret"

# Solana (Optional - for crypto payments)
SOLANA_RPC_URL="https://api.mainnet-beta.solana.com"
SOLANA_NETWORK="mainnet-beta"

# App Configuration
NODE_ENV="production"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
```

## Database Setup

### Option 1: Supabase (Recommended)

1. Create a new Supabase project
2. Run the SQL schema from `supabase-schema.sql`
3. Get your project URL and API keys from Supabase dashboard

### Option 2: PostgreSQL

1. Set up a PostgreSQL database
2. Run the Prisma migrations:
```bash
npm run db:migrate
```

## Deployment Steps

### 1. Build the Application

```bash
npm run build
```

### 2. Test the Build

```bash
npm run start
```

### 3. Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

### 4. Deploy to Other Platforms

#### Netlify
1. Build command: `npm run build`
2. Publish directory: `.next`
3. Add environment variables in Netlify dashboard

#### Railway
1. Connect your GitHub repository
2. Add environment variables
3. Deploy automatically

#### DigitalOcean App Platform
1. Create new app
2. Connect repository
3. Add environment variables
4. Deploy

## Security Checklist

- [ ] Change all default passwords and secrets
- [ ] Use HTTPS in production
- [ ] Set up proper CORS policies
- [ ] Enable rate limiting
- [ ] Set up monitoring and logging
- [ ] Regular security updates
- [ ] Database backups enabled

## Performance Optimization

- [ ] Enable Next.js Image Optimization
- [ ] Set up CDN for static assets
- [ ] Enable compression
- [ ] Optimize database queries
- [ ] Set up caching strategies

## Monitoring

### Recommended Tools

1. **Vercel Analytics** - Built-in analytics
2. **Sentry** - Error tracking
3. **LogRocket** - Session replay
4. **Uptime Robot** - Uptime monitoring

### Setup Sentry

1. Install Sentry:
```bash
npm install @sentry/nextjs
```

2. Add to `next.config.js`:
```javascript
const { withSentryConfig } = require('@sentry/nextjs');

module.exports = withSentryConfig({
  // Your existing config
}, {
  // Sentry options
});
```

## Testing

### Run Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Type checking
npm run type-check

# Linting
npm run lint
```

## Backup Strategy

1. **Database Backups**
   - Daily automated backups
   - Point-in-time recovery
   - Cross-region replication

2. **File Storage**
   - Cloudinary automatic backups
   - Version control for code

## SSL/TLS

Ensure your domain has a valid SSL certificate:
- Let's Encrypt (free)
- Cloudflare SSL
- Your hosting provider's SSL

## Domain Configuration

1. Point your domain to your hosting provider
2. Set up DNS records
3. Configure subdomains if needed
4. Set up redirects

## Post-Deployment

1. Test all functionality
2. Monitor error logs
3. Check performance metrics
4. Set up alerts
5. Update documentation

## Troubleshooting

### Common Issues

1. **Build Errors**
   - Check environment variables
   - Verify all dependencies are installed
   - Check TypeScript errors

2. **Database Connection Issues**
   - Verify connection strings
   - Check firewall settings
   - Ensure database is accessible

3. **Authentication Issues**
   - Verify NextAuth configuration
   - Check callback URLs
   - Verify secret keys

4. **Payment Issues**
   - Check Stripe keys
   - Verify webhook endpoints
   - Test in sandbox mode first

## Support

For additional help:
- Check the documentation
- Review error logs
- Contact support team
- Check GitHub issues

## Maintenance

### Regular Tasks

- [ ] Update dependencies monthly
- [ ] Monitor performance weekly
- [ ] Review security logs daily
- [ ] Backup verification weekly
- [ ] User feedback review monthly

### Updates

1. Test updates in staging
2. Deploy during low-traffic periods
3. Monitor after deployment
4. Rollback plan ready

This setup ensures your VantelHeart application is production-ready and secure!



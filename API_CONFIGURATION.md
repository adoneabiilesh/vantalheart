# API Configuration Guide

This project now supports multiple approaches for data fetching:

## 1. Direct Supabase Calls (Recommended for simplicity)

### Setup
1. Add these environment variables to your `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL="your_supabase_url_here"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your_supabase_anon_key_here"
SUPABASE_SERVICE_ROLE_KEY="your_supabase_service_role_key_here"
```

2. Use the direct Supabase API:
```typescript
import { productApi } from '@/lib/supabase-client'
import { useFeaturedProducts } from '@/hooks/useSupabase'

// In a component
const { data: products, loading, error } = useFeaturedProducts()
```

### Benefits
- ✅ Simpler setup
- ✅ No tRPC complexity
- ✅ Direct database access
- ✅ Better performance for simple queries
- ✅ Easier debugging

## 2. tRPC (For complex business logic)

### Setup
1. Add this environment variable to your `.env.local`:
```env
NEXT_PUBLIC_USE_TRPC="true"
```

2. Use tRPC hooks:
```typescript
import { trpc } from '@/lib/trpc'

// In a component
const { data: products, isLoading, error } = trpc.shop.getFeaturedProducts.useQuery()
```

### Benefits
- ✅ Type safety end-to-end
- ✅ Better for complex business logic
- ✅ Built-in caching with React Query
- ✅ Middleware support (auth, validation)

## 3. Hybrid Approach (Best of both worlds)

### Setup
1. Add this environment variable to your `.env.local`:
```env
NEXT_PUBLIC_USE_TRPC="false"  # or "true" to use tRPC
```

2. Use the hybrid API:
```typescript
import { hybridProductApi } from '@/lib/hybrid-api'

// Automatically switches between tRPC and direct Supabase based on env var
const products = await hybridProductApi.getFeaturedProducts()
```

## Migration Guide

### From tRPC to Direct Supabase

1. **Replace tRPC hooks with Supabase hooks:**
```typescript
// Before (tRPC)
const { data: products } = trpc.shop.getFeaturedProducts.useQuery()

// After (Direct Supabase)
const { data: products, loading, error } = useFeaturedProducts()
```

2. **Replace tRPC mutations with direct API calls:**
```typescript
// Before (tRPC)
const searchMutation = trpc.shop.searchProducts.useMutation()

// After (Direct Supabase)
const { searchProducts, loading, error } = useProductMutations()
```

### From Direct Supabase to tRPC

1. **Add tRPC procedures for your Supabase operations**
2. **Use tRPC hooks instead of direct API calls**
3. **Set `NEXT_PUBLIC_USE_TRPC="true"`**

## Troubleshooting

### Common Issues

1. **tRPC Context Errors**
   - Make sure your tRPC context is properly configured
   - Check that all required dependencies are installed

2. **Supabase Connection Issues**
   - Verify your environment variables are correct
   - Check that your Supabase project is active

3. **Type Errors**
   - Make sure your TypeScript types are up to date
   - Run `npm run type-check` to verify types

### Performance Tips

1. **Use Direct Supabase for:**
   - Simple CRUD operations
   - Real-time subscriptions
   - File uploads

2. **Use tRPC for:**
   - Complex business logic
   - Multi-step operations
   - Operations requiring middleware

## Examples

See the following files for complete examples:
- `src/components/supabase-example.tsx` - Direct Supabase usage
- `src/hooks/useSupabase.ts` - React hooks for Supabase
- `src/lib/hybrid-api.ts` - Hybrid approach
- `src/server/routers/shop.ts` - tRPC router with Supabase



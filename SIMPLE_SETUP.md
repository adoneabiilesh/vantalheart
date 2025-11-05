# Simple Supabase Setup

This project now uses direct Supabase calls - much simpler than tRPC!

## Quick Setup

1. **Add these environment variables to your `.env.local` file:**

```env
NEXT_PUBLIC_SUPABASE_URL="your_supabase_project_url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your_supabase_anon_key"
```

2. **That's it!** No complex tRPC setup needed.

## How to Use

### In Components
```typescript
import { useFeaturedProducts, useProducts, useSearch } from '@/hooks/useApi'

function MyComponent() {
  const { data: products, loading, error } = useFeaturedProducts()
  
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <div>
      {products?.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  )
}
```

### Direct API Calls
```typescript
import { api } from '@/lib/supabase'

// Get all products
const products = await api.getProducts()

// Search products
const results = await api.searchProducts('search term')

// Get single product
const product = await api.getProduct('product-id')
```

## Available Hooks

- `useProducts()` - Get all products
- `useFeaturedProducts()` - Get featured products (first 8 active)
- `useProduct(id)` - Get single product by ID
- `useNFTDrops()` - Get all NFT drops
- `useSearch()` - Search products (manual trigger)

## Available API Functions

- `api.getProducts()`
- `api.getFeaturedProducts()`
- `api.getProduct(id)`
- `api.searchProducts(term)`
- `api.getNFTDrops()`

## Database Schema Expected

Make sure your Supabase database has these tables:

### Product Table
```sql
CREATE TABLE Product (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL NOT NULL,
  image TEXT,
  category TEXT,
  status TEXT DEFAULT 'ACTIVE',
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);
```

### NFTDrop Table
```sql
CREATE TABLE NFTDrop (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image TEXT,
  price DECIMAL NOT NULL,
  maxSupply INTEGER,
  currentSupply INTEGER DEFAULT 0,
  status TEXT DEFAULT 'ACTIVE',
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);
```

## What Was Removed

- ❌ Complex tRPC setup
- ❌ Hybrid API approach
- ❌ Multiple configuration files
- ❌ Complex error handling

## What You Get

- ✅ Simple, direct Supabase calls
- ✅ Easy-to-use React hooks
- ✅ Clean, readable code
- ✅ Fast performance
- ✅ Easy debugging

## Need Help?

1. Check your Supabase environment variables
2. Make sure your database tables exist
3. Check the browser console for errors
4. Verify your Supabase project is active

That's it! Much simpler than before. 🎉



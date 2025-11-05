// Production-ready Supabase client setup
import { createClient } from '@supabase/supabase-js'
import { AppError, NotFoundError, logError } from './error-handler'

// Validate environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.warn('Missing Supabase environment variables - using fallback values')
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseKey || 'placeholder-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  }
)

// Type definitions
export interface Product {
  id: string
  name: string
  description: string
  price: number
  sale_price?: number
  images: string[]
  stock: number
  category: string
  nfc_enabled: boolean
  nfc_chip_id?: string
  nft_token_id?: string
  nft_contract?: string
  exclusive_content?: string
  creator_id: string
  published: boolean
  created_at: string
  updated_at: string
}

export interface NFTDrop {
  id: string
  name: string
  description: string
  total_supply: number
  mint_price: number
  drop_date: string
  exclusive_access: string[]
  discount_percentage?: number
  creator_id: string
  contract_address?: string
  published: boolean
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  email: string
  email_verified?: string
  image?: string
  name?: string
  username?: string
  bio?: string
  avatar?: string
  wallet_address?: string
  role: 'CONSUMER' | 'CREATOR' | 'ADMIN'
  verified: boolean
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string
  total_amount: number
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED'
  payment_method?: string
  payment_id?: string
  shipping_address?: any
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  created_at: string
}

export interface Review {
  id: string
  user_id: string
  product_id: string
  rating: number
  comment?: string
  created_at: string
  updated_at: string
}

export interface Notification {
  id: string
  user_id: string
  type: 'ORDER_UPDATE' | 'PRODUCT_UPDATE' | 'NFT_DROP' | 'VERIFICATION' | 'PAYMENT'
  title: string
  message: string
  read: boolean
  created_at: string
}

// Production-ready API functions with error handling
export const api = {
  // Get all products with pagination
  async getProducts(page: number = 1, limit: number = 20) {
    try {
      const from = (page - 1) * limit
      const to = from + limit - 1

      const { data, error, count } = await supabase
        .from('products')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(from, to)
      
      if (error) {
        logError(new Error(error.message), { operation: 'getProducts', page, limit })
        throw new AppError('Failed to fetch products', 500)
      }

      return {
        data: data || [],
        total: count || 0,
        page,
        limit,
        totalPages: Math.ceil((count || 0) / limit)
      }
    } catch (error) {
      if (error instanceof AppError) throw error
      logError(error as Error, { operation: 'getProducts' })
      throw new AppError('Failed to fetch products', 500)
    }
  },

  // Get featured products (first 8 active products)
  async getFeaturedProducts() {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('published', true)
        .limit(8)
        .order('created_at', { ascending: false })
      
      if (error) {
        logError(new Error(error.message), { operation: 'getFeaturedProducts' })
        throw new AppError('Failed to fetch featured products', 500)
      }

      return data || []
    } catch (error) {
      if (error instanceof AppError) throw error
      logError(error as Error, { operation: 'getFeaturedProducts' })
      throw new AppError('Failed to fetch featured products', 500)
    }
  },

  // Get single product
  async getProduct(id: string) {
    try {
      if (!id) {
        throw new AppError('Product ID is required', 400)
      }

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) {
        if (error.code === 'PGRST116') {
          throw new NotFoundError('Product not found')
        }
        logError(new Error(error.message), { operation: 'getProduct', id })
        throw new AppError('Failed to fetch product', 500)
      }

      return data
    } catch (error) {
      if (error instanceof AppError) throw error
      logError(error as Error, { operation: 'getProduct', id })
      throw new AppError('Failed to fetch product', 500)
    }
  },

  // Search products with validation
  async searchProducts(searchTerm: string, page: number = 1, limit: number = 20) {
    try {
      if (!searchTerm || searchTerm.trim().length < 2) {
        throw new AppError('Search term must be at least 2 characters', 400)
      }

      const from = (page - 1) * limit
      const to = from + limit - 1

      const { data, error, count } = await supabase
        .from('products')
        .select('*', { count: 'exact' })
        .or(`name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`)
        .order('created_at', { ascending: false })
        .range(from, to)
      
      if (error) {
        logError(new Error(error.message), { operation: 'searchProducts', searchTerm })
        throw new AppError('Failed to search products', 500)
      }

      return {
        data: data || [],
        total: count || 0,
        page,
        limit,
        totalPages: Math.ceil((count || 0) / limit),
        searchTerm
      }
    } catch (error) {
      if (error instanceof AppError) throw error
      logError(error as Error, { operation: 'searchProducts', searchTerm })
      throw new AppError('Failed to search products', 500)
    }
  },

  // Get NFT drops with pagination
  async getNFTDrops(page: number = 1, limit: number = 20) {
    try {
      const from = (page - 1) * limit
      const to = from + limit - 1

      const { data, error, count } = await supabase
        .from('nft_drops')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(from, to)
      
      if (error) {
        logError(new Error(error.message), { operation: 'getNFTDrops', page, limit })
        throw new AppError('Failed to fetch NFT drops', 500)
      }

      return {
        data: data || [],
        total: count || 0,
        page,
        limit,
        totalPages: Math.ceil((count || 0) / limit)
      }
    } catch (error) {
      if (error instanceof AppError) throw error
      logError(error as Error, { operation: 'getNFTDrops' })
      throw new AppError('Failed to fetch NFT drops', 500)
    }
  },

  // Get single NFT drop
  async getNFTDrop(id: string) {
    try {
      if (!id) {
        throw new AppError('NFT Drop ID is required', 400)
      }

      const { data, error } = await supabase
        .from('nft_drops')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) {
        if (error.code === 'PGRST116') {
          throw new NotFoundError('NFT Drop not found')
        }
        logError(new Error(error.message), { operation: 'getNFTDrop', id })
        throw new AppError('Failed to fetch NFT drop', 500)
      }

      return data
    } catch (error) {
      if (error instanceof AppError) throw error
      logError(error as Error, { operation: 'getNFTDrop', id })
      throw new AppError('Failed to fetch NFT drop', 500)
    }
  }
}
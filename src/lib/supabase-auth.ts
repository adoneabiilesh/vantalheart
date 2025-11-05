import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// User types
export interface User {
  id: string
  email: string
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

export interface AuthUser {
  id: string
  email: string
  user_metadata: {
    name?: string
    username?: string
    bio?: string
    avatar?: string
    role?: 'CONSUMER' | 'CREATOR' | 'ADMIN'
  }
}

// Authentication functions
export const auth = {
  // Sign up with email
  async signUp(email: string, password: string, userData: Partial<User>) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: userData.name,
          username: userData.username,
          bio: userData.bio,
          role: userData.role || 'CONSUMER'
        }
      }
    })

    if (error) throw error

    // Create user profile in our users table
    if (data.user) {
      const { error: profileError } = await supabase
        .from('users')
        .insert({
          id: data.user.id,
          email: data.user.email!,
          name: userData.name,
          username: userData.username,
          bio: userData.bio,
          role: userData.role || 'CONSUMER',
          verified: false
        })

      if (profileError) {
        console.error('Error creating user profile:', profileError)
      }
    }

    return data
  },

  // Sign in with email
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) throw error
    return data
  },

  // Sign out
  async signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  // Get current user
  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) throw error
    return user
  },

  // Get user profile
  async getUserProfile(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) throw error
    return data
  },

  // Update user profile
  async updateUserProfile(userId: string, updates: Partial<User>) {
    const { data, error } = await supabase
      .from('users')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Listen to auth changes
  onAuthStateChange(callback: (user: AuthUser | null) => void) {
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(session?.user as AuthUser || null)
    })
  }
}

// Database functions
export const db = {
  // Products
  async getProducts(page = 1, limit = 24) {
    const from = (page - 1) * limit
    const to = from + limit - 1

    const { data, error, count } = await supabase
      .from('products')
      .select('*', { count: 'exact' })
      .eq('published', true)
      .range(from, to)
      .order('created_at', { ascending: false })

    if (error) throw error

    return {
      data: data || [],
      totalPages: Math.ceil((count || 0) / limit),
      currentPage: page
    }
  },

  async getProduct(id: string) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  async searchProducts(query: string, page = 1, limit = 24) {
    const from = (page - 1) * limit
    const to = from + limit - 1

    const { data, error, count } = await supabase
      .from('products')
      .select('*', { count: 'exact' })
      .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
      .eq('published', true)
      .range(from, to)

    if (error) throw error

    return {
      data: data || [],
      totalPages: Math.ceil((count || 0) / limit),
      currentPage: page
    }
  },

  // Users
  async getUsers(page = 1, limit = 24) {
    const from = (page - 1) * limit
    const to = from + limit - 1

    const { data, error, count } = await supabase
      .from('users')
      .select('*', { count: 'exact' })
      .range(from, to)
      .order('created_at', { ascending: false })

    if (error) throw error

    return {
      data: data || [],
      totalPages: Math.ceil((count || 0) / limit),
      currentPage: page
    }
  },

  async getUser(id: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  // Orders
  async getOrders(userId: string, page = 1, limit = 24) {
    const from = (page - 1) * limit
    const to = from + limit - 1

    const { data, error, count } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (
          *,
          products (*)
        )
      `, { count: 'exact' })
      .eq('user_id', userId)
      .range(from, to)
      .order('created_at', { ascending: false })

    if (error) throw error

    return {
      data: data || [],
      totalPages: Math.ceil((count || 0) / limit),
      currentPage: page
    }
  },

  // Products by creator
  async getProductsByCreator(creatorId: string, page = 1, limit = 24) {
    const from = (page - 1) * limit
    const to = from + limit - 1

    const { data, error, count } = await supabase
      .from('products')
      .select('*', { count: 'exact' })
      .eq('creator_id', creatorId)
      .range(from, to)
      .order('created_at', { ascending: false })

    if (error) throw error

    return {
      data: data || [],
      totalPages: Math.ceil((count || 0) / limit),
      currentPage: page
    }
  },

  // Update user profile
  async updateUserProfile(userId: string, updates: Partial<User>) {
    const { data, error } = await supabase
      .from('users')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return data
  }
}

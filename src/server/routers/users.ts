import { z } from 'zod';
import { createTRPCRouter, publicProcedure, protectedProcedure } from '../trpc';
import { db } from '@/lib/supabase-auth';

export const usersRouter = createTRPCRouter({
  // Get user profile
  getProfile: protectedProcedure
    .query(async ({ ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      return await db.getUser(user.user.id);
    }),

  // Update user profile
  updateProfile: protectedProcedure
    .input(z.object({
      name: z.string().optional(),
      username: z.string().optional(),
      bio: z.string().optional(),
      avatar: z.string().optional(),
      walletAddress: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      return await db.updateUserProfile(user.user.id, {
        ...input,
        wallet_address: input.walletAddress,
      });
    }),

  // Get all users (admin only)
  getAll: protectedProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(24),
      role: z.enum(['CONSUMER', 'CREATOR', 'ADMIN']).optional(),
    }))
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      // Check if user is admin
      const { data: userData } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.user.id)
        .single();

      if (userData?.role !== 'ADMIN') {
        throw new Error('Unauthorized');
      }

      return await db.getUsers(input.page, input.limit);
    }),

  // Get creators
  getCreators: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(24),
    }))
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data, error, count } = await supabase
        .from('users')
        .select('*', { count: 'exact' })
        .eq('role', 'CREATOR')
        .eq('verified', true)
        .range((input.page - 1) * input.limit, input.page * input.limit - 1)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return {
        data: data || [],
        totalPages: Math.ceil((count || 0) / input.limit),
        currentPage: input.page,
      };
    }),

  // Get creator by ID
  getCreatorById: publicProcedure
    .input(z.string())
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', input)
        .eq('role', 'CREATOR')
        .single();

      if (error) throw error;
      return data;
    }),

  // Get creator stats
  getCreatorStats: publicProcedure
    .input(z.string())
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      
      // Get creator info
      const { data: creator } = await supabase
        .from('users')
        .select('*')
        .eq('id', input)
        .eq('role', 'CREATOR')
        .single();

      if (!creator) throw new Error('Creator not found');

      // Get product count
      const { count: totalProducts } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('creator_id', input)
        .eq('published', true);

      // Get total sales
      const { data: salesData } = await supabase
        .from('order_items')
        .select('price, quantity')
        .in('product_id', 
          supabase
            .from('products')
            .select('id')
            .eq('creator_id', input)
        );

      const totalSales = salesData?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;

      // Get average rating
      const { data: reviewsData } = await supabase
        .from('reviews')
        .select('rating')
        .in('product_id', 
          supabase
            .from('products')
            .select('id')
            .eq('creator_id', input)
        );

      const avgRating = reviewsData?.length 
        ? reviewsData.reduce((sum, review) => sum + review.rating, 0) / reviewsData.length
        : 0;

      return {
        totalProducts: totalProducts || 0,
        totalSales: Math.round(totalSales * 100) / 100,
        rating: Math.round(avgRating * 10) / 10,
        totalFollowers: 0, // This would need a followers table
        views: 0, // This would need a views tracking table
        likes: 0, // This would need a likes table
      };
    }),

  // Verify creator
  verifyCreator: protectedProcedure
    .input(z.string())
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      // Check if user is admin
      const { data: userData } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.user.id)
        .single();

      if (userData?.role !== 'ADMIN') {
        throw new Error('Unauthorized');
      }

      const { data, error } = await supabase
        .from('users')
        .update({ verified: true })
        .eq('id', input)
        .eq('role', 'CREATOR')
        .select()
        .single();

      if (error) throw error;
      return data;
    }),
});


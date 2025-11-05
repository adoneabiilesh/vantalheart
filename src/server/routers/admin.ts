import { z } from 'zod';
import { createTRPCRouter, adminProcedure } from '@/server/trpc';
import { supabase } from '@/lib/supabase';

export const adminRouter = createTRPCRouter({
  verifyCreator: adminProcedure
    .input(z.object({
      userId: z.string(),
      verified: z.boolean(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { data: user, error: userError } = await supabase
        .from('users')
        .update({ 
          verified: input.verified,
          updated_at: new Date().toISOString()
        })
        .eq('id', input.userId)
        .select()
        .single();

      if (userError) throw new Error('Failed to update user');

      // Create notification for the user
      const { error: notificationError } = await supabase
        .from('notifications')
        .insert({
          user_id: input.userId,
          type: 'VERIFICATION',
          title: input.verified ? 'Account Verified' : 'Verification Rejected',
          message: input.verified 
            ? 'Your creator account has been verified! You can now access exclusive features.'
            : 'Your verification request was not approved. Please contact support for more information.',
        });

      if (notificationError) throw new Error('Failed to create notification');

      return user;
    }),

  getPlatformStats: adminProcedure
    .query(async ({ ctx }) => {
      const [
        { count: totalUsers },
        { count: totalCreators },
        { count: totalProducts },
        { count: totalOrders },
        { data: revenueData },
        { count: pendingVerifications },
        { data: recentUsers },
        { data: topCreators },
      ] = await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }),
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'CREATOR'),
        supabase.from('products').select('*', { count: 'exact', head: true }).eq('published', true),
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('total_amount').in('status', ['DELIVERED', 'SHIPPED']),
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'CREATOR').eq('verified', false),
        supabase.from('users').select('id, name, email, role, created_at').order('created_at', { ascending: false }).limit(10),
        supabase.from('users').select('id, name, email, role, created_at').eq('role', 'CREATOR').order('created_at', { ascending: false }).limit(10),
      ]);

      const totalRevenue = revenueData?.reduce((sum, order) => sum + (order.total_amount || 0), 0) || 0;

      return {
        totalUsers: totalUsers || 0,
        totalCreators: totalCreators || 0,
        totalProducts: totalProducts || 0,
        totalOrders: totalOrders || 0,
        totalRevenue,
        pendingVerifications: pendingVerifications || 0,
        recentUsers: recentUsers || [],
        topCreators: topCreators || [],
      };
    }),

  getAllUsers: adminProcedure
    .input(z.object({
      role: z.enum(['CONSUMER', 'CREATOR', 'ADMIN']).optional(),
      verified: z.boolean().optional(),
      limit: z.number().int().min(1).max(100).default(20),
      offset: z.number().int().min(0).default(0),
    }))
    .query(async ({ ctx, input }) => {
      let query = supabase
        .from('users')
        .select('id, name, email, username, role, verified, created_at')
        .order('created_at', { ascending: false })
        .range(input.offset, input.offset + input.limit - 1);

      if (input.role) {
        query = query.eq('role', input.role);
      }
      if (input.verified !== undefined) {
        query = query.eq('verified', input.verified);
      }

      const { data: users, error, count } = await query;

      if (error) throw new Error('Failed to fetch users');

      return { users: users || [], total: count || 0 };
    }),

  getAllProducts: adminProcedure
    .input(z.object({
      published: z.boolean().optional(),
      limit: z.number().int().min(1).max(100).default(20),
      offset: z.number().int().min(0).default(0),
    }))
    .query(async ({ ctx, input }) => {
      let query = supabase
        .from('products')
        .select(`
          *,
          creator:users!products_creator_id_fkey(id, username, verified)
        `)
        .order('created_at', { ascending: false })
        .range(input.offset, input.offset + input.limit - 1);

      if (input.published !== undefined) {
        query = query.eq('published', input.published);
      }

      const { data: products, error, count } = await query;

      if (error) throw new Error('Failed to fetch products');

      return { products: products || [], total: count || 0 };
    }),

  updateProductStatus: adminProcedure
    .input(z.object({
      productId: z.string(),
      published: z.boolean(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { data: product, error: productError } = await supabase
        .from('products')
        .update({ 
          published: input.published,
          updated_at: new Date().toISOString()
        })
        .eq('id', input.productId)
        .select(`
          *,
          creator:users!products_creator_id_fkey(id, username)
        `)
        .single();

      if (productError) throw new Error('Failed to update product');

      // Create notification for the creator
      const { error: notificationError } = await supabase
        .from('notifications')
        .insert({
          user_id: product.creator_id,
          type: 'PRODUCT_UPDATE',
          title: input.published ? 'Product Approved' : 'Product Rejected',
          message: input.published 
            ? `Your product "${product.name}" has been approved and is now live!`
            : `Your product "${product.name}" was not approved for publication.`,
        });

      if (notificationError) throw new Error('Failed to create notification');

      return product;
    }),
});

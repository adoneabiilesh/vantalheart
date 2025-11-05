import { z } from 'zod';
import { createTRPCRouter, publicProcedure } from '@/server/trpc';
import { supabase } from '@/lib/supabase';
import { TRPCError } from '@trpc/server';

export const shopSupabaseRouter = createTRPCRouter({
  getFeaturedProducts: publicProcedure
    .query(async () => {
      try {
        const { data: products, error } = await supabase
          .from('products')
          .select('*')
          .eq('published', true)
          .limit(8);
        
        if (error) {
          throw new TRPCError({
            code: 'INTERNAL_SERVER_ERROR',
            message: 'Failed to fetch featured products',
          });
        }

        return products || [];
      } catch (error) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to fetch featured products',
        });
      }
    }),

  searchProducts: publicProcedure
    .input(z.object({
      query: z.string().optional(),
      category: z.string().optional(),
      sortBy: z.enum(['newest', 'oldest', 'price-low', 'price-high']).optional(),
    }))
    .query(async ({ input }) => {
      try {
        let query = supabase.from('products').select('*');

        if (input.query) {
          query = query.or(`name.ilike.%${input.query}%,description.ilike.%${input.query}%`);
        }

        if (input.category) {
          query = query.eq('category', input.category);
        }

        if (input.sortBy) {
          switch (input.sortBy) {
            case 'newest':
              query = query.order('created_at', { ascending: false });
              break;
            case 'oldest':
              query = query.order('created_at', { ascending: true });
              break;
            case 'price-low':
              query = query.order('price', { ascending: true });
              break;
            case 'price-high':
              query = query.order('price', { ascending: false });
              break;
          }
        }

        const { data: products, error } = await query;

        if (error) {
          throw new TRPCError({
            code: 'INTERNAL_SERVER_ERROR',
            message: 'Failed to search products',
          });
        }

        return products || [];
      } catch (error) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to search products',
        });
      }
    }),

  getProductById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      try {
        const { data: product, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', input.id)
          .single();

        if (error) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'Product not found',
          });
        }

        return product;
      } catch (error) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to fetch product',
        });
      }
    }),
});
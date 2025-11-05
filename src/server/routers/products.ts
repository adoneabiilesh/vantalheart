import { z } from 'zod';
import { createTRPCRouter, publicProcedure, protectedProcedure } from '../trpc';
import { db } from '@/lib/supabase-auth';

export const productsRouter = createTRPCRouter({
  // Get all products with pagination
  getAll: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(24),
      category: z.string().optional(),
      search: z.string().optional(),
    }))
    .query(async ({ input }) => {
      const { page, limit, category, search } = input;
      
      if (search) {
        return await db.searchProducts(search, page, limit);
      }
      
      return await db.getProducts(page, limit);
    }),

  // Get single product by ID
  getById: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return await db.getProduct(input);
    }),

  // Get products by creator
  getByCreator: publicProcedure
    .input(z.object({
      creatorId: z.string(),
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(24),
    }))
    .query(async ({ input }) => {
      return await db.getProductsByCreator(input.creatorId, input.page, input.limit);
    }),

  // Create new product
  create: protectedProcedure
    .input(z.object({
      name: z.string().min(1),
      description: z.string().min(1),
      price: z.number().min(0),
      salePrice: z.number().min(0).optional(),
      images: z.array(z.string()).default([]),
      category: z.string().min(1),
      nfcEnabled: z.boolean().default(false),
      nfcChipId: z.string().optional(),
      nftTokenId: z.string().optional(),
      nftContract: z.string().optional(),
      exclusiveContent: z.string().optional(),
      published: z.boolean().default(false),
    }))
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('products')
        .insert({
          ...input,
          creator_id: user.user.id,
          nfc_enabled: input.nfcEnabled,
          nfc_chip_id: input.nfcChipId,
          nft_token_id: input.nftTokenId,
          nft_contract: input.nftContract,
          exclusive_content: input.exclusiveContent,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }),

  // Update product
  update: protectedProcedure
    .input(z.object({
      id: z.string(),
      name: z.string().min(1).optional(),
      description: z.string().min(1).optional(),
      price: z.number().min(0).optional(),
      salePrice: z.number().min(0).optional(),
      images: z.array(z.string()).optional(),
      category: z.string().min(1).optional(),
      nfcEnabled: z.boolean().optional(),
      nfcChipId: z.string().optional(),
      nftTokenId: z.string().optional(),
      nftContract: z.string().optional(),
      exclusiveContent: z.string().optional(),
      published: z.boolean().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      const { id, ...updateData } = input;

      const { data, error } = await supabase
        .from('products')
        .update({
          ...updateData,
          nfc_enabled: updateData.nfcEnabled,
          nfc_chip_id: updateData.nfcChipId,
          nft_token_id: updateData.nftTokenId,
          nft_contract: updateData.nftContract,
          exclusive_content: updateData.exclusiveContent,
        })
        .eq('id', id)
        .eq('creator_id', user.user.id) // Ensure user owns the product
        .select()
        .single();

      if (error) throw error;
      return data;
    }),

  // Delete product
  delete: protectedProcedure
    .input(z.string())
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', input)
        .eq('creator_id', user.user.id); // Ensure user owns the product

      if (error) throw error;
      return { success: true };
    }),

  // Get product statistics
  getStats: protectedProcedure
    .query(async ({ ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      // Get total products
      const { count: totalProducts } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('creator_id', user.user.id);

      // Get published products
      const { count: publishedProducts } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('creator_id', user.user.id)
        .eq('published', true);

      // Get total sales (from order_items)
      const { data: salesData } = await supabase
        .from('order_items')
        .select('price, quantity')
        .in('product_id', 
          supabase
            .from('products')
            .select('id')
            .eq('creator_id', user.user.id)
        );

      const totalSales = salesData?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;

      return {
        totalProducts: totalProducts || 0,
        publishedProducts: publishedProducts || 0,
        totalSales: Math.round(totalSales * 100) / 100,
      };
    }),
});


import { z } from 'zod';
import { createTRPCRouter, publicProcedure, protectedProcedure, creatorProcedure, adminProcedure } from '@/server/trpc';
import { generateNFCChip } from '@/lib/nfc';
import { deployNFTContract } from '@/lib/nft';
import { supabase } from '@/lib/supabase';

export const creatorRouter = createTRPCRouter({
  updateProfile: creatorProcedure
    .input(z.object({
      username: z.string().min(3).max(20).optional(),
      bio: z.string().max(500).optional(),
      avatar: z.string().url().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { data: updatedUser, error } = await supabase
        .from('users')
        .update({
          ...input,
          updated_at: new Date().toISOString()
        })
        .eq('id', ctx.session.user.id)
        .select()
        .single();

      if (error) throw new Error('Failed to update profile');
      return updatedUser;
    }),

  createProduct: creatorProcedure
    .input(z.object({
      name: z.string().min(1).max(100),
      description: z.string().min(1).max(2000),
      price: z.number().positive(),
      salePrice: z.number().positive().optional(),
      images: z.array(z.string().url()),
      stock: z.number().int().min(0),
      category: z.string().min(1),
      nfcEnabled: z.boolean().default(false),
      exclusiveContent: z.string().url().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      let nfcChipId: string | undefined;
      
      if (input.nfcEnabled) {
        nfcChipId = await generateNFCChip({
          productName: input.name,
          creatorId: ctx.session.user.id,
        });
      }

      const { data: product, error } = await supabase
        .from('products')
        .insert({
          name: input.name,
          description: input.description,
          price: input.price,
          sale_price: input.salePrice,
          images: input.images,
          stock: input.stock,
          category: input.category,
          nfc_enabled: input.nfcEnabled,
          nfc_chip_id: nfcChipId,
          exclusive_content: input.exclusiveContent,
          creator_id: ctx.session.user.id,
          published: false
        })
        .select()
        .single();

      if (error) throw new Error('Failed to create product');
      return product;
    }),

  createNFTDrop: creatorProcedure
    .input(z.object({
      name: z.string().min(1).max(100),
      description: z.string().min(1).max(2000),
      totalSupply: z.number().int().positive(),
      mintPrice: z.number().positive(),
      dropDate: z.date(),
      exclusiveAccess: z.array(z.string()),
      discountPercentage: z.number().min(0).max(100).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const contractAddress = await deployNFTContract({
        name: input.name,
        symbol: input.name.replace(/\s+/g, '').toUpperCase(),
        totalSupply: input.totalSupply,
        mintPrice: input.mintPrice,
        creatorId: ctx.session.user.id,
      });

      const { data: nftDrop, error } = await supabase
        .from('nft_drops')
        .insert({
          name: input.name,
          description: input.description,
          total_supply: input.totalSupply,
          mint_price: input.mintPrice,
          drop_date: input.dropDate.toISOString(),
          exclusive_access: input.exclusiveAccess,
          discount_percentage: input.discountPercentage,
          creator_id: ctx.session.user.id,
          contract_address: contractAddress,
          published: false
        })
        .select()
        .single();

      if (error) throw new Error('Failed to create NFT drop');
      return nftDrop;
    }),

  getMyProducts: creatorProcedure
    .query(async ({ ctx }) => {
      const { data: products, error } = await supabase
        .from('products')
        .select('*')
        .eq('creator_id', ctx.session.user.id)
        .order('created_at', { ascending: false });

      if (error) throw new Error('Failed to fetch products');
      return products || [];
    }),

  getMyNFTDrops: creatorProcedure
    .query(async ({ ctx }) => {
      const { data: nftDrops, error } = await supabase
        .from('nft_drops')
        .select('*')
        .eq('creator_id', ctx.session.user.id)
        .order('created_at', { ascending: false });

      if (error) throw new Error('Failed to fetch NFT drops');
      return nftDrops || [];
    }),
});

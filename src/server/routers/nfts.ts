import { z } from 'zod';
import { createTRPCRouter, publicProcedure, protectedProcedure } from '../trpc';

export const nftsRouter = createTRPCRouter({
  // Get all NFT collections
  getCollections: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(24),
    }))
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { page, limit } = input;
      
      const { data, error, count } = await supabase
        .from('nft_collections')
        .select(`
          *,
          creator:users!nft_collections_creator_id_fkey(name, username, avatar)
        `)
        .range((page - 1) * limit, page * limit - 1)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return {
        data: data || [],
        totalPages: Math.ceil((count || 0) / limit),
        currentPage: page,
      };
    }),

  // Get single NFT collection
  getCollectionById: publicProcedure
    .input(z.string())
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      
      const { data, error } = await supabase
        .from('nft_collections')
        .select(`
          *,
          creator:users!nft_collections_creator_id_fkey(name, username, avatar)
        `)
        .eq('id', input)
        .single();

      if (error) throw error;
      return data;
    }),

  // Get NFTs by collection
  getNFTsByCollection: publicProcedure
    .input(z.object({
      collectionId: z.string(),
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(24),
    }))
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { collectionId, page, limit } = input;
      
      const { data, error, count } = await supabase
        .from('nfts')
        .select(`
          *,
          creator:users!nfts_creator_id_fkey(name, username, avatar),
          collection:nft_collections!nfts_collection_id_fkey(name, floor_price, volume)
        `)
        .eq('collection_id', collectionId)
        .range((page - 1) * limit, page * limit - 1)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return {
        data: data || [],
        totalPages: Math.ceil((count || 0) / limit),
        currentPage: page,
      };
    }),

  // Get all NFTs with filters
  getAllNFTs: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(24),
      collectionId: z.string().optional(),
      search: z.string().optional(),
      sortBy: z.enum(['price-low', 'price-high', 'recent', 'popular']).default('recent'),
    }))
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { page, limit, collectionId, search, sortBy } = input;
      
      let query = supabase
        .from('nfts')
        .select(`
          *,
          creator:users!nfts_creator_id_fkey(name, username, avatar),
          collection:nft_collections!nfts_collection_id_fkey(name, floor_price, volume)
        `);

      // Apply filters
      if (collectionId) {
        query = query.eq('collection_id', collectionId);
      }

      if (search) {
        query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
      }

      // Apply sorting
      switch (sortBy) {
        case 'price-low':
          query = query.order('price', { ascending: true });
          break;
        case 'price-high':
          query = query.order('price', { ascending: false });
          break;
        case 'popular':
          query = query.order('views', { ascending: false });
          break;
        case 'recent':
        default:
          query = query.order('created_at', { ascending: false });
          break;
      }

      const { data, error, count } = await query
        .range((page - 1) * limit, page * limit - 1);

      if (error) throw error;

      return {
        data: data || [],
        totalPages: Math.ceil((count || 0) / limit),
        currentPage: page,
      };
    }),

  // Get single NFT
  getNFTById: publicProcedure
    .input(z.string())
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      
      const { data, error } = await supabase
        .from('nfts')
        .select(`
          *,
          creator:users!nfts_creator_id_fkey(name, username, avatar),
          collection:nft_collections!nfts_collection_id_fkey(name, floor_price, volume)
        `)
        .eq('id', input)
        .single();

      if (error) throw error;
      return data;
    }),

  // Like/Unlike NFT
  toggleLike: protectedProcedure
    .input(z.string())
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      // Check if already liked
      const { data: existingLike } = await supabase
        .from('nft_likes')
        .select('id')
        .eq('nft_id', input)
        .eq('user_id', user.user.id)
        .single();

      if (existingLike) {
        // Unlike
        const { error } = await supabase
          .from('nft_likes')
          .delete()
          .eq('nft_id', input)
          .eq('user_id', user.user.id);

        if (error) throw error;

        // Decrement likes count
        await supabase.rpc('decrement_nft_likes', { nft_id: input });
      } else {
        // Like
        const { error } = await supabase
          .from('nft_likes')
          .insert({
            nft_id: input,
            user_id: user.user.id,
          });

        if (error) throw error;

        // Increment likes count
        await supabase.rpc('increment_nft_likes', { nft_id: input });
      }

      return { success: true };
    }),

  // Create NFT collection
  createCollection: protectedProcedure
    .input(z.object({
      name: z.string().min(1),
      description: z.string().optional(),
      image: z.string().optional(),
      contractAddress: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('nft_collections')
        .insert({
          ...input,
          contract_address: input.contractAddress,
          creator_id: user.user.id,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }),

  // Create NFT
  createNFT: protectedProcedure
    .input(z.object({
      name: z.string().min(1),
      description: z.string().optional(),
      image: z.string().optional(),
      price: z.number().min(0),
      collectionId: z.string(),
      rarity: z.enum(['Common', 'Rare', 'Epic', 'Legendary']).default('Common'),
      nfcEnabled: z.boolean().default(false),
      tokenId: z.string().optional(),
      contractAddress: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('nfts')
        .insert({
          ...input,
          collection_id: input.collectionId,
          creator_id: user.user.id,
          nfc_enabled: input.nfcEnabled,
          token_id: input.tokenId,
          contract_address: input.contractAddress,
          price_formatted: `${input.price} ETH`,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }),
});

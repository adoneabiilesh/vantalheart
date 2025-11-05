import { createTRPCRouter } from '@/server/trpc';
import { creatorRouter } from '@/server/routers/creator';
import { shopRouter } from '@/server/routers/shop';
import { shopSupabaseRouter } from '@/server/routers/shop-supabase';
import { adminRouter } from '@/server/routers/admin';
import { productsRouter } from '@/server/routers/products';
import { usersRouter } from '@/server/routers/users';
import { ordersRouter } from '@/server/routers/orders';
import { nftsRouter } from '@/server/routers/nfts';

export const appRouter = createTRPCRouter({
  creator: creatorRouter,
  shop: shopRouter,
  shopSupabase: shopSupabaseRouter,
  admin: adminRouter,
  products: productsRouter,
  users: usersRouter,
  orders: ordersRouter,
  nfts: nftsRouter,
});

export type AppRouter = typeof appRouter;

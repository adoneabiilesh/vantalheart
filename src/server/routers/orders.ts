import { z } from 'zod';
import { createTRPCRouter, publicProcedure, protectedProcedure } from '../trpc';

export const ordersRouter = createTRPCRouter({
  // Get user's orders
  getUserOrders: protectedProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(24),
    }))
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      return await db.getOrders(user.user.id, input.page, input.limit);
    }),

  // Get single order
  getOrderById: protectedProcedure
    .input(z.string())
    .query(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            *,
            products (*)
          )
        `)
        .eq('id', input)
        .eq('user_id', user.user.id)
        .single();

      if (error) throw error;
      return data;
    }),

  // Create new order
  createOrder: protectedProcedure
    .input(z.object({
      items: z.array(z.object({
        productId: z.string(),
        quantity: z.number().min(1),
        price: z.number().min(0),
      })),
      shippingAddress: z.object({
        street: z.string(),
        city: z.string(),
        state: z.string(),
        zipCode: z.string(),
        country: z.string(),
      }),
      paymentMethod: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      const totalAmount = input.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      // Create order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.user.id,
          total_amount: totalAmount,
          shipping_address: input.shippingAddress,
          payment_method: input.paymentMethod,
          status: 'PENDING',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = input.items.map(item => ({
        order_id: order.id,
        product_id: item.productId,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      return order;
    }),

  // Update order status
  updateOrderStatus: protectedProcedure
    .input(z.object({
      orderId: z.string(),
      status: z.enum(['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED']),
    }))
    .mutation(async ({ input, ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      // Check if user owns the order or is admin
      const { data: order } = await supabase
        .from('orders')
        .select('user_id')
        .eq('id', input.orderId)
        .single();

      if (!order) throw new Error('Order not found');

      const { data: userData } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.user.id)
        .single();

      const isAdmin = userData?.role === 'ADMIN';
      const isOwner = order.user_id === user.user.id;

      if (!isAdmin && !isOwner) {
        throw new Error('Unauthorized');
      }

      const { data, error } = await supabase
        .from('orders')
        .update({ status: input.status })
        .eq('id', input.orderId)
        .select()
        .single();

      if (error) throw error;
      return data;
    }),

  // Get order statistics
  getOrderStats: protectedProcedure
    .query(async ({ ctx }) => {
      const { supabase } = ctx;
      const { data: user } = await supabase.auth.getUser();
      
      if (!user.user) throw new Error('Not authenticated');

      // Get total orders
      const { count: totalOrders } = await supabase
        .from('orders')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.user.id);

      // Get total spent
      const { data: ordersData } = await supabase
        .from('orders')
        .select('total_amount')
        .eq('user_id', user.user.id)
        .in('status', ['DELIVERED', 'SHIPPED', 'PROCESSING']);

      const totalSpent = ordersData?.reduce((sum, order) => sum + order.total_amount, 0) || 0;

      return {
        totalOrders: totalOrders || 0,
        totalSpent: Math.round(totalSpent * 100) / 100,
      };
    }),
});


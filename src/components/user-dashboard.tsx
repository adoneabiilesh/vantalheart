'use client';

import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  UserIcon, 
  EnvelopeIcon, 
  WalletIcon, 
  ShieldCheckIcon,
  PencilIcon,
  CameraIcon,
  ShoppingBagIcon,
  HeartIcon,
  CreditCardIcon,
  CogIcon,
  BellIcon
} from '@heroicons/react/24/outline';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface User {
  id: string;
  email: string;
  name?: string;
  username?: string;
  bio?: string;
  avatar?: string;
  wallet_address?: string;
  role: 'CONSUMER' | 'CREATOR' | 'ADMIN';
  verified: boolean;
  created_at: string;
  updated_at: string;
}

interface UserStats {
  totalOrders: number;
  totalSpent: number;
  favoriteProducts: number;
  reviewsGiven: number;
  productsCreated?: number;
  totalRevenue?: number;
  followers?: number;
}

interface UserDashboardProps {
  userId: string;
  userRole: string;
}

export function UserDashboard({ userId, userRole }: UserDashboardProps) {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editForm, setEditForm] = useState({
    name: '',
    username: '',
    bio: '',
    avatar: '',
  });

  // Fetch user data
  const fetchUserData = async () => {
    try {
      setLoading(true);
      
      // Get user profile
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (userError) throw userError;
      setUser(userData);

      // Get user stats
      const statsData = await getUserStats(userId, userRole);
      setStats(statsData);

      // Set edit form
      setEditForm({
        name: userData.name || '',
        username: userData.username || '',
        bio: userData.bio || '',
        avatar: userData.avatar || '',
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get user statistics
  const getUserStats = async (userId: string, role: string): Promise<UserStats> => {
    try {
      // Get orders
      const { count: orderCount } = await supabase
        .from('orders')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId);

      // Get total spent
      const { data: ordersData } = await supabase
        .from('orders')
        .select('total_amount')
        .eq('user_id', userId)
        .in('status', ['DELIVERED', 'SHIPPED', 'PROCESSING']);

      const totalSpent = ordersData?.reduce((sum, order) => sum + order.total_amount, 0) || 0;

      // Get reviews given
      const { count: reviewsCount } = await supabase
        .from('reviews')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId);

      // Get favorite products (placeholder - would need a favorites table)
      const favoriteProducts = 0;

      const baseStats: UserStats = {
        totalOrders: orderCount || 0,
        totalSpent: Math.round(totalSpent * 100) / 100,
        favoriteProducts,
        reviewsGiven: reviewsCount || 0,
      };

      // Add creator-specific stats
      if (role === 'CREATOR') {
        const { count: productsCount } = await supabase
          .from('products')
          .select('*', { count: 'exact', head: true })
          .eq('creator_id', userId);

        // Get total revenue from products
        const { data: salesData } = await supabase
          .from('order_items')
          .select('price, quantity')
          .in('product_id', 
            supabase
              .from('products')
              .select('id')
              .eq('creator_id', userId)
          );

        const totalRevenue = salesData?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;

        return {
          ...baseStats,
          productsCreated: productsCount || 0,
          totalRevenue: Math.round(totalRevenue * 100) / 100,
          followers: 0, // Would need a followers table
        };
      }

      return baseStats;
    } catch (error) {
      console.error('Error fetching user stats:', error);
      return {
        totalOrders: 0,
        totalSpent: 0,
        favoriteProducts: 0,
        reviewsGiven: 0,
      };
    }
  };

  // Update user profile
  const updateProfile = async () => {
    try {
      const { error } = await supabase
        .from('users')
        .update(editForm)
        .eq('id', userId);

      if (error) throw error;

      // Refresh user data
      await fetchUserData();
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [userId, userRole]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">User Not Found</h1>
          <p className="text-gray-600">The requested user profile could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="cold-culture-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                <UserIcon className="h-12 w-12 text-gray-600" />
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <CameraIcon className="h-4 w-4 text-white" />
                </button>
              )}
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold font-secondary tracking-wider">
                {user.name || 'User Profile'}
              </h1>
              <p className="text-gray-300 text-lg mt-2">
                {user.role === 'CREATOR' ? 'Creator Account' : user.role === 'ADMIN' ? 'Admin Account' : 'User Account'}
              </p>
              <div className="flex items-center space-x-4 mt-4">
                <span className="text-sm text-gray-300">@{user.username || 'no-username'}</span>
                {user.verified && (
                  <div className="flex items-center space-x-2">
                    <ShieldCheckIcon className="h-4 w-4 text-blue-400" />
                    <span className="text-blue-400 text-sm font-medium">Verified</span>
                  </div>
                )}
                {user.wallet_address && (
                  <div className="flex items-center space-x-2">
                    <WalletIcon className="h-4 w-4 text-green-400" />
                    <span className="text-green-400 text-sm font-medium">Wallet Connected</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex space-x-4">
              {!isEditing ? (
                <Button
                  onClick={() => setIsEditing(true)}
                  className="bg-white text-black hover:bg-gray-100"
                >
                  <PencilIcon className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              ) : (
                <div className="flex space-x-2">
                  <Button
                    onClick={updateProfile}
                    className="bg-green-600 text-white hover:bg-green-700"
                  >
                    Save Changes
                  </Button>
                  <Button
                    onClick={() => setIsEditing(false)}
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-black"
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Orders</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.totalOrders || 0}</p>
                    </div>
                    <ShoppingBagIcon className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Spent</p>
                      <p className="text-2xl font-bold text-gray-900">€{stats?.totalSpent || 0}</p>
                    </div>
                    <CreditCardIcon className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Reviews Given</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.reviewsGiven || 0}</p>
                    </div>
                    <HeartIcon className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>

              {userRole === 'CREATOR' && (
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Products Created</p>
                        <p className="text-2xl font-bold text-gray-900">{stats?.productsCreated || 0}</p>
                      </div>
                      <PencilIcon className="h-8 w-8 text-purple-500" />
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest actions on the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <ShoppingBagIcon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Order placed</p>
                      <p className="text-sm text-gray-600">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <HeartIcon className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">Product reviewed</p>
                      <p className="text-sm text-gray-600">1 week ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Manage your personal information and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={editForm.name}
                          onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="username">Username</Label>
                        <Input
                          id="username"
                          value={editForm.username}
                          onChange={(e) => setEditForm(prev => ({ ...prev, username: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={editForm.bio}
                        onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        value={user.email}
                        disabled
                        className="bg-gray-100"
                      />
                      <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Full Name</Label>
                        <p className="text-sm text-gray-900">{user.name || 'Not provided'}</p>
                      </div>
                      <div>
                        <Label>Username</Label>
                        <p className="text-sm text-gray-900">@{user.username || 'no-username'}</p>
                      </div>
                    </div>
                    <div>
                      <Label>Bio</Label>
                      <p className="text-sm text-gray-900">{user.bio || 'No bio provided'}</p>
                    </div>
                    <div>
                      <Label>Email Address</Label>
                      <p className="text-sm text-gray-900">{user.email}</p>
                    </div>
                    <div>
                      <Label>Account Type</Label>
                      <Badge variant={user.role === 'ADMIN' ? 'destructive' : user.role === 'CREATOR' ? 'default' : 'secondary'}>
                        {user.role}
                      </Badge>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Activity</CardTitle>
                <CardDescription>Track your activity and engagement on the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BellIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Activity tracking coming soon</h3>
                  <p className="text-gray-600">We're working on detailed activity tracking for your account.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
                <CardDescription>Manage your account preferences and security settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Email Notifications</div>
                      <div className="text-sm text-gray-600">Receive updates about your orders and account</div>
                    </div>
                    <Button variant="outline" size="sm">
                      <BellIcon className="h-4 w-4 mr-2" />
                      Manage
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Two-Factor Authentication</div>
                      <div className="text-sm text-gray-600">Add an extra layer of security to your account</div>
                    </div>
                    <Button variant="outline" size="sm">
                      Enable
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Wallet Connection</div>
                      <div className="text-sm text-gray-600">
                        {user.wallet_address ? 'Connected' : 'Not connected'}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      {user.wallet_address ? 'Disconnect' : 'Connect'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}


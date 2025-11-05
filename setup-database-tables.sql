-- VantelHeart Database Schema Setup
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE NOT NULL,
  email_verified TIMESTAMP WITH TIME ZONE,
  image TEXT,
  wallet_address TEXT UNIQUE,
  role TEXT DEFAULT 'CONSUMER' CHECK (role IN ('CONSUMER', 'CREATOR', 'ADMIN')),
  username TEXT UNIQUE,
  bio TEXT,
  avatar TEXT,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  sale_price DECIMAL(10,2),
  image TEXT,
  category TEXT NOT NULL,
  status TEXT DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE', 'DRAFT')),
  creator_id UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  total_amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES orders(id),
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  product_id UUID REFERENCES products(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample data
INSERT INTO users (id, name, email, role, username, bio, verified) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Alex Rivera', 'alex@example.com', 'CREATOR', 'alexrivera', 'Digital artist specializing in street art and urban culture', true),
  ('550e8400-e29b-41d4-a716-446655440002', 'Maya Chen', 'maya@example.com', 'CREATOR', 'mayachen', 'Fashion influencer with a keen eye for streetwear', true),
  ('550e8400-e29b-41d4-a716-446655440003', 'John Doe', 'john@example.com', 'CONSUMER', 'johndoe', 'Regular customer', false);

INSERT INTO products (id, name, description, price, category, creator_id, status) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Street Art Hoodie', 'Premium quality hoodie with unique street art design', 89.99, 'hoodies', '550e8400-e29b-41d4-a716-446655440001', 'ACTIVE'),
  ('660e8400-e29b-41d4-a716-446655440002', 'Urban Tee Collection', 'Comfortable cotton t-shirt with urban design', 29.99, 'tees', '550e8400-e29b-41d4-a716-446655440001', 'ACTIVE'),
  ('660e8400-e29b-41d4-a716-446655440003', 'Limited Edition Cap', 'Exclusive cap with minimalist design', 39.99, 'accessories', '550e8400-e29b-41d4-a716-446655440002', 'ACTIVE');

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (for development)
CREATE POLICY "Enable read access for all users" ON users FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON products FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON orders FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON order_items FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON reviews FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON notifications FOR SELECT USING (true);

-- Create policies for authenticated users
CREATE POLICY "Enable insert for authenticated users" ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for users based on id" ON users FOR UPDATE USING (true);
CREATE POLICY "Enable insert for authenticated users" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for products" ON products FOR UPDATE USING (true);
CREATE POLICY "Enable insert for authenticated users" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for orders" ON orders FOR UPDATE USING (true);
CREATE POLICY "Enable insert for authenticated users" ON order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable insert for authenticated users" ON reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for reviews" ON reviews FOR UPDATE USING (true);
CREATE POLICY "Enable insert for authenticated users" ON notifications FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for notifications" ON notifications FOR UPDATE USING (true);

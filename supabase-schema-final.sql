-- VantelHeart Final Database Schema (Supabase Only)
-- This replaces Prisma completely

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types for enums
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('CONSUMER', 'CREATOR', 'ADMIN');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE order_status AS ENUM ('PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE notification_type AS ENUM ('ORDER_UPDATE', 'PRODUCT_UPDATE', 'NFT_DROP', 'VERIFICATION', 'PAYMENT');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Drop existing tables if they exist
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS nft_drops CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS verification_tokens CASCADE;
DROP TABLE IF EXISTS sessions CASCADE;
DROP TABLE IF EXISTS accounts CASCADE;

-- Users table (matches NextAuth requirements)
CREATE TABLE users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  email_verified TIMESTAMP WITH TIME ZONE,
  image TEXT,
  name TEXT,
  username TEXT UNIQUE,
  bio TEXT,
  avatar TEXT,
  wallet_address TEXT UNIQUE,
  role user_role DEFAULT 'CONSUMER',
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Accounts table (for NextAuth)
CREATE TABLE accounts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  provider TEXT NOT NULL,
  provider_account_id TEXT NOT NULL,
  refresh_token TEXT,
  access_token TEXT,
  expires_at INTEGER,
  token_type TEXT,
  scope TEXT,
  id_token TEXT,
  session_state TEXT,
  UNIQUE(provider, provider_account_id)
);

-- Sessions table (for NextAuth)
CREATE TABLE sessions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  session_token TEXT UNIQUE NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires TIMESTAMP WITH TIME ZONE NOT NULL
);

-- Verification tokens table (for NextAuth)
CREATE TABLE verification_tokens (
  identifier TEXT NOT NULL,
  token TEXT UNIQUE NOT NULL,
  expires TIMESTAMP WITH TIME ZONE NOT NULL,
  PRIMARY KEY (identifier, token)
);

-- Products table (enhanced with all Prisma features)
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  sale_price DECIMAL(10,2),
  images TEXT[],
  stock INTEGER DEFAULT 0,
  category TEXT NOT NULL,
  nfc_enabled BOOLEAN DEFAULT false,
  nfc_chip_id TEXT UNIQUE,
  nft_token_id TEXT,
  nft_contract TEXT,
  exclusive_content TEXT,
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- NFT Drops table
CREATE TABLE nft_drops (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  total_supply INTEGER NOT NULL,
  mint_price DECIMAL(10,2) NOT NULL,
  drop_date TIMESTAMP WITH TIME ZONE NOT NULL,
  exclusive_access TEXT[], -- Product IDs
  discount_percentage DECIMAL(5,2),
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE,
  contract_address TEXT,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table (enhanced)
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  total_amount DECIMAL(10,2) NOT NULL,
  status order_status DEFAULT 'PENDING',
  payment_method TEXT,
  payment_id TEXT,
  shipping_address JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order items table
CREATE TABLE order_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table (with unique constraint)
CREATE TABLE reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Notifications table (enhanced with type)
CREATE TABLE notifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type notification_type NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample data
INSERT INTO users (id, email, name, username, bio, role, verified) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'alex@example.com', 'Alex Rivera', 'alexrivera', 'Digital artist specializing in street art and urban culture', 'CREATOR', true),
  ('550e8400-e29b-41d4-a716-446655440002', 'maya@example.com', 'Maya Chen', 'mayachen', 'Fashion influencer with a keen eye for streetwear', 'CREATOR', true),
  ('550e8400-e29b-41d4-a716-446655440003', 'john@example.com', 'John Doe', 'johndoe', 'Regular customer', 'CONSUMER', false);

INSERT INTO products (id, name, description, price, category, creator_id, published, images, stock) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Street Art Hoodie', 'Premium quality hoodie with unique street art design', 89.99, 'hoodies', '550e8400-e29b-41d4-a716-446655440001', true, ARRAY['https://example.com/hoodie1.jpg', 'https://example.com/hoodie2.jpg'], 50),
  ('660e8400-e29b-41d4-a716-446655440002', 'Urban Tee Collection', 'Comfortable cotton t-shirt with urban design', 29.99, 'tees', '550e8400-e29b-41d4-a716-446655440001', true, ARRAY['https://example.com/tee1.jpg'], 100),
  ('660e8400-e29b-41d4-a716-446655440003', 'Limited Edition Cap', 'Exclusive cap with minimalist design', 39.99, 'accessories', '550e8400-e29b-41d4-a716-446655440002', true, ARRAY['https://example.com/cap1.jpg'], 25);

INSERT INTO nft_drops (id, name, description, total_supply, mint_price, drop_date, creator_id, published) VALUES
  ('770e8400-e29b-41d4-a716-446655440001', 'Street Art Collection NFT', 'Exclusive NFT collection featuring street art designs', 100, 0.1, NOW() + INTERVAL '7 days', '550e8400-e29b-41d4-a716-446655440001', true),
  ('770e8400-e29b-41d4-a716-446655440002', 'Urban Fashion NFT', 'Limited edition fashion NFTs with exclusive access', 50, 0.2, NOW() + INTERVAL '14 days', '550e8400-e29b-41d4-a716-446655440002', true);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE verification_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE nft_drops ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (for development)
CREATE POLICY "Enable read access for all users" ON users FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON products FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON nft_drops FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON orders FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON order_items FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON reviews FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON notifications FOR SELECT USING (true);

-- Create policies for authenticated users
CREATE POLICY "Enable insert for authenticated users" ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for users based on id" ON users FOR UPDATE USING (true);
CREATE POLICY "Enable insert for authenticated users" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for products" ON products FOR UPDATE USING (true);
CREATE POLICY "Enable insert for authenticated users" ON nft_drops FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for nft_drops" ON nft_drops FOR UPDATE USING (true);
CREATE POLICY "Enable insert for authenticated users" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for orders" ON orders FOR UPDATE USING (true);
CREATE POLICY "Enable insert for authenticated users" ON order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable insert for authenticated users" ON reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for reviews" ON reviews FOR UPDATE USING (true);
CREATE POLICY "Enable insert for authenticated users" ON notifications FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for notifications" ON notifications FOR UPDATE USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_products_creator_id ON products(creator_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_published ON products(published);
CREATE INDEX IF NOT EXISTS idx_nft_drops_creator_id ON nft_drops(creator_id);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id ON reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_product_id ON reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(read);

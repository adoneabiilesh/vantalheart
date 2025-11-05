-- CryptoCreator Database Schema for Supabase
-- This schema supports the full Web3 fashion platform

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  username VARCHAR(50) UNIQUE,
  bio TEXT,
  avatar TEXT,
  wallet_address VARCHAR(42) UNIQUE,
  role VARCHAR(20) DEFAULT 'CONSUMER' CHECK (role IN ('CONSUMER', 'CREATOR', 'ADMIN')),
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  sale_price DECIMAL(10,2),
  images TEXT[] DEFAULT '{}',
  stock INTEGER DEFAULT 0,
  category VARCHAR(100) NOT NULL,
  nfc_enabled BOOLEAN DEFAULT FALSE,
  nfc_chip_id VARCHAR(255),
  nft_token_id VARCHAR(255),
  nft_contract VARCHAR(255),
  exclusive_content TEXT,
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE,
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- NFT Drops table
CREATE TABLE IF NOT EXISTS nft_drops (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  total_supply INTEGER NOT NULL,
  mint_price DECIMAL(10,2) NOT NULL,
  drop_date TIMESTAMP WITH TIME ZONE NOT NULL,
  exclusive_access TEXT[] DEFAULT '{}',
  discount_percentage INTEGER DEFAULT 0,
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE,
  contract_address VARCHAR(255),
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED')),
  payment_method VARCHAR(50),
  payment_id VARCHAR(255),
  shipping_address JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order Items table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL CHECK (type IN ('ORDER_UPDATE', 'PRODUCT_UPDATE', 'NFT_DROP', 'VERIFICATION', 'PAYMENT')),
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Creator Tokens table
CREATE TABLE IF NOT EXISTS creator_tokens (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE,
  token_symbol VARCHAR(10) NOT NULL,
  token_name VARCHAR(100) NOT NULL,
  contract_address VARCHAR(255) NOT NULL,
  total_supply DECIMAL(20,2) NOT NULL,
  current_price DECIMAL(10,2) DEFAULT 0,
  market_cap DECIMAL(20,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Staking Pools table
CREATE TABLE IF NOT EXISTS staking_pools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  token_symbol VARCHAR(10) NOT NULL,
  apy DECIMAL(5,2) NOT NULL,
  tvl DECIMAL(20,2) DEFAULT 0,
  min_stake DECIMAL(20,2) NOT NULL,
  max_stake DECIMAL(20,2),
  lock_period INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Stakes table
CREATE TABLE IF NOT EXISTS user_stakes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  pool_id UUID REFERENCES staking_pools(id) ON DELETE CASCADE,
  amount DECIMAL(20,2) NOT NULL,
  rewards DECIMAL(20,2) DEFAULT 0,
  staked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  unlock_date TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT TRUE
);

-- NFC Scans table
CREATE TABLE IF NOT EXISTS nfc_scans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  nfc_chip_id VARCHAR(255) NOT NULL,
  reward_amount DECIMAL(20,2) DEFAULT 0,
  scanned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Governance Proposals table
CREATE TABLE IF NOT EXISTS governance_proposals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  proposer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  category VARCHAR(50) NOT NULL,
  status VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'PASSED', 'REJECTED', 'EXECUTED', 'CANCELLED')),
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  votes_for DECIMAL(20,2) DEFAULT 0,
  votes_against DECIMAL(20,2) DEFAULT 0,
  quorum DECIMAL(20,2) NOT NULL,
  execution_delay INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Votes table
CREATE TABLE IF NOT EXISTS user_votes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  proposal_id UUID REFERENCES governance_proposals(id) ON DELETE CASCADE,
  vote_type VARCHAR(10) NOT NULL CHECK (vote_type IN ('FOR', 'AGAINST')),
  voting_power DECIMAL(20,2) NOT NULL,
  voted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_wallet_address ON users(wallet_address);
CREATE INDEX IF NOT EXISTS idx_products_creator_id ON products(creator_id);
CREATE INDEX IF NOT EXISTS idx_products_published ON products(published);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_nfc_scans_user_id ON nfc_scans(user_id);
CREATE INDEX IF NOT EXISTS idx_nfc_scans_product_id ON nfc_scans(product_id);
CREATE INDEX IF NOT EXISTS idx_governance_proposals_status ON governance_proposals(status);
CREATE INDEX IF NOT EXISTS idx_user_votes_user_id ON user_votes(user_id);
CREATE INDEX IF NOT EXISTS idx_user_votes_proposal_id ON user_votes(proposal_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_nft_drops_updated_at BEFORE UPDATE ON nft_drops FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_creator_tokens_updated_at BEFORE UPDATE ON creator_tokens FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_staking_pools_updated_at BEFORE UPDATE ON staking_pools FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_governance_proposals_updated_at BEFORE UPDATE ON governance_proposals FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO users (email, name, username, role, verified) VALUES
('admin@cryptocreator.com', 'CryptoCreator Admin', 'admin', 'ADMIN', true),
('creator@cryptocreator.com', 'Test Creator', 'testcreator', 'CREATOR', true),
('user@cryptocreator.com', 'Test User', 'testuser', 'CONSUMER', true);

INSERT INTO products (name, description, price, category, creator_id, published) VALUES
('CryptoCreator Hoodie', 'Limited edition hoodie with NFC integration', 99.99, 'clothing', (SELECT id FROM users WHERE username = 'testcreator'), true),
('DeFi T-Shirt', 'Exclusive DeFi themed t-shirt', 49.99, 'clothing', (SELECT id FROM users WHERE username = 'testcreator'), true),
('NFT Cap', 'Digital streetwear cap with exclusive access', 29.99, 'accessories', (SELECT id FROM users WHERE username = 'testcreator'), true);

INSERT INTO staking_pools (name, token_symbol, apy, min_stake, is_active) VALUES
('MONARCH Staking', 'MONARCH', 25.50, 100.00, true),
('CREATOR Staking', 'CREATOR', 18.20, 50.00, true),
('SOCIAL Staking', 'SOCIAL', 15.80, 200.00, true);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE creator_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE staking_pools ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stakes ENABLE ROW LEVEL SECURITY;
ALTER TABLE nfc_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_votes ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own data" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Anyone can view published products" ON products FOR SELECT USING (published = true);
CREATE POLICY "Creators can manage their own products" ON products FOR ALL USING (auth.uid() = creator_id);
CREATE POLICY "Users can view their own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view their own reviews" ON reviews FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view their own notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Anyone can view active staking pools" ON staking_pools FOR SELECT USING (is_active = true);
CREATE POLICY "Users can view their own stakes" ON user_stakes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own stakes" ON user_stakes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view their own NFC scans" ON nfc_scans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own NFC scans" ON nfc_scans FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Anyone can view active governance proposals" ON governance_proposals FOR SELECT USING (status = 'ACTIVE');
CREATE POLICY "Users can view their own votes" ON user_votes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own votes" ON user_votes FOR INSERT WITH CHECK (auth.uid() = user_id);

COMMIT;

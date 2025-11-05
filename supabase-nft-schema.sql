-- NFT Collections and NFTs Schema Extension
-- Add to existing Supabase schema

-- NFT Collections table
CREATE TABLE IF NOT EXISTS nft_collections (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image TEXT,
  floor_price DECIMAL(10,2) DEFAULT 0,
  volume DECIMAL(12,2) DEFAULT 0,
  items INTEGER DEFAULT 0,
  owners INTEGER DEFAULT 0,
  verified BOOLEAN DEFAULT false,
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE,
  contract_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- NFTs table
CREATE TABLE IF NOT EXISTS nfts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image TEXT,
  price DECIMAL(10,2) NOT NULL,
  price_formatted TEXT,
  collection_id UUID REFERENCES nft_collections(id) ON DELETE CASCADE,
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE,
  rarity TEXT DEFAULT 'Common',
  nfc_enabled BOOLEAN DEFAULT false,
  last_sale_price DECIMAL(10,2),
  last_sale_date TIMESTAMP WITH TIME ZONE,
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  is_owned BOOLEAN DEFAULT false,
  owner_id UUID REFERENCES users(id) ON DELETE SET NULL,
  token_id TEXT,
  contract_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- NFT Likes table (for tracking user likes)
CREATE TABLE IF NOT EXISTS nft_likes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nft_id UUID REFERENCES nfts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(nft_id, user_id)
);

-- Insert sample NFT collections
INSERT INTO nft_collections (id, name, description, image, floor_price, volume, items, owners, verified, creator_id) VALUES
  ('550e8400-e29b-41d4-a716-446655440010', 'Street Art Collection', 'Exclusive street art NFTs with NFC integration', '/api/placeholder/300/200', 0.5, 125000, 1000, 450, true, '550e8400-e29b-41d4-a716-446655440001'),
  ('550e8400-e29b-41d4-a716-446655440011', 'Urban Fashion', 'High-end fashion NFTs with physical counterparts', '/api/placeholder/300/200', 1.2, 89000, 500, 320, true, '550e8400-e29b-41d4-a716-446655440002'),
  ('550e8400-e29b-41d4-a716-446655440012', 'Digital Streetwear', 'Virtual streetwear for metaverse avatars', '/api/placeholder/300/200', 0.3, 67000, 2000, 800, false, '550e8400-e29b-41d4-a716-446655440003');

-- Insert sample NFTs
INSERT INTO nfts (id, name, description, image, price, price_formatted, collection_id, creator_id, rarity, nfc_enabled, last_sale_price, last_sale_date, views, likes, is_owned) VALUES
  ('660e8400-e29b-41d4-a716-446655440010', 'Graffiti King #001', 'Unique street art piece with NFC scanning rewards', '/api/placeholder/300/300', 0.8, '0.8 ETH', '550e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440001', 'Legendary', true, 0.75, NOW() - INTERVAL '2 days', 1240, 89, false),
  ('660e8400-e29b-41d4-a716-446655440011', 'Urban Hoodie #042', 'Limited edition hoodie with exclusive access', '/api/placeholder/300/300', 1.5, '1.5 ETH', '550e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440002', 'Epic', true, null, null, 890, 67, false),
  ('660e8400-e29b-41d4-a716-446655440012', 'Digital Cap #156', 'Virtual streetwear for metaverse', '/api/placeholder/300/300', 0.4, '0.4 ETH', '550e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440003', 'Rare', false, null, null, 456, 23, true);

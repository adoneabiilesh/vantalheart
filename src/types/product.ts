export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sale_price?: number;
  images: string[];
  image?: string; // For backward compatibility
  category: string;
  nfc_enabled: boolean;
  creator_id: string;
  published: boolean;
  created_at: string;
  updated_at: string;
  createdAt?: string; // For backward compatibility
  updatedAt?: string; // For backward compatibility
  sales?: number;
  status?: 'ACTIVE' | 'INACTIVE' | 'DRAFT';
}

export interface CreatorStats {
  totalSales: number;
  totalRevenue: number;
  totalProducts: number;
  totalFollowers: number;
  rating: number;
  views: number;
  likes: number;
}

export interface Order {
  id: string;
  customer: string;
  product: string;
  amount: number;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  username?: string;
  bio?: string;
  avatar?: string;
  role: 'USER' | 'CREATOR' | 'ADMIN';
  walletAddress?: string;
  verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreatorProfile {
  id: string;
  name: string;
  username: string;
  bio: string;
  avatar: string;
  coverImage: string;
  socialLinks: {
    instagram?: string;
    twitter?: string;
    tiktok?: string;
  };
  verified: boolean;
  totalSales: number;
  totalRevenue: number;
  totalFollowers: number;
  rating: number;
}

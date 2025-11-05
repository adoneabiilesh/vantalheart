// Centralized validation schemas and utilities
import { z } from 'zod';

// Common validation patterns
export const emailSchema = z.string().email('Invalid email address');
export const passwordSchema = z.string().min(8, 'Password must be at least 8 characters');
export const phoneSchema = z.string().regex(/^\+?[\d\s-()]+$/, 'Invalid phone number');
export const urlSchema = z.string().url('Invalid URL');

// User validation schemas
export const userCreateSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  name: z.string().min(2, 'Name must be at least 2 characters'),
  role: z.enum(['CONSUMER', 'CREATOR', 'ADMIN']).default('CONSUMER'),
});

export const userUpdateSchema = userCreateSchema.partial();

// Product validation schemas
export const productCreateSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.number().positive('Price must be positive'),
  image: urlSchema.optional(),
  category: z.string().min(1, 'Category is required'),
  status: z.enum(['ACTIVE', 'INACTIVE', 'DRAFT']).default('DRAFT'),
});

export const productUpdateSchema = productCreateSchema.partial();

// NFT Drop validation schemas
export const nftDropCreateSchema = z.object({
  name: z.string().min(1, 'NFT Drop name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  image: urlSchema.optional(),
  price: z.number().positive('Price must be positive'),
  maxSupply: z.number().int().positive('Max supply must be a positive integer'),
  status: z.enum(['ACTIVE', 'INACTIVE', 'DRAFT']).default('DRAFT'),
});

export const nftDropUpdateSchema = nftDropCreateSchema.partial();

// Search and filter schemas
export const searchSchema = z.object({
  query: z.string().optional(),
  category: z.string().optional(),
  sortBy: z.enum(['newest', 'oldest', 'price-low', 'price-high']).optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
});

// Pagination schema
export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
});

// Validation utility functions
export function validateData<T>(schema: z.ZodSchema<T>, data: unknown): T {
  try {
    return schema.parse(data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessage = error.errors
        .map(err => `${err.path.join('.')}: ${err.message}`)
        .join(', ');
      throw new Error(`Validation error: ${errorMessage}`);
    }
    throw error;
  }
}

export function validatePartialData<T>(schema: z.ZodSchema<T>, data: unknown): Partial<T> {
  try {
    return (schema as any).partial().parse(data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessage = error.errors
        .map(err => `${err.path.join('.')}: ${err.message}`)
        .join(', ');
      throw new Error(`Validation error: ${errorMessage}`);
    }
    throw error;
  }
}

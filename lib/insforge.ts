
import { createClient } from '@insforge/sdk';

const apiKey = process.env.NEXT_PUBLIC_INSFORGE_API_KEY || process.env.INSFORGE_API_KEY || '';
const baseUrl = process.env.NEXT_PUBLIC_INSFORGE_URL || process.env.INSFORGE_URL || '';

export const insforge = createClient({
  anonKey: apiKey,
  baseUrl: baseUrl,
});

// Constants
export const BOOK_COVERS_BUCKET = 'book-covers';

// Helper to extract storage key from URL
export function getStorageKeyFromUrl(url: string): string | null {
  if (!url) return null;

  // Check if it's one of our bucket URLs
  if (!url.includes(BOOK_COVERS_BUCKET)) return null;

  // Split by bucket name
  const parts = url.split(`/${BOOK_COVERS_BUCKET}/`);
  if (parts.length < 2) return null;

  let key = parts[1];

  // Handle 'objects/' prefix if present (API specific)
  if (key.startsWith('objects/')) {
    key = key.replace('objects/', '');
  }

  // Remove query parameters if any
  key = key.split('?')[0];

  return decodeURIComponent(key);
}

// Types for our data
export interface InsForgeUser {
  id: string;
  email?: string;
  profile?: {
    name?: string;
  };
  metadata?: {
    name?: string;
  };
}

export interface Subscriber {
  email: string;
  createdAt: string;
}

export interface Book {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  author?: string;
  price?: string;
}


export interface Testimonial {
  id: string;
  text: string;
  author: string;
  role: string;
  rating?: number;
}

export interface AboutContent {
  id: string;
  imageUrl: string;
  caption: string;
}

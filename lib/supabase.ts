import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';

let browserClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (browserClient) return browserClient;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY environment variables.'
    );
  }

  browserClient = createBrowserClient(supabaseUrl, supabaseKey);
  return browserClient;
}

export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getSupabaseClient();
    const value = Reflect.get(client, prop, client);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});

export const BOOK_COVERS_BUCKET = 'book-covers';

export function getStorageKeyFromUrl(url: string): string | null {
  if (!url) return null;
  if (!url.includes(BOOK_COVERS_BUCKET)) return null;

  const parts = url.split(`/${BOOK_COVERS_BUCKET}/`);
  if (parts.length < 2) return null;

  let key = parts[1].split('?')[0];
  return decodeURIComponent(key);
}

export interface Subscriber {
  email: string;
  createdAt?: string;
  created_at?: string;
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

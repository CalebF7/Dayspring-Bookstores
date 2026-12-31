'use server';

import { createServerSupabase, createPublicServerSupabase } from '@/lib/supabase-server';

async function performInsert(table: string, data: Record<string, any>) {
  try {
    const supabase = await createServerSupabase();

      const { data: resData, error } = await supabase.from(table).insert([
        {
          id: globalThis.crypto?.randomUUID?.() || Math.random().toString(36).substring(2),
          ...data,
          created_at: new Date().toISOString(),
        },
      ]);

    if (error) {
      console.error(`DB Error from Supabase for ${table}:`, error);
      if (error.code === '42501' || error.message?.includes('row-level security')) {
        return {
          success: false,
          message:
            'Permission Denied: Your Supabase backend requires "INSERT" permissions for the "anon" role on the subscribers and messages tables. Please check your RLS policies.',
        };
      }
      return { success: false, message: error.message };
    }

      return { success: true, data: resData };
    } catch (err: any) {
      console.error(`Exception during insert into ${table}:`, err);
      return { success: false, message: `Exception: ${err.message}` };
    }
  }

export async function subscribeToNewsletter(formData: FormData) {
    const email = formData.get('email') as string;
    if (!email) return { success: false, message: 'Email is required' };

    const res = await performInsert('subscribers', { email });
    if (res.success) {
      return { success: true, message: 'Successfully subscribed!' };
    } else {
      if (res.message?.includes('duplicate') || res.message?.includes('already exists')) {
        return { success: true, message: 'You are already subscribed!' };
      }
      return { success: false, message: res.message };
    }
  }

  export async function sendContactMessage(formData: FormData) {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    if (!name || !email || !message) {
      return { success: false, message: 'All fields are required' };
    }

    const res = await performInsert('messages', {
      name,
      email,
      message,
      is_read: false,
    });
    if (res.success) {
      return { success: true, message: 'Message sent successfully!' };
    } else {
      return { success: false, message: res.message };
    }
  }

  export async function deleteSubscriber(email: string) {
      try {
        const supabase = await createServerSupabase();
        const { error } = await supabase.from('subscribers').delete().eq('email', email);

        if (error) throw error;

      return { success: true, message: 'Subscriber removed successfully' };
    } catch (error: any) {
      console.error('Delete Subscriber Error:', error);
      return {
        success: false,
        message: error.message || 'Failed to remove subscriber',
      };
    }
  }

  export async function getBooksAction(page: number = 1, limit: number = 8, category: string = 'all') {
      try {
        const supabase = createPublicServerSupabase();
        if (!supabase) {
          return { success: false, data: [] };
        }
        const start = (page - 1) * limit;
        const end = start + limit - 1;

        let query = supabase.from('books').select('*');

        if (category !== 'all') {
          query = query.eq('category', category);
        }

        query = query.range(start, end);

        const { data, error } = await query;

      if (error) {
        console.warn('Fetch Books Warning:', error.message || error.code || 'Unable to fetch books');
        return { success: false, data: [] };
      }

      return { success: true, data: data || [] };
    } catch (error) {
      console.error('Fetch Books Exception:', error);
      return { success: false, data: [] };
    }
  }

  export async function getAboutContentAction() {
    try {
      const supabase = createPublicServerSupabase();
      if (!supabase) {
        return { success: false, data: null };
      }
      const { data, error } = await supabase.from('about_content').select('*').eq('id', 'main').single();
      if (error || !data) {
        return { success: false, data: null };
      }
      return { success: true, data };
    } catch (error) {
      console.error('Fetch About Exception:', error);
      return { success: false, data: null };
    }
  }

'use server';

import { createServerSupabase } from '@/lib/supabase-server';
import { cookies } from 'next/headers';

export type AuthState = {
  step: 'auth' | 'otp';
  mode?: 'login' | 'register';
  error?: string;
  email?: string;
  success?: boolean;
  userName?: string;
};

export async function handleAdminAuth(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const mode = formData.get('mode') as 'login' | 'register';
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const name = formData.get('name') as string;

  if (!email || !password) {
    return { ...prevState, error: 'Email and password are required.' };
  }

  try {
    const supabase = await createServerSupabase();

    if (mode === 'register') {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: name ? { name } : undefined,
          emailRedirectTo: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        },
      });

      if (error) return { step: 'auth', mode, error: error.message };

      if (data?.user && !data.session) {
        return { step: 'otp', email, mode: 'register', userName: name };
      }

      if (data?.session) {
        await setAdminNameCookie(name);
        return { step: 'auth', success: true, userName: name };
      }

      return { step: 'auth', mode, error: 'Account created but verification required.' };
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) return { step: 'auth', mode: 'login', error: error.message };

      if (data?.session) {
        const userName =
          data.user?.user_metadata?.name ||
          email.split('@')[0] ||
          'Staff User';
        await setAdminNameCookie(userName);
        return { step: 'auth', success: true, userName };
      }

      return { step: 'auth', mode: 'login', error: 'Login failed.' };
    }
  } catch (err: any) {
    return { step: 'auth', mode, error: err.message || 'An unexpected error occurred' };
  }
}

export async function verifyOtpAction(email: string, code: string) {
  try {
    const supabase = await createServerSupabase();
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'signup',
    });

    if (error) return { success: false, error: error.message || 'Invalid code.' };

    if (data?.session) {
      const userName =
        data.user?.user_metadata?.name ||
        email.split('@')[0] ||
        'Staff User';
      await setAdminNameCookie(userName);
      return { success: true, userName };
    }
    return { success: false, error: 'Verification successful but session failed.' };
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error.' };
  }
}

export async function resendOtpAction(email: string) {
  try {
    const supabase = await createServerSupabase();
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: {
        emailRedirectTo: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      },
    });

    if (error) return { success: false, error: error.message };
    return { success: true, message: 'Verification code resent.' };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function logoutAction() {
  const supabase = await createServerSupabase();
  await supabase.auth.signOut();
  const cookieStore = await cookies();
  cookieStore.delete('admin_name');
}

async function setAdminNameCookie(name?: string) {
  if (!name) return;
  const cookieStore = await cookies();
  cookieStore.set('admin_name', name, {
    httpOnly: false,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

async function getAuthenticatedSupabase() {
  const supabase = await createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    throw new Error('Unauthorized: No active admin session found.');
  }
  return supabase;
}

export async function getNewsletterSubscribersAction() {
  try {
    const supabase = await getAuthenticatedSupabase();
    const { data, error } = await supabase
      .from('subscribers')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function getContactMessagesAction() {
  try {
    const supabase = await getAuthenticatedSupabase();
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function toggleMessageReadStatusAction(id: string, currentStatus: boolean) {
  try {
    const supabase = await getAuthenticatedSupabase();
    const { error } = await supabase
      .from('messages')
      .update({ is_read: !currentStatus })
      .eq('id', id);
    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteMessageAction(id: string) {
  try {
    const supabase = await getAuthenticatedSupabase();
    const { error } = await supabase.from('messages').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteSubscriberAdminAction(email: string) {
  try {
    const supabase = await getAuthenticatedSupabase();
    const { error } = await supabase.from('subscribers').delete().eq('email', email);
    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function getAdminUserAction() {
  try {
    const cookieStore = await cookies();
    const userName = cookieStore.get('admin_name')?.value || 'Staff Member';
    return { success: true, userName };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function uploadBookCoverAction(formData: FormData) {
  try {
    const file = formData.get('file') as File;
    const bucket = formData.get('bucket') as string;
    const path = formData.get('path') as string;

    if (!file || !bucket || !path) return { success: false, error: 'Missing data.' };

    const supabase = await getAuthenticatedSupabase();
    const { data, error } = await supabase.storage.from(bucket).upload(path, file);

    if (error) return { success: false, error: error.message };

    if (data) {
      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(data.path);
      return { success: true, url: urlData.publicUrl };
    }

    return { success: false, error: 'Upload failed.' };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

'use server';

import { insforge, InsForgeUser } from '@/lib/insforge';
import { cookies } from 'next/headers';
import { createClient } from '@insforge/sdk';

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
 if (mode === 'register') {
 const { data, error } = await insforge.auth.signUp({
 email,
 password,
 name: name || undefined,
 redirectTo: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
 });

 if (error) return { step: 'auth', mode, error: error.message };

 if (data?.requireEmailVerification || (data?.user && !data.accessToken)) {
 return { step: 'otp', email, mode: 'register', userName: name };
 }

 if (data?.accessToken) {
 await createSession(data.accessToken, name);
 return { step: 'auth', success: true, userName: name };
 }

 return { step: 'auth', mode, error: 'Account created but verification required.' };
 } else {
 const { data, error } = await insforge.auth.signInWithPassword({
 email,
 password,
 });

 if (error) return { step: 'auth', mode: 'login', error: error.message };

 if (data?.accessToken) {
 const user = data.user as unknown as InsForgeUser;
 const userName = user?.profile?.name || user?.metadata?.name || email.split('@')[0] || 'Staff User';
 await createSession(data.accessToken, userName);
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
 const { data, error } = await insforge.auth.verifyEmail({
 email,
 otp: code,
 });

 if (error) return { success: false, error: error.message || 'Invalid code.' };

 if (data?.accessToken) {
 const user = data.user as unknown as InsForgeUser;
 const userName = user?.profile?.name || user?.metadata?.name || email.split('@')[0] || 'Staff User';
 await createSession(data.accessToken, userName);
 return { success: true, userName };
 }
 return { success: false, error: 'Verification successful but session failed.' };
 } catch (err: any) {
 return { success: false, error: err.message || 'Connection error.' };
 }
}

export async function resendOtpAction(email: string) {
 try {
 const { data, error } = await insforge.auth.resendVerificationEmail({
 email,
 redirectTo: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
 });

 if (error) return { success: false, error: error.message };
 return { success: true, message: data?.message || 'Verification code resent.' };
 } catch (err: any) {
 return { success: false, error: err.message };
 }
}

export async function logoutAction() {
 const cookieStore = await cookies();
 cookieStore.delete('admin_session');
 cookieStore.delete('admin_name');
}

async function createSession(token: string, name?: string) {
 const cookieStore = await cookies();
 cookieStore.set('admin_session', token, {
 httpOnly: true,
 secure: process.env.NODE_ENV === 'production',
 path: '/',
 maxAge: 60 * 60 * 24 * 7,
 });
 
 if (name) {
 cookieStore.set('admin_name', name, {
 httpOnly: false,
 secure: process.env.NODE_ENV === 'production',
 path: '/',
 maxAge: 60 * 60 * 24 * 7,
 });
 }
}

async function getServerInsforge() {
 const cookieStore = await cookies();
 const token = cookieStore.get('admin_session')?.value;

 if (!token) {
 throw new Error('Unauthorized: No active admin session found.');
 }

 return createClient({
 anonKey: process.env.INSFORGE_API_KEY || process.env.NEXT_PUBLIC_INSFORGE_API_KEY || '',
 baseUrl: process.env.INSFORGE_URL || process.env.NEXT_PUBLIC_INSFORGE_URL || '',
 headers: { Authorization: `Bearer ${token}` }
 });
}

export async function getNewsletterSubscribersAction() {
 try {
 const client = await getServerInsforge();
 const { data, error } = await client.database.from('subscribers').select('*').order('created_at', { ascending: false });
 if (error) return { success: false, error: error.message };
 return { success: true, data };
 } catch (err: any) {
 return { success: false, error: err.message };
 }
}

export async function getContactMessagesAction() {
 try {
 const client = await getServerInsforge();
 const { data, error } = await client.database.from('messages').select('*').order('created_at', { ascending: false });
 if (error) return { success: false, error: error.message };
 return { success: true, data };
 } catch (err: any) {
 return { success: false, error: err.message };
 }
}

export async function toggleMessageReadStatusAction(id: string, currentStatus: boolean) {
 try {
 const client = await getServerInsforge();
 const { error } = await client.database.from('messages').update({ is_read: !currentStatus }).eq('id', id);
 if (error) return { success: false, error: error.message };
 return { success: true };
 } catch (err: any) {
 return { success: false, error: err.message };
 }
}

export async function deleteMessageAction(id: string) {
 try {
 const client = await getServerInsforge();
 const { error } = await client.database.from('messages').delete().eq('id', id);
 if (error) return { success: false, error: error.message };
 return { success: true };
 } catch (err: any) {
 return { success: false, error: err.message };
 }
}

export async function deleteSubscriberAdminAction(email: string) {
 try {
 const client = await getServerInsforge();
 const { error } = await client.database.from('subscribers').delete().eq('email', email);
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

 const client = await getServerInsforge();
 const { data, error } = await client.storage.from(bucket).upload(path, file);

 if (error) return { success: false, error: error.message };

 if (data) {
 const baseUrl = process.env.NEXT_PUBLIC_INSFORGE_URL || process.env.INSFORGE_URL || '';
 const publicUrl = (data as any).url || `${baseUrl}/api/storage/buckets/${bucket}/objects/${encodeURIComponent(path)}`;
 return { success: true, url: publicUrl };
 }

 return { success: false, error: 'Upload failed.' };
 } catch (err: any) {
 return { success: false, error: err.message };
 }
}

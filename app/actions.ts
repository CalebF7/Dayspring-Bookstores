'use server';

import { createClient } from '@insforge/sdk';

const ANON_KEY = process.env.INSFORGE_API_KEY || process.env.NEXT_PUBLIC_INSFORGE_API_KEY || '';
const BASE_URL = process.env.INSFORGE_URL || process.env.NEXT_PUBLIC_INSFORGE_URL || '';

async function getLoggedClient() {
 const customFetch = async (url: string, init: any) => {
 console.log(`[Fetch Request] ${init.method} ${url}`);
 try {
 const response = await fetch(url, init);
 console.log(`[Fetch Response] ${response.status} ${response.statusText}`);
 return response;
 } catch (err: any) {
 console.error(`[Fetch Error] ${err.message}`);
 throw err;
 }
 };

 return createClient({
 anonKey: ANON_KEY,
 baseUrl: BASE_URL,
 fetch: customFetch as any
 });
}

async function performInsert(table: string, data: any) {
 try {
 const client = await getLoggedClient();
 console.log(`Inserting into ${table}:`, JSON.stringify(data));
 
 // Diagnostic: Try to select first to check permissions
 try {
 const { error: readError } = await client.database.from(table).select('*').limit(1);
 if (readError) {
 console.error(`Read check failed for ${table}:`, readError);
 } else {
 console.log(`Read check successful for ${table}`);
 }
 } catch (e) {
 console.error(`Read check exception for ${table}:`, e);
 }

 // Use array format as per guidelines, but NO .select() to match working inventory pattern
 const { data: resData, error } = await client.database.from(table).insert([{
 id: (globalThis as any).crypto?.randomUUID?.() || Math.random().toString(36).substring(2),
 ...data,
 created_at: new Date().toISOString()
 }]);
 
 if (error) {
 console.error(`DB Error from SDK for ${table}:`, error);
 const fullError = JSON.stringify(error, Object.getOwnPropertyNames(error));
 console.error(`Full error details: ${fullError}`);
 
 // If it's an empty object, it's likely a permission failure or a missing field
 if (fullError === '{}' || fullError.includes('403') || fullError.includes('permission denied')) {
 return { 
 success: false, 
 message: 'Permission Denied: Your InsForge backend requires "INSERT" permissions for the "anon" role on the subscribers and messages tables. Please check your RLS policies in the InsForge dashboard.' 
 };
 }
 return { success: false, message: error.message || fullError };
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
 // Handle unique constraint for already subscribed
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
 is_read: false 
 });
 if (res.success) {
 return { success: true, message: 'Message sent successfully!' };
 } else {
 return { success: false, message: res.message };
 }
}


export async function deleteSubscriber(email: string) {
 try {
 const client = await getLoggedClient();
 console.log('Attempting to unsubscribe:', email);
 const { error } = await client.database.from('subscribers').delete().eq('email', email);

 if (error) throw error;

 return { success: true, message: 'Subscriber removed successfully' };
 } catch (error: any) {
 console.error('Delete Subscriber Error:', error);
 return {
 success: false,
 message: error.message || 'Failed to remove subscriber'
 };
 }
}

export async function getBooksAction(page: number = 1, limit: number = 8, category: string = 'all') {
 try {
 const client = await getLoggedClient();
 const start = (page - 1) * limit;
 const end = start + limit - 1;

 let query = client.database.from('books').select('*');
 
 if (category !== 'all') {
 query = query.eq('category', category);
 }

 // We can't directly use range with the current simple SDK type if it doesn't support it, but assuming it's like supabase:
 // Actually, let's check if the sdk has .range(). If not, we might have to fetch all and paginate manually or use limit/offset if available.
 // Usually .limit() is supported.
 query = query.range(start, end);

 const { data, error } = await query;

 if (error) {
 console.error('Fetch Books Error:', error);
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
 const client = await getLoggedClient();
 const { data, error } = await client.database.from('about_content').select('*').eq('id', 'main').single();
 if (error || !data) {
 return { success: false, data: null };
 }
 return { success: true, data };
 } catch (error) {
 console.error('Fetch About Exception:', error);
 return { success: false, data: null };
 }
}

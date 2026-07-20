import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import Loader from '@/components/ui/Loader';

export default async function AdminRoot() {
 const cookieStore = await cookies();
 const token = cookieStore.get('admin_session')?.value;

 if (token) {
 redirect('/admin/dashboard');
 } else {
 redirect('/admin/login');
 }

 return (
 <div className="min-h-screen bg-[#0B0B0C] flex flex-col items-center justify-center">
 <Loader size={40} className="text-[#F97316]" />
 <p className="mt-4 text-gray-600 text-sm font-light tracking-widest uppercase">Initializing Portal...</p>
 </div>
 );
}

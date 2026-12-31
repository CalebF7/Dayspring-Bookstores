import Image from 'next/image';
import AdminLoginForm from './login-form';

export default function AdminLoginPage() {
 return (
 <div className="min-h-screen bg-[#0B0B0C] text-[#F4F1EA] flex flex-col items-center justify-center p-4">
 <div className="z-10 w-full flex flex-col items-center">
 <div className="mb-8 text-center flex flex-col items-center">
 <Image
 src="/new-logo.png"
 alt="Dayspring Logo"
 width={200}
 height={60}
 priority
 className="h-14 w-auto object-contain mb-3"
 />
 <p className="text-[#E8822A] font-sans text-[11px] font-medium uppercase tracking-[0.24em]">Admin Portal</p>
 </div>
 <AdminLoginForm />
 </div>
 </div>
 );
}

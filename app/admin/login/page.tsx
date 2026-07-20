import Image from 'next/image';
import AdminLoginForm from './login-form';

export default function AdminLoginPage() {
 return (
 <div className="min-h-screen bg-[#0B0B0C] flex flex-col items-center justify-center p-4">
 {/* Background Ambience */}
 <div className="fixed inset-0 overflow-hidden pointer-events-none">
 <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#F97316]/5 to-transparent opacity-50" />
 <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#F97316]/5 rounded-full blur-3xl opacity-30" />
 </div>

 <div className="z-10 w-full flex flex-col items-center">
 <div className="mb-8 text-center flex flex-col items-center">
 <Image
 src="/new-logo.png"
 alt="Dayspring Logo"
 width={200}
 height={60}
 priority
 className="h-16 w-auto object-contain mb-2"
 />
 <p className="text-[#F97316] text-xs uppercase tracking-[0.2em]">Admin Portal</p>
 </div>
 <AdminLoginForm />
 </div>
 </div>
 );
}

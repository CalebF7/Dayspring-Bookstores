'use client';

import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Suspense, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, Users, Star, Mail, MessageSquare, Plus, Upload, Trash2, Edit2, CheckSquare, Search, LogOut, Menu, X, Layout } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { logoutAction } from '../actions';
import InventoryTab from './inventory';
import NewsletterTab from './newsletter';
import InquiriesTab from './inquiries';
import TestimonialsTab from './testimonials';
import AboutTab from './about';
import ConfirmationModal from './confirmation-modal';
import { getAdminUserAction } from '../actions';

function DashboardContent() {
 const searchParams = useSearchParams();
 const welcomeName = searchParams.get('welcome');
 const urlTab = searchParams.get('tab');
 const [showToast, setShowToast] = useState(false);

 useEffect(() => {
 if (welcomeName) {
 setShowToast(true);
 const timer = setTimeout(() => setShowToast(false), 5000);
 return () => clearTimeout(timer);
 }
 }, [welcomeName]);

 const [activeTab, setActiveTab] = useState('inventory');
 const [displayName, setDisplayName] = useState('Staff');

 useEffect(() => {
 // 1. Check URL first (immediate)
 if (welcomeName) {
 const name = decodeURIComponent(welcomeName);
 setDisplayName(name);
 localStorage.setItem('admin_display_name', name);
 setShowToast(true);
 const timer = setTimeout(() => setShowToast(false), 5000);
 return () => clearTimeout(timer);
 }

 // 2. Check Storage
 const saved = localStorage.getItem('admin_display_name');
 if (saved) {
 setDisplayName(saved);
 } else {
 // 3. Last fallback: Server fetch
 getAdminUserAction().then(res => {
 if (res.success && res.userName) {
 setDisplayName(res.userName);
 localStorage.setItem('admin_display_name', res.userName);
 }
 });
 }
 }, [welcomeName]);

 useEffect(() => {
 if (urlTab && ['inventory', 'newsletter', 'inquiries', 'testimonials', 'about'].includes(urlTab)) {
 setActiveTab(urlTab);
 }
 }, [urlTab]);

 const changeTab = (tab: string) => {
 const params = new URLSearchParams(searchParams.toString());
 params.set('tab', tab);
 router.push(`?${params.toString()}`);
 setIsSidebarOpen(false);
 };
 const [isSidebarOpen, setIsSidebarOpen] = useState(false);
 const [searchTerm, setSearchTerm] = useState('');
 const [logoutModalOpen, setLogoutModalOpen] = useState(false);
 const [isLoggingOut, setIsLoggingOut] = useState(false);
 const router = useRouter();

 async function handleLogout() {
 setIsLoggingOut(true);
 await logoutAction();
 // Clear local storage for full data wipe
 localStorage.clear();
 router.push('/admin/login');
 }

 return (
 <div className="flex h-screen bg-[#0B0B0C] text-white font-sans selection:bg-amber/30 overflow-hidden">
 {/* Toast Notification */}
 <AnimatePresence>
 {showToast && (
 <motion.div
 initial={{ opacity: 0, y: -50 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -50 }}
 className="fixed top-6 right-6 z-[60] bg-[#F97316] text-black px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3"
 >
 <div className="bg-black/10 p-2 rounded-full">
 <Star className="w-5 h-5 text-black" />
 </div>
 <div>
 <h4 className="font-bold text-sm uppercase tracking-wide">Welcome Back</h4>
 <p className="text-sm font-medium opacity-90">{decodeURIComponent(welcomeName || 'Staff Member')}</p>
 </div>
 </motion.div>
 )}
 </AnimatePresence>

 {/* Mobile Sidebar Overlay */}
 <AnimatePresence>
 {isSidebarOpen && (
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 onClick={() => setIsSidebarOpen(false)}
 className="fixed inset-0 bg-black/80 z-40 md:hidden backdrop-blur-sm"
 />
 )}
 </AnimatePresence>

 {/* Sidebar */}
 <motion.div
 className={`fixed md:static inset-y-0 left-0 w-64 border-r border-white/5 flex flex-col bg-[#0B0B0C]/80 backdrop-blur-xl z-50 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} shadow-[0_0_30px_rgba(0,0,0,0.5)]`}
 >
 <div className="p-8 flex justify-between items-center relative">
 <div>
  <div className="flex items-center gap-2 mb-2">
  <Image src="/new-logo.png" alt="Dayspring" width={140} height={48} className="object-contain h-10 w-auto" />
  </div>
  <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-display ml-1">Admin Ecosystem</p>
 </div>
 {/* Close button for mobile sidebar */}
 <button
 onClick={() => setIsSidebarOpen(false)}
 className="md:hidden text-white/40 hover:text-white"
 >
 <X size={20} />
 </button>
 </div>

 <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
 <SidebarItem
 icon={Book}
 label="Inventory"
 active={activeTab === 'inventory'}
 onClick={() => changeTab('inventory')}
 />
 <SidebarItem
 icon={Mail}
 label="Newsletter"
 active={activeTab === 'newsletter'}
 onClick={() => changeTab('newsletter')}
 />
 <SidebarItem
 icon={MessageSquare}
 label="Inquiries"
 active={activeTab === 'inquiries'}
 onClick={() => changeTab('inquiries')}
 />
 <SidebarItem
 icon={Star}
 label="Testimonials"
 active={activeTab === 'testimonials'}
 onClick={() => changeTab('testimonials')}
 />
 <SidebarItem
 icon={Layout}
 label="About Section"
 active={activeTab === 'about'}
 onClick={() => changeTab('about')}
 />
 </nav>

 <div className="p-4 border-t border-white/5 space-y-4">
 <div className="flex items-center gap-3 pb-2">
 <div className="w-8 h-8 rounded-full bg-[#F97316] flex items-center justify-center text-black font-bold">
 {displayName ? displayName[0].toUpperCase() : 'A'}
 </div>
 <div>
 <p className="text-base font-bold text-white tracking-tight leading-none">{displayName}</p>
 <p className="text-[10px] text-zinc-500 uppercase font-display font-semibold tracking-[0.2em] mt-1">Staff</p>
 </div>
 </div>
 <button
 onClick={() => setLogoutModalOpen(true)}
 className="w-full flex items-center gap-3 px-4 py-4 md:py-3 rounded-lg text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all hover:scale-[1.02] active:scale-[0.98]"
 >
 <LogOut className="w-5 h-5" />
 <span>Logout</span>
 </button>
 </div>
 </motion.div>

 {/* Main Content */}
 <main className="flex-1 overflow-y-auto overflow-x-hidden bg-[#0B0B0C] relative p-4 md:p-8">
 {/* Background Glows */}
 <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F97316]/5 rounded-full blur-[120px] pointer-events-none" />
 <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#F97316]/5 rounded-full blur-[120px] pointer-events-none" />

 <div className="relative z-10">
 <header className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 md:mb-8 gap-3 md:gap-4">
 <div className="flex items-center gap-4">
 <button
 onClick={() => setIsSidebarOpen(true)}
 className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg -ml-2"
 >
 <Menu size={24} />
 </button>
  <h2 className="text-xl md:text-2xl font-display font-bold text-white flex items-center gap-2">
  {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} <span className="text-white font-display font-light">Overview</span>
  </h2>
 </div>

 <div className="flex gap-4 w-full md:w-auto">
 <div className="relative flex-1 md:block">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
 <input
 type="text"
 placeholder="Search..."
 value={searchTerm}
 onChange={(e) => setSearchTerm(e.target.value)}
 className="w-full md:w-64 bg-white/5 border border-white/5 rounded-full pl-10 pr-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#F97316]/50 transition-colors"
 />
 </div>
 </div>
 </header>

 {/* Tab Content */}
 <div className="grid grid-cols-1 gap-6">
 <AnimatePresence mode="wait">
 {activeTab === 'inventory' && (
 <motion.div key="inventory" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
 <InventoryTab searchQuery={searchTerm} />
 </motion.div>
 )}
 {activeTab === 'newsletter' && (
 <motion.div key="newsletter" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
 <NewsletterTab searchQuery={searchTerm} />
 </motion.div>
 )}
 {activeTab === 'inquiries' && (
 <motion.div key="inquiries" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
 <InquiriesTab searchQuery={searchTerm} />
 </motion.div>
 )}
 {activeTab === 'testimonials' && (
 <motion.div key="testimonials" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
 <TestimonialsTab searchQuery={searchTerm} />
 </motion.div>
 )}
 {activeTab === 'about' && (
 <motion.div key="about" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
 <AboutTab />
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 </div>
 </main>



 {/* Logout Confirmation Modal */}
 <ConfirmationModal
 isOpen={logoutModalOpen}
 onClose={() => setLogoutModalOpen(false)}
 onConfirm={handleLogout}
 title="Log Out?"
 message="Are you sure you want to log out of the admin panel?"
 confirmText="Log Out"
 loading={isLoggingOut}
 isDanger={true}
 />
 </div>
 );
}

function SidebarItem({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) {
 return (
 <button
 onClick={onClick}
 className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-300 relative overflow-hidden group ${active
 ? 'bg-gradient-to-r from-[#F97316]/20 to-transparent text-[#F97316] -l-2 border-[#F97316]'
 : 'text-gray-400 hover:text-white hover:bg-white/5 -l-2 border-transparent'
 }`}
 >
 <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
 <Icon className={`w-5 h-5 relative z-10 ${active ? 'text-[#F97316]' : 'group-hover:scale-110 transition-transform'}`} />
 <span className="font-display font-medium tracking-wide">{label}</span>
 {active && <motion.div layoutId="sidebar-active" className="ml-auto w-1 h-1 rounded-full bg-[#F97316]" />}
 </button>
 )
}

export default function DashboardPage() {
 return (
 <Suspense fallback={<div className="min-h-screen bg-[#0B0B0C] flex items-center justify-center text-[#F97316]">Loading Ecosystem...</div>}>
 <DashboardContent />
 </Suspense>
 );
}

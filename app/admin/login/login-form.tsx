'use client';

import { useState, useActionState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Mail, Lock, User, CheckCircle, ChevronRight, Eye, EyeOff } from 'lucide-react';
import { handleAdminAuth, verifyOtpAction, resendOtpAction, AuthState } from '../actions';
import { useRouter } from 'next/navigation';
import Loader from '@/components/ui/Loader';

export default function AdminLoginForm() {
 const router = useRouter();
 const [mode, setMode] = useState<'login' | 'register'>('register');
 const [state, formAction, isPending] = useActionState(handleAdminAuth, { step: 'auth', mode: 'register' } as AuthState);
 const [showPassword, setShowPassword] = useState(false);

 // OTP State
 const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
 const [verifying, setVerifying] = useState(false);
 const [verificationError, setVerificationError] = useState<string | null>(null);
 const [timer, setTimer] = useState(60);
 const [resending, setResending] = useState(false);
 const [resendStatus, setResendStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

 // Use Effect to handle success redirect
 useEffect(() => {
 if (state.success) {
 const url = state.userName
 ? `/admin/dashboard?welcome=${encodeURIComponent(state.userName)}`
 : '/admin/dashboard';
 router.push(url);
 }
 }, [state.success, state.userName, router]);

 // OTP State timer logic
 useEffect(() => {
 let interval: NodeJS.Timeout;
 if (state.step === 'otp' && timer > 0) {
 interval = setInterval(() => {
 setTimer((prev) => prev - 1);
 }, 1000);
 }
 return () => clearInterval(interval);
 }, [state.step, timer]);

 const handleOtpChange = (index: number, value: string) => {
 if (value.length > 1) return;
 const newOtp = [...otp];
 newOtp[index] = value;
 setOtp(newOtp);
 if (value && index < 5) document.getElementById(`otp-${index + 1}`)?.focus();
 };

 const handleVerify = async () => {
 setVerifying(true);
 setVerificationError(null);
 const code = otp.join('');
 if (code.length !== 6) {
 setVerificationError('Enter full 6-digit code');
 setVerifying(false);
 return;
 }
 const res = await verifyOtpAction(state.email!, code);
 if (res.success) {
 const url = res.userName
 ? `/admin/dashboard?welcome=${encodeURIComponent(res.userName)}`
 : '/admin/dashboard';
 router.push(url);
 } else {
 setVerificationError(res.error || 'Failed to verify');
 setVerifying(false);
 }
 };

 const handleResend = async () => {
 if (timer > 0 || resending) return;
 setResending(true);
 setResendStatus(null);
 
 const res = await resendOtpAction(state.email!);
 if (res.success) {
 setResendStatus({ type: 'success', msg: 'Code resent!' });
 setTimer(60);
 } else {
 setResendStatus({ type: 'error', msg: res.error || 'Failed to resend' });
 }
 setResending(false);
 };

 return (
 <div className="w-full max-w-md perspective-1000">
 <AnimatePresence mode="wait">

 {/* OTP SCREEN */}
 {state.step === 'otp' ? (
 <motion.div
 key="otp"
 initial={{ opacity: 0, rotateY: 90 }}
 animate={{ opacity: 1, rotateY: 0 }}
 exit={{ opacity: 0, rotateY: -90 }}
 transition={{ duration: 0.5 }}
 className="bg-[#161618] border border-white/[0.08] p-6 sm:p-8 rounded-2xl shadow-2xl relative overflow-hidden"
 >
 <div className="text-center mb-8">
 <div className="w-14 h-14 bg-[#E8822A]/15 rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E8822A]/30">
 <CheckCircle className="h-7 w-7 text-[#E8822A]" />
 </div>
 <h2 className="font-display text-2xl font-semibold text-[#F4F1EA] mb-2">Verify Identity</h2>
 <p className="text-[#9E9A90] text-sm mb-4">Enter the code sent to <span className="text-[#F4F1EA]">{state.email}</span></p>
 <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0B0B0C] border border-white/[0.08] rounded-full">
 <div className={`w-1.5 h-1.5 rounded-full ${timer > 10 ? 'bg-[#E8822A]' : 'bg-red-500'} animate-pulse`} />
 <span className={`text-[10px] font-mono font-bold tracking-widest ${timer > 10 ? 'text-[#9E9A90]' : 'text-red-400'}`}>
 EXPIRES IN {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
 </span>
 </div>
 </div>

 <div className="space-y-6">
 <div className="flex justify-between gap-1 sm:gap-2">
 {otp.map((d, i) => (
 <input key={i} id={`otp-${i}`} type="text" maxLength={1} value={d} onChange={e => handleOtpChange(i, e.target.value)}
 className="w-10 h-12 sm:w-12 sm:h-14 bg-[#0B0B0C] border border-white/[0.1] rounded-lg text-center text-xl text-[#F4F1EA] focus:border-[#E8822A] focus:outline-none transition-colors"
 />
 ))}
 </div>
 {verificationError && <p className="text-red-400 text-sm text-center">{verificationError}</p>}
 <button onClick={handleVerify} disabled={verifying} className="w-full bg-[#E8822A] hover:bg-[#D4A853] text-[#0B0B0C] font-semibold py-3 rounded-full flex justify-center items-center gap-2 transition-colors">
 {verifying ? <Loader size={20} /> : 'Verify Code'}
 </button>

 <div className="text-center pt-2">
 <button 
 onClick={handleResend} 
 disabled={timer > 0 || resending}
 className={`text-xs uppercase tracking-widest font-semibold transition-all ${timer > 0 ? 'text-white/20' : 'text-[#E8822A] hover:text-[#F4F1EA]'}`}
 >
 {resending ? 'Sending...' : timer > 0 ? `Resend in ${timer}s` : 'Resend Code'}
 </button>
 {resendStatus && (
 <p className={`mt-2 text-[10px] uppercase tracking-tighter ${resendStatus.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
 {resendStatus.msg}
 </p>
 )}
 </div>
 </div>
 </motion.div>
 ) : (

 /* AUTH SCREEN (Login / Register) */
 <motion.div
 key="auth"
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 className="bg-[#161618] border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
 >
 {/* Visual Toggle Header */}
 <div className="flex border-b border-white/[0.06]">
 <button
 type="button"
 onClick={() => setMode('register')}
 className={`flex-1 py-4 text-xs font-semibold tracking-[0.14em] transition-colors relative ${mode === 'register' ? 'text-[#E8822A]' : 'text-[#9E9A90] hover:text-[#F4F1EA]'}`}
 >
 NEW STAFF
 {mode === 'register' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E8822A]" />}
 </button>
 <button
 type="button"
 onClick={() => setMode('login')}
 className={`flex-1 py-4 text-xs font-semibold tracking-[0.14em] transition-colors relative ${mode === 'login' ? 'text-[#E8822A]' : 'text-[#9E9A90] hover:text-[#F4F1EA]'}`}
 >
 EXISTING STAFF
 {mode === 'login' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E8822A]" />}
 </button>
 </div>

 <div className="p-6 sm:p-8">
 <form action={formAction} className="space-y-5" autoComplete="on">
 <input type="hidden" name="mode" value={mode} />

 {/* Hidden Decoys to catch browser pre-fill - Must be "visible" to browser but invisible to user */}
 <div 
 className="sr-only" 
 aria-hidden="true" 
 style={{ 
 position: 'absolute', 
 opacity: 0, 
 height: '1px', 
 width: '1px', 
 overflow: 'hidden',
 top: 0,
 left: 0,
 pointerEvents: 'none'
 }}
 >
 <label htmlFor="decoy-email">Email</label>
 <input id="decoy-email" type="text" name="decoy-email" autoComplete="username" />
 <label htmlFor="decoy-password">Password</label>
 <input id="decoy-password" type="password" name="decoy-password" autoComplete="current-password" />
 </div>

 {/* Name Field (Register Only) */}
 <AnimatePresence>
 {mode === 'register' && (
 <motion.div
 initial={{ height: 0, opacity: 0 }}
 animate={{ height: 'auto', opacity: 1 }}
 exit={{ height: 0, opacity: 0 }}
 className="overflow-hidden"
 >
 <div className="space-y-2 mb-5">
 <label className="text-[11px] uppercase tracking-[0.18em] text-[#9E9A90] font-medium ml-1">Full Name</label>
 <div className="relative group">
 <User className="absolute left-3 top-3 h-5 w-5 text-[#9E9A90] group-focus-within:text-[#E8822A] transition-colors" />
 <input
 name="name"
 type="text"
 placeholder="Caleb"
 autoComplete="name"
 className="w-full bg-[#0B0B0C] border border-white/[0.1] rounded-xl py-3 pl-10 pr-4 text-[#F4F1EA] focus:border-[#E8822A]/60 focus:outline-none transition-colors"
 />
 </div>
 </div>
 </motion.div>
 )}
 </AnimatePresence>

 <div className="space-y-2">
 <label className="text-[11px] uppercase tracking-[0.18em] text-[#9E9A90] font-medium ml-1">Email Address</label>
 <div className="relative group">
 <Mail className="absolute left-3 top-3 h-5 w-5 text-[#9E9A90] group-focus-within:text-[#E8822A] transition-colors" />
 <input
 name="email"
 type="email"
 required
 placeholder="staff@gmail.com"
 autoComplete="username"
 className="w-full bg-[#0B0B0C] border border-white/[0.1] rounded-xl py-3 pl-10 pr-4 text-[#F4F1EA] focus:border-[#E8822A]/60 focus:outline-none transition-colors autofill-dark"
 />
 </div>
 </div>

 <div className="space-y-2">
 <label className="text-[11px] uppercase tracking-[0.18em] text-[#9E9A90] font-medium ml-1">Password</label>
 <div className="relative group">
 <Lock className="absolute left-3 top-3 h-5 w-5 text-[#9E9A90] group-focus-within:text-[#E8822A] transition-colors" />
 <input
 name="password"
 type={showPassword ? "text" : "password"}
 required
 placeholder="••••••••"
 autoComplete="current-password"
 className="w-full bg-[#0B0B0C] border border-white/[0.1] rounded-xl py-3 pl-10 pr-10 text-[#F4F1EA] focus:border-[#E8822A]/60 focus:outline-none transition-colors autofill-dark"
 />
 <button
 type="button"
 onClick={() => setShowPassword(!showPassword)}
 className="absolute right-1 top-1 p-2 text-[#9E9A90] hover:text-[#F4F1EA] transition-colors focus:outline-none"
 >
 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
 </button>
 </div>
 </div>

 {state.error && (
 <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-200 text-xs">{state.error}</div>
 )}

 <button disabled={isPending} className="w-full bg-[#E8822A] hover:bg-[#D4A853] text-[#0B0B0C] font-semibold py-3.5 rounded-full flex items-center justify-center gap-2 transition-colors uppercase text-xs tracking-[0.12em]">
 {isPending ? <Loader size={20} /> : (
 <>
 <span>{mode === 'login' ? 'Sign In' : 'Continue'}</span>
 <ArrowRight size={18} />
 </>
 )}
 </button>
 </form>
 </div>
 </motion.div>
 )}
 </AnimatePresence>

 <style jsx global>{`
 .autofill-dark:-webkit-autofill,
 .autofill-dark:-webkit-autofill:hover,
 .autofill-dark:-webkit-autofill:focus {
 -webkit-text-fill-color: white !important;
 -webkit-box-shadow: 0 0 0px 1000px #1a1a1c inset !important;
 transition: background-color 5000s ease-in-out 0s;
 }
 `}</style>
 </div>
 );
}

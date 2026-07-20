'use client';

export default function Loader({ className, size = 24 }: { className?: string, size?: number | string }) {
 // Generate 12 ticks for standard iOS spinner
 return (
 <div className={`relative inline-flex items-center justify-center ${className || ''}`} style={{ width: size, height: size }}>
 {Array.from({ length: 12 }).map((_, i) => (
 <div
 key={i}
 className="absolute w-[8%] h-[24%] bg-current rounded-full animate-ios-spinner"
 style={{
 top: '38%',
 left: '46%',
 transform: `rotate(${i * 30}deg) translate(0, -130%)`,
 animationDelay: `${(i - 12) * 0.1}s`,
 }}
 />
 ))}
 </div>
 );
}

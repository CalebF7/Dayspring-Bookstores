
import { motion } from 'framer-motion';

export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
 return (
 <motion.svg
 viewBox="0 0 32 32"
 fill="none"
 xmlns="http://www.w3.org/2000/svg"
 className={className}
 whileHover={{ scale: 1.1, rotate: 180 }}
 transition={{ duration: 0.8, ease: "easeInOut" }}
 >
 <circle cx="16" cy="16" r="16" className="fill-amber/20" />
 <path
 d="M16 4L19 12L28 16L19 20L16 28L13 20L4 16L13 12L16 4Z"
 className="fill-amber"
 />
 <circle cx="16" cy="16" r="4" className="fill-charcoal" />
 </motion.svg>
 );
}

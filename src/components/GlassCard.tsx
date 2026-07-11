import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  id?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  id,
  onClick,
  hoverEffect = true
}: GlassCardProps) {
  return (
    <motion.div
      id={id}
      onClick={onClick}
      className={`relative overflow-hidden bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl p-6 shadow-[0_4px_24px_rgba(122,92,80,0.06)] transition-all duration-300 ${
        hoverEffect ? 'hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(122,92,80,0.12)] hover:border-ba-gold/30' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      whileHover={hoverEffect ? { scale: 1.01 } : undefined}
      whileTap={onClick ? { scale: 0.99 } : undefined}
    >
      {/* Decorative Gold Corner Glow (extremely subtle highlight) */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-ba-gold/10 to-transparent pointer-events-none rounded-tr-2xl" />
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}

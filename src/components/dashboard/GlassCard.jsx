/**
 * GlassCard.jsx
 * Reusable glassmorphism card with animated border gradient,
 * hover lift, and soft glow — the foundational surface component.
 */
import React from 'react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 24,
      delay,
    },
  }),
};

export default function GlassCard({
  children,
  className = '',
  delay = 0,
  hover = true,
  glowColor = 'rgba(124,58,237,0.15)',
  onClick,
  noPadding = false,
}) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      custom={delay}
      whileHover={
        hover
          ? {
              y: -4,
              scale: 1.015,
              transition: { type: 'spring', stiffness: 400, damping: 20 },
            }
          : {}
      }
      onClick={onClick}
      className={`
        relative group rounded-2xl overflow-hidden cursor-default
        bg-[#121826]/60 backdrop-blur-xl
        border border-white/[0.06]
        shadow-[0_8px_32px_rgba(0,0,0,0.3)]
        ${noPadding ? '' : 'p-6'}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Animated border gradient on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${glowColor}, transparent 60%)`,
        }}
      />
      {/* Top highlight line */}
      <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

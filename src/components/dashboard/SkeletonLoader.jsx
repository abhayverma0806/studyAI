/**
 * SkeletonLoader.jsx
 * Premium shimmer loading states for cards.
 * Provides visual continuity while data loads.
 */
import React from 'react';
import { motion } from 'framer-motion';

function SkeletonPulse({ className = '', width = '100%', height = '16px' }) {
  return (
    <motion.div
      className={`rounded-lg ${className}`}
      style={{ width, height }}
      animate={{ opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div
        className="w-full h-full rounded-lg"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmerSlide 2s ease-in-out infinite',
        }}
      />
    </motion.div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-[#121826]/60 backdrop-blur-xl border border-white/[0.06] p-6 space-y-4">
      <div className="flex items-center gap-3">
        <SkeletonPulse width="40px" height="40px" className="rounded-xl" />
        <SkeletonPulse width="100px" height="14px" />
      </div>
      <SkeletonPulse width="60%" height="28px" />
      <SkeletonPulse width="80%" height="12px" />
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="rounded-2xl bg-[#121826]/60 backdrop-blur-xl border border-white/[0.06] p-6 space-y-4">
      <SkeletonPulse width="140px" height="18px" />
      <div className="flex items-end gap-2 h-32 pt-4">
        {Array.from({ length: 7 }).map((_, i) => (
          <SkeletonPulse
            key={i}
            width="100%"
            height={`${30 + Math.random() * 70}%`}
            className="rounded-t-md"
          />
        ))}
      </div>
    </div>
  );
}

export default SkeletonPulse;

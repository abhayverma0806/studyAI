/**
 * UpgradeBanner.jsx
 * Premium upgrade CTA banner with animated gradient and glow.
 */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, ArrowRight, Sparkles, X } from 'lucide-react';
import PricingModal from '../PricingModal';

export default function UpgradeBanner() {
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 24 }}
        className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-r from-[#7C3AED]/20 via-[#A855F7]/10 to-[#06B6D4]/15 border border-[#7C3AED]/20"
      >
        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.08), transparent)',
            backgroundSize: '200% 100%',
          }}
        />
        {/* Floating orbs */}
        <div className="absolute top-0 right-10 w-32 h-32 bg-[#A855F7]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-20 w-24 h-24 bg-[#06B6D4]/10 rounded-full blur-3xl" />

        <button onClick={() => setDismissed(true)} className="absolute top-3 right-3 p-1 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05] transition-colors">
          <X size={14} />
        </button>

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Crown size={22} className="text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="text-sm font-bold text-[#F8FAFC]">Unlock StudyAI Pro</h3>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#F59E0B]/15 text-[#F59E0B] font-semibold flex items-center gap-1">
                  <Sparkles size={8} /> Limited Offer
                </span>
              </div>
              <p className="text-xs text-[#94A3B8]">Unlimited AI, priority access, larger uploads, and more</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.04, x: 2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsPricingOpen(true)}
            className="ml-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white text-xs font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow whitespace-nowrap"
          >
            View Plans <ArrowRight size={14} />
          </motion.button>
        </div>
      </motion.div>
      <PricingModal isOpen={isPricingOpen} onClose={() => setIsPricingOpen(false)} />
    </>
  );
}

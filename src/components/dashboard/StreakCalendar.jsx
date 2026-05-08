/**
 * StreakCalendar.jsx
 * Visual daily learning streak with animated cells.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import GlassCard from './GlassCard';

const last14Days = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (13 - i));
  const active = Math.random() > 0.25;
  const intensity = active ? Math.random() : 0;
  return { date: d, active, intensity, label: d.toLocaleDateString('en', { weekday: 'narrow' }) };
});

export default function StreakCalendar() {
  const streak = 14;
  return (
    <GlassCard delay={0.5}>
      <div className="flex items-center gap-2 mb-4">
        <Flame size={18} className="text-orange-400" />
        <h3 className="text-sm font-semibold text-[#F8FAFC]">Daily Streak</h3>
        <span className="ml-auto text-lg font-bold text-orange-400">{streak} 🔥</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {last14Days.map((day, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20, delay: i * 0.04 + 0.5 }}
            className="aspect-square rounded-lg flex items-center justify-center text-[9px] text-[#94A3B8] relative"
            style={{
              background: day.active
                ? `rgba(249,115,22,${0.15 + day.intensity * 0.4})`
                : 'rgba(255,255,255,0.03)',
              border: day.active ? '1px solid rgba(249,115,22,0.3)' : '1px solid rgba(255,255,255,0.04)',
            }}
          >
            {day.label}
            {day.active && day.intensity > 0.7 && (
              <div className="absolute inset-0 rounded-lg bg-orange-400/10 blur-sm" />
            )}
          </motion.div>
        ))}
      </div>
      <p className="text-[10px] text-[#94A3B8] mt-3 text-center">Keep it going! You're on fire.</p>
    </GlassCard>
  );
}

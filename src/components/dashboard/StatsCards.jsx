/**
 * StatsCards.jsx
 * AI usage analytics cards with animated counters and glow effects.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Target, Clock, TrendingUp, BookOpen } from 'lucide-react';
import GlassCard from './GlassCard';
import AnimatedCounter from './AnimatedCounter';

const stats = [
  { label: 'AI Queries Today', value: 47, icon: Brain, color: '#7C3AED', change: '+12%', suffix: '' },
  { label: 'Learning Streak', value: 14, icon: Zap, color: '#F59E0B', change: '🔥', suffix: ' days' },
  { label: 'Quiz Score Avg', value: 87, icon: Target, color: '#06B6D4', change: '+5%', suffix: '%' },
  { label: 'Study Hours', value: 3.5, icon: Clock, color: '#10B981', change: '+0.8h', suffix: 'h' },
  { label: 'Topics Mastered', value: 23, icon: TrendingUp, color: '#A855F7', change: '+3', suffix: '' },
  { label: 'PDFs Summarized', value: 12, icon: BookOpen, color: '#EC4899', change: '+2', suffix: '' },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function StatsCards() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <GlassCard key={stat.label} delay={i * 0.08} glowColor={`${stat.color}25`}>
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${stat.color}15` }}
              >
                <Icon size={20} style={{ color: stat.color }} />
              </div>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-[#F8FAFC] mb-1">
              <AnimatedCounter
                target={stat.value}
                delay={i * 0.1 + 0.3}
                suffix={stat.suffix}
                decimals={stat.value % 1 !== 0 ? 1 : 0}
              />
            </div>
            <p className="text-xs text-[#94A3B8]">{stat.label}</p>
          </GlassCard>
        );
      })}
    </motion.div>
  );
}

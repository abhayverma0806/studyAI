/**
 * RecentActivity.jsx
 * Timeline of recent study sessions with stagger animations.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileText, Target, MessageSquare, Clock } from 'lucide-react';
import GlassCard from './GlassCard';

const activities = [
  { type: 'explain', title: 'Studied: Neural Networks', time: '12 min ago', icon: Sparkles, color: '#7C3AED' },
  { type: 'quiz', title: 'Quiz: Data Structures — 92%', time: '1 hour ago', icon: Target, color: '#06B6D4' },
  { type: 'summarize', title: 'Summarized: ML Research Paper', time: '3 hours ago', icon: FileText, color: '#EC4899' },
  { type: 'chat', title: 'Asked: "Explain backpropagation"', time: '5 hours ago', icon: MessageSquare, color: '#10B981' },
  { type: 'explain', title: 'Studied: React Hooks', time: 'Yesterday', icon: Sparkles, color: '#7C3AED' },
  { type: 'quiz', title: 'Quiz: Algorithms — 88%', time: 'Yesterday', icon: Target, color: '#06B6D4' },
];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } };
const item = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
};

export default function RecentActivity() {
  return (
    <GlassCard delay={0.6}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-[#F8FAFC]">Recent Sessions</h3>
        <Clock size={14} className="text-[#94A3B8]" />
      </div>
      <motion.div variants={container} initial="hidden" animate="visible" className="space-y-1">
        {activities.map((act, i) => {
          const Icon = act.icon;
          return (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ x: 4, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.03] transition-colors cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${act.color}12` }}>
                <Icon size={14} style={{ color: act.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[#F8FAFC] truncate group-hover:text-[#A855F7] transition-colors">{act.title}</p>
                <p className="text-[10px] text-[#94A3B8]">{act.time}</p>
              </div>
              <motion.div className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100" style={{ background: act.color }} />
            </motion.div>
          );
        })}
      </motion.div>
    </GlassCard>
  );
}

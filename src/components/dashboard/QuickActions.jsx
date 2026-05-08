/**
 * QuickActions.jsx
 * Quick action cards for AI features with hover effects.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, FileText, Target, MessageSquare, Mic, BookOpen } from 'lucide-react';

const actions = [
  { label: 'AI Study Assistant', desc: 'Get explanations on any topic', icon: Sparkles, color: '#7C3AED', path: '/explain' },
  { label: 'Smart Quiz', desc: 'Generate quizzes instantly', icon: Target, color: '#06B6D4', path: '/quiz' },
  { label: 'PDF Summarizer', desc: 'Summarize documents with AI', icon: FileText, color: '#EC4899', path: '/summarize' },
  { label: 'Voice Notes AI', desc: 'Talk to your AI tutor', icon: Mic, color: '#F59E0B', path: '/chat' },
  { label: 'Ask Anything', desc: 'Chat with AI assistant', icon: MessageSquare, color: '#10B981', path: '/chat' },
  { label: 'Study Sessions', desc: 'Review past learning', icon: BookOpen, color: '#A855F7', path: '/' },
];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const item = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 22 } },
};

export default function QuickActions() {
  const navigate = useNavigate();
  return (
    <div>
      <h3 className="text-sm font-semibold text-[#F8FAFC] mb-4">Quick Actions</h3>
      <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.label}
              variants={item}
              whileHover={{ y: -3, scale: 1.02, transition: { type: 'spring', stiffness: 400, damping: 18 } }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(action.path)}
              className="relative group text-left p-4 rounded-2xl bg-[#121826]/50 backdrop-blur-lg border border-white/[0.05] hover:border-white/[0.1] transition-all overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" style={{ background: `radial-gradient(circle at 30% 30%, ${action.color}12, transparent 70%)` }} />
              <div className="relative z-10">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: `${action.color}15` }}>
                  <Icon size={18} style={{ color: action.color }} />
                </div>
                <p className="text-xs font-semibold text-[#F8FAFC] mb-0.5">{action.label}</p>
                <p className="text-[10px] text-[#94A3B8] leading-relaxed">{action.desc}</p>
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}

/**
 * AIRecommendations.jsx
 * AI-powered topic recommendations with animated cards.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ArrowRight, TrendingUp } from 'lucide-react';
import GlassCard from './GlassCard';

const recommendations = [
  { topic: 'Transformer Architecture', reason: 'Based on your Neural Networks study', difficulty: 'Intermediate', match: 94 },
  { topic: 'Dynamic Programming', reason: 'Complement your DSA knowledge', difficulty: 'Advanced', match: 89 },
  { topic: 'React Server Components', reason: 'Trending in your field', difficulty: 'Intermediate', match: 87 },
  { topic: 'System Design Basics', reason: 'Recommended for interviews', difficulty: 'Beginner', match: 92 },
];

const difficultyColors = {
  Beginner: '#10B981',
  Intermediate: '#F59E0B',
  Advanced: '#EF4444',
};

export default function AIRecommendations() {
  return (
    <GlassCard delay={0.7}>
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb size={16} className="text-[#F59E0B]" />
        <h3 className="text-sm font-semibold text-[#F8FAFC]">AI Recommendations</h3>
        <span className="ml-auto text-[10px] text-[#94A3B8] flex items-center gap-1">
          <TrendingUp size={10} /> Personalized
        </span>
      </div>
      <div className="space-y-2">
        {recommendations.map((rec, i) => (
          <motion.div
            key={rec.topic}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.08, type: 'spring', stiffness: 300, damping: 24 }}
            whileHover={{ x: 4, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
            className="group flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center text-[10px] font-bold text-[#F59E0B]">
              {rec.match}%
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[#F8FAFC] group-hover:text-[#A855F7] transition-colors">{rec.topic}</p>
              <p className="text-[10px] text-[#94A3B8]">{rec.reason}</p>
            </div>
            <span className="text-[9px] px-2 py-0.5 rounded-full font-medium" style={{ background: `${difficultyColors[rec.difficulty]}15`, color: difficultyColors[rec.difficulty] }}>
              {rec.difficulty}
            </span>
            <ArrowRight size={12} className="text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}

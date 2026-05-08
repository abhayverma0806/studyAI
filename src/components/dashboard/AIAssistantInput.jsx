/**
 * AIAssistantInput.jsx
 * Premium AI input section with glowing border and micro-animations.
 */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Send, Sparkles, Paperclip } from 'lucide-react';

export default function AIAssistantInput() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) navigate('/chat');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 24 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={16} className="text-[#A855F7]" />
        <h3 className="text-sm font-semibold text-[#F8FAFC]">Ask AI Anything</h3>
      </div>
      <form onSubmit={handleSubmit}>
        <motion.div
          animate={{ borderColor: focused ? 'rgba(124,58,237,0.4)' : 'rgba(255,255,255,0.06)' }}
          transition={{ duration: 0.3 }}
          className="relative rounded-2xl bg-[#121826]/60 backdrop-blur-xl overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {/* Animated glow when focused */}
          {focused && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ boxShadow: '0 0 30px rgba(124,58,237,0.15), inset 0 0 30px rgba(124,58,237,0.05)' }}
            />
          )}
          <div className="relative flex items-center gap-3 p-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Ask me anything about your studies..."
              className="flex-1 bg-transparent text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 outline-none"
            />
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-xl text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05] transition-colors"
            >
              <Paperclip size={16} />
            </motion.button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-lg shadow-purple-500/20"
            >
              <Send size={16} />
            </motion.button>
          </div>
          {/* Quick suggestions */}
          <div className="flex gap-2 px-4 pb-3 flex-wrap">
            {['Explain quantum computing', 'Summarize my notes', 'Quiz me on React'].map((s) => (
              <motion.button
                key={s}
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setQuery(s)}
                className="text-[10px] px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#7C3AED]/30 transition-all"
              >
                {s}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </form>
    </motion.div>
  );
}

/**
 * CommandPalette.jsx
 * Modal command palette with smooth spring animation.
 * Triggered by Ctrl+K / Cmd+K. Inspired by Raycast and Linear.
 */
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  LayoutDashboard,
  Sparkles,
  FileText,
  Target,
  MessageSquare,
  Zap,
  Mic,
  BookOpen,
  Command,
} from 'lucide-react';

const commands = [
  { id: 'dashboard', label: 'Go to Dashboard', icon: LayoutDashboard, path: '/', category: 'Navigation' },
  { id: 'explain', label: 'Explain a Topic', icon: Sparkles, path: '/explain', category: 'Navigation' },
  { id: 'summarize', label: 'Summarize PDF', icon: FileText, path: '/summarize', category: 'Navigation' },
  { id: 'quiz', label: 'Start a Quiz', icon: Target, path: '/quiz', category: 'Navigation' },
  { id: 'chat', label: 'Ask Anything', icon: MessageSquare, path: '/chat', category: 'Navigation' },
  { id: 'voice', label: 'Voice Notes AI', icon: Mic, path: '/chat', category: 'Quick Actions' },
  { id: 'streak', label: 'View Learning Streak', icon: Zap, path: '/', category: 'Quick Actions' },
  { id: 'sessions', label: 'Recent Sessions', icon: BookOpen, path: '/', category: 'Quick Actions' },
];

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const filtered = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      navigate(filtered[selectedIndex].path);
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-[560px] max-w-[90vw] z-[101]
                       bg-[#121826]/95 backdrop-blur-2xl rounded-2xl border border-white/[0.08]
                       shadow-[0_25px_60px_rgba(0,0,0,0.5)] overflow-hidden"
            onKeyDown={handleKeyDown}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.06]">
              <Search size={18} className="text-[#94A3B8] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands..."
                className="flex-1 bg-transparent text-[#F8FAFC] placeholder-[#94A3B8]/60
                           text-sm outline-none"
              />
              <kbd className="text-[10px] text-[#94A3B8] bg-white/[0.06] px-2 py-1 rounded-md border border-white/[0.08] font-mono">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[320px] overflow-y-auto py-2">
              {filtered.length === 0 && (
                <div className="px-5 py-8 text-center text-[#94A3B8] text-sm">
                  No commands found
                </div>
              )}
              {['Navigation', 'Quick Actions'].map((category) => {
                const items = filtered.filter((c) => c.category === category);
                if (items.length === 0) return null;
                return (
                  <div key={category}>
                    <div className="px-5 py-2 text-[10px] font-semibold uppercase tracking-widest text-[#94A3B8]/50">
                      {category}
                    </div>
                    {items.map((cmd) => {
                      const globalIdx = filtered.indexOf(cmd);
                      const isSelected = globalIdx === selectedIndex;
                      const Icon = cmd.icon;
                      return (
                        <motion.button
                          key={cmd.id}
                          onClick={() => {
                            navigate(cmd.path);
                            onClose();
                          }}
                          onMouseEnter={() => setSelectedIndex(globalIdx)}
                          className={`w-full flex items-center gap-3 px-5 py-2.5 text-sm transition-colors
                            ${isSelected
                              ? 'bg-[#7C3AED]/15 text-[#A855F7]'
                              : 'text-[#F8FAFC]/80 hover:bg-white/[0.03]'
                            }`}
                          layout
                        >
                          <Icon size={16} className={isSelected ? 'text-[#A855F7]' : 'text-[#94A3B8]'} />
                          <span className="flex-1 text-left">{cmd.label}</span>
                          {isSelected && (
                            <motion.span
                              layoutId="command-indicator"
                              className="text-[10px] text-[#94A3B8] bg-white/[0.06] px-1.5 py-0.5 rounded font-mono"
                            >
                              ↵
                            </motion.span>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-white/[0.06] text-[10px] text-[#94A3B8]/50">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="bg-white/[0.06] px-1.5 py-0.5 rounded border border-white/[0.08] font-mono">↑↓</kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="bg-white/[0.06] px-1.5 py-0.5 rounded border border-white/[0.08] font-mono">↵</kbd>
                  Select
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Command size={10} />
                <span>StudyAI Command Palette</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

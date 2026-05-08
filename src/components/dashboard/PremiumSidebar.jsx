/**
 * PremiumSidebar.jsx
 * Floating sidebar with animated active indicator, hover glow,
 * collapsible behavior, and profile section.
 * Inspired by Linear + Raycast sidebar patterns.
 */
import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Sparkles,
  FileText,
  Target,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Settings,
  Crown,
  Command,
  User,
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Explain', path: '/explain', icon: Sparkles },
  { name: 'Summarize', path: '/summarize', icon: FileText },
  { name: 'Quiz Me', path: '/quiz', icon: Target },
  { name: 'Ask AI', path: '/chat', icon: MessageSquare },
];

/* ─── Sidebar Animation Variants ─── */
const sidebarVariants = {
  expanded: { width: 260, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  collapsed: { width: 76, transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

const labelVariants = {
  show: { opacity: 1, x: 0, transition: { delay: 0.1, duration: 0.2 } },
  hide: { opacity: 0, x: -10, transition: { duration: 0.1 } },
};

export default function PremiumSidebar({ onCommandPalette }) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <motion.aside
      variants={sidebarVariants}
      animate={collapsed ? 'collapsed' : 'expanded'}
      className="fixed left-4 top-4 bottom-4 z-50 flex flex-col
                 bg-[#0B1020]/80 backdrop-blur-2xl rounded-2xl
                 border border-white/[0.06]
                 shadow-[0_8px_40px_rgba(0,0,0,0.4)]
                 overflow-hidden select-none"
    >
      {/* ── Logo ── */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <motion.div
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center shadow-lg shadow-purple-500/25"
          whileHover={{ scale: 1.08, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <Sparkles size={18} className="text-white" />
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              variants={labelVariants}
              initial="hide"
              animate="show"
              exit="hide"
              className="text-lg font-bold bg-gradient-to-r from-[#F8FAFC] to-[#94A3B8] bg-clip-text text-transparent whitespace-nowrap"
            >
              StudyAI
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* ── Command Palette Trigger ── */}
      <div className="px-3 mb-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onCommandPalette}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl
                     bg-white/[0.03] border border-white/[0.06]
                     text-[#94A3B8] text-xs hover:bg-white/[0.06] transition-colors"
        >
          <Command size={14} />
          <AnimatePresence>
            {!collapsed && (
              <motion.span variants={labelVariants} initial="hide" animate="show" exit="hide" className="flex-1 text-left whitespace-nowrap">
                Search...
              </motion.span>
            )}
          </AnimatePresence>
          {!collapsed && (
            <kbd className="text-[10px] bg-white/[0.06] px-1.5 py-0.5 rounded border border-white/[0.08] font-mono">
              ⌘K
            </kbd>
          )}
        </motion.button>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <NavLink key={item.path} to={item.path}>
              <motion.div
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                  ${isActive
                    ? 'text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                whileHover={{ x: 2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                {/* Active background */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-[#7C3AED]/15 border border-[#7C3AED]/20"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}

                {/* Icon with glow */}
                <div className="relative z-10">
                  <Icon size={18} className={isActive ? 'text-[#A855F7]' : ''} />
                  {isActive && (
                    <div className="absolute inset-0 blur-md bg-[#A855F7]/40 rounded-full" />
                  )}
                </div>

                {/* Label */}
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      variants={labelVariants}
                      initial="hide"
                      animate="show"
                      exit="hide"
                      className="relative z-10 whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      {/* ── Upgrade Banner ── */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-3 mb-3"
          >
            <div className="relative overflow-hidden rounded-xl p-4 bg-gradient-to-br from-[#7C3AED]/20 to-[#06B6D4]/10 border border-[#7C3AED]/20">
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#A855F7]/10 rounded-full blur-2xl" />
              <div className="flex items-center gap-2 mb-2">
                <Crown size={14} className="text-[#A855F7]" />
                <span className="text-xs font-semibold text-[#F8FAFC]">Go Pro</span>
              </div>
              <p className="text-[10px] text-[#94A3B8] leading-relaxed mb-3">
                Unlimited AI, priority access, larger uploads
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-2 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white text-xs font-semibold
                           shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-shadow"
              >
                Upgrade
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Bottom Section ── */}
      <div className="px-3 pb-4 space-y-2 border-t border-white/[0.04] pt-3">
        {/* Profile */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/[0.03] transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#7C3AED] flex items-center justify-center text-white text-xs font-bold shadow-md">
            A
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div variants={labelVariants} initial="hide" animate="show" exit="hide" className="whitespace-nowrap">
                <p className="text-xs font-medium text-[#F8FAFC]">Abhay Verma</p>
                <p className="text-[10px] text-[#94A3B8]">Free Plan</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Collapse Toggle */}
        <motion.button
          onClick={() => setCollapsed((c) => !c)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl
                     text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.03] transition-colors text-xs"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          <AnimatePresence>
            {!collapsed && (
              <motion.span variants={labelVariants} initial="hide" animate="show" exit="hide">
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.aside>
  );
}

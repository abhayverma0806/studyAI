/**
 * Dashboard.jsx — Premium AI Learning Assistant Dashboard
 * Assembles all dashboard sections with staggered page-level animations.
 * Motion-first design with scroll-triggered reveals.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import StatsCards from '../components/dashboard/StatsCards';
import LearningChart from '../components/dashboard/LearningChart';
import StreakCalendar from '../components/dashboard/StreakCalendar';
import QuickActions from '../components/dashboard/QuickActions';
import RecentActivity from '../components/dashboard/RecentActivity';
import AIRecommendations from '../components/dashboard/AIRecommendations';
import AIAssistantInput from '../components/dashboard/AIAssistantInput';
import UpgradeBanner from '../components/dashboard/UpgradeBanner';

/* ─── Page-level stagger container ─── */
const pageVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  },
};

/* ─── Greeting Header ─── */
function GreetingHeader() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.05 }}
      className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
    >
      <div>
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 24 }}
          className="flex items-center gap-2 mb-2"
        >
          <span className="text-xs font-medium text-[#94A3B8] bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.06]">
            ✨ AI-Powered Learning
          </span>
        </motion.div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          {greeting},{' '}
          <span className="bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#06B6D4] bg-clip-text text-transparent">
            Abhay
          </span>
        </h1>
        <p className="text-sm text-[#94A3B8] mt-1.5">
          Here's your learning overview for today. Keep the momentum going!
        </p>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, type: 'spring', stiffness: 300, damping: 20 }}
        className="flex items-center gap-2"
      >
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121826]/60 border border-white/[0.06] text-xs text-[#94A3B8]">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          AI Status: Online
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Dashboard() {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="max-w-[1200px] mx-auto space-y-8"
    >
      {/* ── Greeting ── */}
      <GreetingHeader />

      {/* ── Stats Grid ── */}
      <motion.section variants={sectionVariants}>
        <StatsCards />
      </motion.section>

      {/* ── Chart + Streak Row ── */}
      <motion.section variants={sectionVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <LearningChart />
        <StreakCalendar />
      </motion.section>

      {/* ── Quick Actions ── */}
      <motion.section variants={sectionVariants}>
        <QuickActions />
      </motion.section>

      {/* ── AI Input ── */}
      <motion.section variants={sectionVariants}>
        <AIAssistantInput />
      </motion.section>

      {/* ── Activity + Recommendations Row ── */}
      <motion.section variants={sectionVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentActivity />
        <AIRecommendations />
      </motion.section>

      {/* ── Upgrade Banner ── */}
      <motion.section variants={sectionVariants}>
        <UpgradeBanner />
      </motion.section>

      {/* Bottom spacer */}
      <div className="h-8" />
    </motion.div>
  );
}

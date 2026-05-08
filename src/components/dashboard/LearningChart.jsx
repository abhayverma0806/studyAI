/**
 * LearningChart.jsx
 * Animated area chart showing weekly learning progress using Recharts.
 */
import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import GlassCard from './GlassCard';

const data = [
  { day: 'Mon', hours: 2.5, quizzes: 3 },
  { day: 'Tue', hours: 3.8, quizzes: 5 },
  { day: 'Wed', hours: 1.2, quizzes: 2 },
  { day: 'Thu', hours: 4.1, quizzes: 6 },
  { day: 'Fri', hours: 3.0, quizzes: 4 },
  { day: 'Sat', hours: 5.2, quizzes: 8 },
  { day: 'Sun', hours: 4.5, quizzes: 7 },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#121826]/95 backdrop-blur-xl border border-white/[0.08] rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-xs font-semibold text-[#F8FAFC] mb-1">{label}</p>
      <p className="text-xs text-[#A855F7]">{payload[0]?.value}h studied</p>
      <p className="text-xs text-[#06B6D4]">{payload[1]?.value} quizzes</p>
    </div>
  );
}

export default function LearningChart() {
  return (
    <GlassCard delay={0.4} className="col-span-full lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-semibold text-[#F8FAFC]">Weekly Progress</h3>
          <p className="text-xs text-[#94A3B8] mt-0.5">Study hours & quiz activity</p>
        </div>
        <div className="flex gap-4 text-[10px]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#A855F7]" /> Hours
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4]" /> Quizzes
          </span>
        </div>
      </div>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradPurple" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A855F7" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#A855F7" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradCyan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="hours" stroke="#A855F7" fill="url(#gradPurple)" strokeWidth={2} />
            <Area type="monotone" dataKey="quizzes" stroke="#06B6D4" fill="url(#gradCyan)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}

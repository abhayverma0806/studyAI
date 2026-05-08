/**
 * AnimatedBackground.jsx
 * Floating gradient orbs + particle system for ambient depth.
 * Uses CSS animations to stay lightweight — no canvas overhead.
 */
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/* ─── Floating Gradient Orbs ─── */
const orbs = [
  { size: 600, x: '10%', y: '-10%', color: 'rgba(124,58,237,0.15)', delay: 0, duration: 25 },
  { size: 500, x: '70%', y: '20%', color: 'rgba(168,85,247,0.12)', delay: 2, duration: 30 },
  { size: 400, x: '50%', y: '60%', color: 'rgba(6,182,212,0.10)', delay: 4, duration: 28 },
  { size: 350, x: '-5%', y: '70%', color: 'rgba(124,58,237,0.08)', delay: 6, duration: 35 },
];

/* ─── Tiny Floating Particles ─── */
function generateParticles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 10,
    opacity: Math.random() * 0.4 + 0.1,
  }));
}

export default function AnimatedBackground() {
  const particles = useMemo(() => generateParticles(30), []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Gradient Orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
          }}
          animate={{
            x: [0, 30, -20, 10, 0],
            y: [0, -20, 15, -10, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            delay: orb.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Particles */}
      {particles.map((p) => (
        <motion.div
          key={`particle-${p.id}`}
          className="absolute rounded-full bg-white/20"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, 15, -10, 0],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

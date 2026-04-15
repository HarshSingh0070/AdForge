'use client';

import { useEffect, useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Flame, TrendingUp, Clock, Users } from 'lucide-react';

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } },
};

const metrics = [
  { icon: TrendingUp, value: '4.8×',  label: 'Avg ROAS Lift',     color: '#e11d48' },
  { icon: Clock,      value: '47s',   label: 'Generation Speed',  color: '#f43f5e' },
  { icon: Users,      value: '1,200+',label: 'Active Brands',     color: '#fb923c' },
  { icon: Flame,      value: '340%',  label: 'Avg CVR Increase',  color: '#fbbf24' },
];

export function Hero() {
  // Spotlight cursor effect
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(2);
      const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(2);
      el.style.setProperty('--x', `${x}%`);
      el.style.setProperty('--y', `${y}%`);
    };
    el.addEventListener('mousemove', move);
    return () => el.removeEventListener('mousemove', move);
  }, []);

  return (
    <section
      id="product"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[68px]"
    >
      {/* ── Backgrounds ── */}
      <div className="absolute inset-0 bg-[#070707]" />
      {/* Spotlight cursor */}
      <div className="spotlight" />
      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.028]" style={{
        backgroundImage:'linear-gradient(rgba(255,255,255,0.55) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.55) 1px,transparent 1px)',
        backgroundSize:'70px 70px',
      }} />
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#070707_90%)]" />

      {/* Orbs */}
      <motion.div animate={{y:[0,-35,0],x:[0,18,0]}} transition={{duration:12,repeat:Infinity,ease:'easeInOut'}}
        className="absolute top-1/4 right-0 w-[480px] h-[480px] rounded-full blur-[140px] pointer-events-none"
        style={{background:'radial-gradient(circle,rgba(220,38,38,0.3) 0%,transparent 70%)'}} />
      <motion.div animate={{y:[0,22,0],x:[0,-14,0]}} transition={{duration:10,repeat:Infinity,ease:'easeInOut',delay:2}}
        className="absolute bottom-1/4 left-0 w-[380px] h-[380px] rounded-full blur-[120px] pointer-events-none"
        style={{background:'radial-gradient(circle,rgba(159,18,57,0.22) 0%,transparent 70%)'}} />
      <motion.div animate={{scale:[1,1.2,1]}} transition={{duration:8,repeat:Infinity,ease:'easeInOut',delay:1}}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full blur-[160px] pointer-events-none"
        style={{background:'radial-gradient(circle,rgba(100,0,0,0.1) 0%,transparent 65%)'}} />

      {/* Orbit rings */}
      <div className="orbit-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-[0.07]" />
      <div className="orbit-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[740px] h-[740px] opacity-[0.04]" style={{animationDirection:'reverse',animationDuration:'22s'}} />

      {/* ── Content ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Badge */}
        <motion.div variants={item} className="mb-8">
          <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-sm font-bold border"
            style={{background:'rgba(220,38,38,0.08)',borderColor:'rgba(220,38,38,0.3)',color:'#fca5a5'}}>
            <Flame size={13} className="text-red-400" />
            Dominate Your Market with AI-Powered Pages
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1 variants={item}
          className="text-[clamp(2.8rem,8vw,5.6rem)] font-black tracking-tight leading-[1.04] mb-7">
          <span className="text-white">Stop Bleeding Ad </span>
          <span className="text-white">Budget on </span>
          <span className="gradient-text text-flicker">Generic Pages.</span>
          <br />
          <span className="text-white">Start Converting at </span>
          <span className="gradient-text">4.8× Higher.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p variants={item} className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Upload your ad creative and watch Troopod AI instantly craft a{' '}
          <span className="text-gray-200 font-semibold">hyper-personalized, CRO-engineered</span>{' '}
          landing page — in under a minute. No developers. No guesswork. Just results.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <motion.a href="#demo" whileHover={{scale:1.06}} whileTap={{scale:0.94}}
            className="group gradient-button flex items-center gap-3 px-9 py-4 text-white rounded-2xl font-black text-lg">
            <span>Personalize My Landing Page</span>
            <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform duration-200" />
          </motion.a>
          <motion.a href="#how-it-works" whileHover={{scale:1.04}} whileTap={{scale:0.96}}
            className="flex items-center gap-3 px-9 py-4 rounded-2xl font-bold text-gray-300 border border-white/10 hover:border-red-700/35 hover:bg-red-950/15 hover:text-white transition-all duration-250">
            See How It Works
          </motion.a>
        </motion.div>

        {/* Metrics */}
        <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto mb-10">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div key={i} whileHover={{scale:1.07,y:-3}} transition={{type:'spring',stiffness:350,damping:20}}
                className="glass-card p-4 text-center cursor-default group">
                <Icon size={18} className="mx-auto mb-2 opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{color: m.color}} />
                <div className="text-xl font-black gradient-text mb-0.5">{m.value}</div>
                <div className="text-[11px] text-gray-600 font-semibold uppercase tracking-wide">{m.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Social proof row */}
        <motion.div variants={item} className="flex items-center justify-center gap-4 text-gray-600 text-sm">
          <div className="flex -space-x-2.5">
            {['#e11d48','#dc2626','#b91c1c','#9f1239','#7f1d1d'].map((c,i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-[#070707]"
                style={{background:`linear-gradient(135deg,${c},#1a0003)`}} />
            ))}
          </div>
          <span>
            <span className="text-white font-bold">1,200+ brands</span> scaling revenue with Troopod AI
          </span>
          <div className="flex items-center gap-1 text-amber-400 font-bold text-xs">
            {'★★★★★'}
            <span className="text-gray-500 font-normal ml-1">4.9/5</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{y:[0,8,0]}}
        transition={{duration:2,repeat:Infinity,ease:'easeInOut'}}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-700 text-xs font-medium"
      >
        <span>Scroll to explore</span>
        <div className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 bg-red-500 rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}

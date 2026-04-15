'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ImagePlus, FileCode, ScanSearch, Download, ShieldCheck } from 'lucide-react';

const steps = [
  {
    icon: ImagePlus,
    step: '01',
    title:       'Drop Your Ad Creative',
    description: 'Upload the ad image you\'re running — Facebook, Google, TikTok, anywhere. Troopod AI reads its visual tone, offer strength, urgency signals, and target mood automatically.',
    color: '#ef4444',
    time:  '5 sec',
  },
  {
    icon: FileCode,
    step: '02',
    title:       'Point to Your Landing Page',
    description: 'Share the URL of your current landing page or paste raw HTML. Troopod AI maps every element — hero, subheadline, CTA, social proof, color palette — for transformation.',
    color: '#f43f5e',
    time:  '10 sec',
  },
  {
    icon: ScanSearch,
    step: '03',
    title:       'AI Runs 8 Optimization Passes',
    description: 'Our engine executes message matching, urgency calibration, CTA rewriting, social proof injection, audience adaptation, color psychology, friction reduction, and trust signal placement.',
    color: '#e11d48',
    time:  '30 sec',
  },
  {
    icon: Download,
    step: '04',
    title:       'Download. Deploy. Dominate.',
    description: 'Receive a fully self-contained HTML file — production-ready, mobile-optimized, zero external dependencies. Push live in one click and watch your CVR climb.',
    color: '#dc2626',
    time:  '2 sec',
  },
];

const layers = [
  { label:'Message Match (Ad → Page)',     pct: 98 },
  { label:'Urgency & Scarcity Injection',  pct: 95 },
  { label:'Social Proof Amplification',    pct: 92 },
  { label:'CTA Copy & Color Alignment',    pct: 97 },
  { label:'Audience-Specific Vocabulary',  pct: 89 },
  { label:'Mobile-First Layout Tuning',    pct: 100 },
  { label:'Trust Signal Placement',        pct: 94 },
  { label:'Conversion Psychology Triggers',pct: 91 },
];

function AnimatedBar({ pct, delay }: { pct: number; delay: number }) {
  const ref  = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="w-full h-1.5 bg-white/05 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${pct}%` } : {}}
        transition={{ duration: 1, delay, ease: [0.23,1,0.32,1] }}
        className="h-full rounded-full"
        style={{ background: 'linear-gradient(90deg,#9f1239,#e11d48,#fb923c)' }}
      />
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 md:py-40 overflow-hidden bg-[#070707]">
      {/* ambient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{background:'radial-gradient(ellipse 60% 40% at 50% 60%,rgba(100,0,0,0.09),transparent)'}} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}
          className="text-center mb-20">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-[0.14em] text-red-500 border border-red-900/50 bg-red-950/25 mb-5">
            The Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-black mb-5 text-white leading-[1.1]">
            From Ad Upload to <span className="gradient-text">Live Page in 47 Seconds.</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Four steps. Zero fluff. Exactly what you need to turn mediocre campaigns into category-defining performance.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20 relative">
          {/* connector line */}
          <div className="hidden lg:block absolute top-10 left-[13%] right-[13%] h-px"
            style={{background:'linear-gradient(90deg,transparent,rgba(225,29,72,0.45),rgba(251,146,60,0.45),transparent)'}} />

          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div key={idx}
                initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}}
                transition={{delay:idx*0.1,duration:0.65}} viewport={{once:true}}
                whileHover={{y:-7}} className="glass-card-hover p-7 relative group cursor-default">

                {/* glow behind icon */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{background:`${s.color}35`}} />

                {/* icon circle */}
                <div className="relative mx-auto mb-6 w-20 h-20">
                  <div className="w-full h-full rounded-full flex items-center justify-center border-2 transition-all duration-300 group-hover:scale-105"
                    style={{background:`${s.color}12`,borderColor:`${s.color}45`}}>
                    <Icon size={30} style={{color:s.color}} />
                  </div>
                  {/* step badge */}
                  <div className="step-badge absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-white border-2 border-[#070707]">
                    {idx+1}
                  </div>
                </div>

                {/* time chip */}
                <div className="mb-3 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border"
                  style={{color:s.color,borderColor:`${s.color}30`,background:`${s.color}0d`}}>
                  ⚡ {s.time}
                </div>

                <h3 className="font-black text-lg mb-3 text-white group-hover:text-red-200 transition-colors">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">{s.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* 8-Layer Engine */}
        <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}
          className="glass-card glow-border p-8 md:p-12 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
            <div>
              <h3 className="text-2xl md:text-3xl font-black gradient-text mb-2">8-Layer Optimization Engine</h3>
              <p className="text-gray-500 text-sm">Each layer targets a proven conversion lever. All run in parallel. All automatic.</p>
            </div>
            <div className="flex-shrink-0 px-4 py-2 rounded-xl text-xs font-black text-red-400 border border-red-900/40 bg-red-950/20 uppercase tracking-wider">
              AI-Powered
            </div>
          </div>

          <div className="space-y-4">
            {layers.map((l, idx) => (
              <motion.div key={idx}
                initial={{opacity:0,x:-16}} whileInView={{opacity:1,x:0}}
                transition={{delay:idx*0.06}} viewport={{once:true}}
                whileHover={{x:4}} className="group cursor-default">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="flex items-center gap-2 text-sm font-semibold text-gray-400 group-hover:text-white transition-colors">
                    <ShieldCheck size={14} className="text-red-600 group-hover:text-red-400 transition-colors" />
                    {l.label}
                  </span>
                  <span className="text-[11px] font-black text-red-500">{l.pct}%</span>
                </div>
                <AnimatedBar pct={l.pct} delay={idx * 0.07 + 0.2} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

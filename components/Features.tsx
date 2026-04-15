'use client';

import { motion } from 'framer-motion';
import { Rocket, BrainCircuit, Globe, Lock, Crosshair, BarChart } from 'lucide-react';

const features = [
  {
    icon: Rocket,
    title:       'Multiply Your Returns',
    description: 'Brands using Troopod AI see an average 4.8× lift in ROAS within the first 30 days — not a projection, an actual measured outcome across 1,200+ live campaigns.',
    tag: 'ROI',   color: '#ef4444',
  },
  {
    icon: BrainCircuit,
    title:       'Zero-Config CRO Engine',
    description: '8 conversion layers fire automatically: urgency injection, social proof amplification, headline rewriting, CTA alignment, trust signals, and more — all without touching a line of code.',
    tag: 'AI',    color: '#f43f5e',
  },
  {
    icon: Globe,
    title:       'Plug Into Any Platform',
    description: 'Shopify, WooCommerce, Webflow, custom HTML, raw URLs — Troopod AI works with every major platform out of the box. No dev hours. No waitlists.',
    tag: 'Integrations', color: '#e11d48',
  },
  {
    icon: Lock,
    title:       'Ad-to-Page Alignment',
    description: 'Your ad says "luxury skincare." Generic page says "shop all products." Troopod AI reads your ad and rewrites your page to say exactly the same thing — perfectly aligned every time.',
    tag: 'Message Match', color: '#dc2626',
  },
  {
    icon: Crosshair,
    title:       'Audience-Aware Copy',
    description: 'Serving Millennials? Entrepreneurs? Parents? Troopod AI detects your audience segment from the ad creative and adapts tone, vocabulary, and offers to resonate deeply.',
    tag: 'Targeting', color: '#b91c1c',
  },
  {
    icon: BarChart,
    title:       'Ship in Under 60 Seconds',
    description: 'From ad upload to production-ready HTML in 47 seconds flat. Download the file, push to your CDN, go live. No waiting. No revisions. No bottlenecks.',
    tag: 'Speed',  color: '#fb923c',
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-28 md:py-40 overflow-hidden bg-[#070707]">
      <div className="section-divider w-full absolute top-0" />

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{background:'radial-gradient(ellipse 70% 50% at 50% 50%,rgba(120,0,0,0.08),transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}
          className="text-center mb-20">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-[0.14em] text-red-500 border border-red-900/50 bg-red-950/25 mb-5">
            Why Troopod Wins
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-black mb-5 text-white leading-[1.1]">
            Every Feature Built to <span className="gradient-text">Drive Revenue.</span>
            <br />
            <span className="text-gray-500 font-bold text-3xl md:text-4xl">Not just look pretty.</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            We obsessed over every detail so your campaigns don't have to. Pick any feature — it pays for itself.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <motion.div key={idx}
                initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}}
                transition={{delay:idx*0.07,duration:0.65}} viewport={{once:true}}
                whileHover={{y:-7}} className="glass-card-hover p-7 group relative overflow-hidden cursor-default">

                {/* Corner glow */}
                <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{background:`radial-gradient(circle,${f.color}30,transparent)`}} />

                {/* Shimmer sweep */}
                <div className="absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-700 pointer-events-none"
                  style={{background:`linear-gradient(105deg,transparent 40%,${f.color}12,transparent 60%)`}} />

                {/* Tag */}
                <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-[0.12em] mb-5 border"
                  style={{color:f.color,borderColor:`${f.color}35`,background:`${f.color}0e`}}>
                  {f.tag}
                </span>

                {/* Icon */}
                <motion.div
                  whileHover={{rotate:[0,-10,10,-5,0]}} transition={{duration:0.5}}
                  className="mb-5 w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300"
                  style={{background:`${f.color}12`,borderColor:`${f.color}28`}}>
                  <Icon size={24} style={{color:f.color}} />
                </motion.div>

                <h3 className="text-xl font-black mb-3 text-white group-hover:text-red-200 transition-colors duration-300">
                  {f.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:0.3}}
          className="mt-16 text-center">
          <p className="text-gray-600 text-sm mb-4">No contracts. No onboarding calls. Start generating pages right now.</p>
          <motion.a href="#demo" whileHover={{scale:1.05}} whileTap={{scale:0.95}}
            className="gradient-button inline-flex items-center gap-2 px-8 py-3.5 text-white rounded-2xl font-black">
            Try It Free — No Credit Card
          </motion.a>
        </motion.div>
      </div>

      <div className="section-divider w-full absolute bottom-0" />
    </section>
  );
}

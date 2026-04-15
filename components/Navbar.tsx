'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X, Zap, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

const navLinks = [
  { label: 'Platform',    href: '#product' },
  { label: 'Live Demo',   href: '#demo' },
  { label: 'How It Works',href: '#how-it-works' },
  { label: 'Why Us',      href: '#features' },
];

export function Navbar() {
  const [isScrolled,  setIsScrolled]  = useState(false);
  const [isMenuOpen,  setIsMenuOpen]  = useState(false);
  const [activeLink,  setActiveLink]  = useState('');

  useEffect(() => {
    const h = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#070707]/95 backdrop-blur-2xl border-b border-red-950/50 shadow-[0_1px_40px_rgba(0,0,0,0.9)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.23,1,0.32,1] }}
            className="flex items-center gap-3 select-none"
          >
            <div className="relative">
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-800 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(225,29,72,0.5)]"
              >
                <Zap size={18} className="text-white" fill="white" />
              </motion.div>
              <div className="absolute inset-0 bg-red-600 rounded-xl blur-lg opacity-35 -z-10" />
            </div>
            <div>
              <span className="text-xl font-black gradient-text tracking-tight">Troopod</span>
              <span className="ml-1.5 text-[10px] font-bold text-red-500/70 uppercase tracking-[0.15em] hidden sm:inline">AI</span>
            </div>
          </motion.div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link, idx) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07 + 0.25 }}
                onClick={() => setActiveLink(link.href)}
                className="relative text-sm font-semibold text-gray-400 hover:text-white transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-full"
                  style={{ background: 'linear-gradient(90deg,#e11d48,#fbbf24)' }} />
              </motion.a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="hidden md:flex items-center gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="px-5 py-2.5 text-sm font-semibold text-gray-400 border border-white/08 rounded-xl hover:border-red-800/50 hover:text-white hover:bg-red-950/25 transition-all duration-200"
            >
              Schedule Call
            </motion.button>
            <motion.a
              href="#demo"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="gradient-button px-5 py-2.5 text-white rounded-xl text-sm font-black flex items-center gap-2"
            >
              <span>Launch Demo</span>
              <Zap size={14} fill="white" />
            </motion.a>
          </motion.div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen
                ? <motion.div key="x"    initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}} transition={{duration:0.2}}><X size={24}/></motion.div>
                : <motion.div key="menu" initial={{rotate:90,opacity:0}}  animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}} transition={{duration:0.2}}><Menu size={24}/></motion.div>
              }
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity:0, height:0 }}
              animate={{ opacity:1, height:'auto' }}
              exit={{   opacity:0, height:0 }}
              transition={{ duration:0.35, ease:[0.23,1,0.32,1] }}
              className="md:hidden overflow-hidden border-t border-red-950/40 bg-[#070707]/98 backdrop-blur-2xl"
            >
              <div className="p-5 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity:0, x:-20 }}
                    animate={{ opacity:1, x:0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-red-950/30 transition-all font-semibold"
                  >
                    {link.label}
                    <ChevronDown size={14} className="-rotate-90 opacity-40" />
                  </motion.a>
                ))}
                <div className="flex flex-col gap-2.5 pt-4 border-t border-white/05">
                  <button className="w-full py-3 border border-white/08 rounded-xl text-sm font-semibold text-gray-400">Schedule Call</button>
                  <a href="#demo" className="w-full py-3 gradient-button text-white rounded-xl text-sm font-black text-center" onClick={() => setIsMenuOpen(false)}>
                    Launch Demo
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Zap, Mail, GitBranch, ExternalLink, Globe, Share2 } from 'lucide-react';

const footerSections = [
  {
    title: 'Product',
    links: [
      { label: 'Features',  href: '#features' },
      { label: 'Live Demo', href: '#demo' },
      { label: 'Pricing',   href: '#' },
      { label: 'Roadmap',   href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About',    href: '#' },
      { label: 'Blog',     href: '#' },
      { label: 'Careers',  href: '#' },
      { label: 'Contact',  href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Docs',      href: '#' },
      { label: 'API',       href: '#' },
      { label: 'Community', href: '#' },
      { label: 'Templates', href: '#' },
    ],
  },
];

const socials = [
  { icon: ExternalLink, href: '#', label: 'Twitter'  },
  { icon: GitBranch,    href: '#', label: 'GitHub'   },
  { icon: Globe,        href: '#', label: 'LinkedIn' },
  { icon: Mail,         href: '#', label: 'Email'    },
];

export function Footer() {
  const [showModal, setShowModal] = useState(false);
  const year = new Date().getFullYear();

  return (
    <>
      <footer
        className="relative border-t overflow-hidden"
        style={{ borderColor: 'rgba(220,38,38,0.15)', background: '#060606' }}
      >
        {/* Background glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] pointer-events-none opacity-50"
          style={{ background: 'radial-gradient(circle, rgba(100,0,0,0.12) 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">

          {/* CTA banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 text-center mb-16"
            style={{ borderColor: 'rgba(220,38,38,0.25)' }}
          >
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              Ready to Get{' '}
              <span className="gradient-text">4.8× Better Results?</span>
            </h3>
            <p className="text-gray-500 mb-7 max-w-xl mx-auto">
              Join 500+ D2C brands transforming their ad spend into unstoppable revenue with Troopod AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#demo"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 gradient-button text-white rounded-2xl font-bold"
              >
                <Zap size={18} fill="white" />
                Start Free Trial
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-white/10 rounded-2xl font-semibold text-gray-300 hover:border-red-700/40 hover:bg-red-950/20 transition-all"
              >
                View Assignment Details
              </motion.button>
            </div>
          </motion.div>

          {/* Footer grid */}
          <div className="grid md:grid-cols-4 gap-10 mb-14">
            {/* Brand column */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-rose-700 rounded-xl flex items-center justify-center shadow-lg shadow-red-700/30">
                    <Zap size={17} className="text-white" fill="white" />
                  </div>
                  <div className="absolute inset-0 bg-red-600 rounded-xl blur-md opacity-25" />
                </div>
                <span className="text-xl font-extrabold gradient-text">Troopod</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                AI-powered landing page personalization for Direct-to-Consumer brands that
                want real, measurable growth.
              </p>
              {/* Socials */}
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ scale: 1.15, color: '#f43f5e' }}
                    aria-label={label}
                    className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/07 bg-white/[0.03] text-gray-500 hover:border-red-700/40 hover:text-red-400 transition-colors duration-200"
                  >
                    <Icon size={16} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Link columns */}
            {footerSections.map((section, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                viewport={{ once: true }}
              >
                <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-gray-600 hover:text-red-400 transition-colors duration-200 font-medium"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Bottom bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderColor: 'rgba(255,255,255,0.05)' }}
          >
            <p className="text-xs text-gray-700">
              © {year} Troopod AI. All rights reserved. Built with ❤️ for D2C brands.
            </p>
            <div className="flex items-center gap-6">
              {['Privacy', 'Terms', 'Status', 'Security'].map((t) => (
                <a
                  key={t}
                  href="#"
                  className="text-xs text-gray-700 hover:text-red-400 transition-colors duration-200"
                >
                  {t}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </footer>

      {/* Assignment Modal */}
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(10px)' }}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1,    opacity: 1 }}
            exit={  { scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8"
            style={{ borderColor: 'rgba(220,38,38,0.3)' }}
          >
            <h2 className="text-3xl font-extrabold mb-6 gradient-text">
              Troopod AI — PM Assignment
            </h2>
            <div className="space-y-5 text-gray-400 text-sm leading-relaxed">
              <div>
                <h3 className="font-bold text-white mb-2">Solution Overview</h3>
                <p>
                  This is a complete, production-ready implementation demonstrating the Troopod AI
                  assignment. The system showcases:
                </p>
              </div>
              <ul className="list-disc list-inside space-y-2 ml-2 text-gray-500">
                <li>Live Demo with fully functional ad upload and landing page personalization</li>
                <li>Client-side AI simulation with deterministic, rule-based transformations</li>
                <li>CRO principles applied automatically (urgency, social proof, message match)</li>
                <li>Premium UI with glassmorphic design and Framer Motion animations</li>
                <li>Side-by-side preview of original vs. personalized landing pages</li>
                <li>Download and copy functionality for generated HTML</li>
              </ul>
              <div>
                <h3 className="font-bold text-white mb-2">How It Works</h3>
                <ol className="list-decimal list-inside space-y-2 ml-2 text-gray-500">
                  <li>User uploads ad creative (image)</li>
                  <li>Selects or provides landing page URL / HTML</li>
                  <li>AI analyzes ad tone, offer, urgency, and color scheme</li>
                  <li>CRO optimizer applies 8-layer personalization rules</li>
                  <li>Page personalizer generates optimized copy and layout</li>
                  <li>User sees live before/after preview</li>
                  <li>User can download or copy the HTML</li>
                </ol>
              </div>
              <p className="text-xs text-gray-700">
                For full assignment documentation and context, refer to the PM Assignment briefing.
                This implementation demonstrates the core Live Demo functionality with client-side
                AI simulation.
              </p>
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="mt-8 w-full px-4 py-3 gradient-button text-white rounded-2xl font-bold"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}

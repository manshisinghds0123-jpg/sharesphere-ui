import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Package, HeartHandshake, ShieldCheck, Zap } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column Text & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-violet-500/30 text-xs font-semibold text-violet-300"
            >
              <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
              <span>Next-Gen Campus Circular Economy</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span className="text-cyan-300">Live REST Sync</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-['Outfit']"
            >
              Share More, <br />
              <span className="text-gradient-lavender">Waste Less.</span> <br />
              <span className="text-gradient-cyan">Empower Everyone.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              ShareSphere is the premier campus sharing platform where students donate items,
              browse textbooks and electronics, and request resources directly from fellow peers.
              Connected directly to our high-performance live backend service.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={() => scrollToSection('#browse')}
                className="group flex items-center gap-3 px-7 py-3.5 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 via-pink-600 to-violet-500 hover:opacity-95 transition-all shadow-xl shadow-violet-600/30 hover:shadow-violet-600/50 hover:scale-[1.02]"
              >
                <span>Browse Available Items</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection('#donate')}
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold text-gray-200 glass-panel hover:bg-white/10 border-white/15 transition-all hover:scale-[1.02]"
              >
                <Package className="w-4 h-4 text-violet-400" />
                <span>Donate an Item</span>
              </button>
            </motion.div>

            {/* Live Feature Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0"
            >
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">100% Free</span>
                <span className="text-xs text-gray-400 mt-0.5">Peer-to-Peer</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-xl sm:text-2xl font-bold text-gradient-lavender font-['Outfit']">Verified</span>
                <span className="text-xs text-gray-400 mt-0.5">Campus Network</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-xl sm:text-2xl font-bold text-cyan-300 font-['Outfit']">Instant</span>
                <span className="text-xs text-gray-400 mt-0.5">Item Requests</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column Glassmorphism Interactive Graphic */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Outer Glowing Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-400 opacity-30 blur-xl animate-pulse-glow" />

              {/* Main Preview Glass Card */}
              <div className="relative glass-panel rounded-3xl p-6 sm:p-8 space-y-6 glow-border">
                {/* Header inside card */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-violet-500/20 flex items-center justify-center border border-violet-500/30">
                      <HeartHandshake className="w-5 h-5 text-violet-300" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">Live Community Feed</h3>
                      <p className="text-[11px] text-gray-400">Recently Donated Items</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Live Sync
                  </span>
                </div>

                {/* Sample Card Item 1 */}
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2 hover:border-violet-500/30 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-violet-300 bg-violet-500/20 px-2.5 py-0.5 rounded-md">
                      Textbooks
                    </span>
                    <span className="text-[10px] text-gray-400">Stanford University</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white">Calculus Stewart 9th Ed</h4>
                  <p className="text-xs text-gray-400 line-clamp-1">Barely used, includes solution manual companion.</p>
                  <div className="pt-2 flex items-center justify-between text-[11px] text-gray-300 border-t border-white/5">
                    <span>Donor: <strong className="text-white">Elena R.</strong></span>
                    <span className="text-emerald-400 font-semibold">Available</span>
                  </div>
                </div>

                {/* Sample Card Item 2 */}
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2 hover:border-pink-500/30 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-pink-300 bg-pink-500/20 px-2.5 py-0.5 rounded-md">
                      Electronics
                    </span>
                    <span className="text-[10px] text-gray-400">MIT</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white">4K USB-C Monitor 27"</h4>
                  <p className="text-xs text-gray-400 line-clamp-1">Great for dual monitor setups & coding projects.</p>
                  <div className="pt-2 flex items-center justify-between text-[11px] text-gray-300 border-t border-white/5">
                    <span>Donor: <strong className="text-white">Marcus V.</strong></span>
                    <span className="text-emerald-400 font-semibold">Available</span>
                  </div>
                </div>

                {/* Floating Micro Badge */}
                <div className="absolute -bottom-5 -left-5 glass-panel p-3.5 rounded-2xl border border-cyan-500/30 shadow-2xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-cyan-300" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Instant Request</div>
                    <div className="text-[10px] text-gray-400">Connect in seconds</div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

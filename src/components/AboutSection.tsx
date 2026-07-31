import React from 'react';
import { motion } from 'motion/react';
import { HeartHandshake, Recycle, ShieldCheck, Users, Gift, Search, SendHorizontal, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Register Your Account',
      desc: 'Join the verified campus community with your college email and name to start donating or requesting.',
      icon: Users,
      color: 'from-violet-500 to-indigo-600'
    },
    {
      num: '02',
      title: 'Donate & List Items',
      desc: 'Have textbooks, lab gear, or dorm electronics you no longer use? List them in seconds for fellow students.',
      icon: Gift,
      color: 'from-pink-500 to-rose-600'
    },
    {
      num: '03',
      title: 'Browse & Request',
      desc: 'Explore available items, filter by category or condition, and send instant requests directly to the owner.',
      icon: SendHorizontal,
      color: 'from-cyan-400 to-blue-600'
    }
  ];

  const pillars = [
    {
      title: 'Zero-Waste Campus',
      desc: 'Diverting thousands of usable textbooks, monitors, and supplies from landfills into active learning hands.',
      icon: HeartHandshake,
      badge: 'Sustainability'
    },
    {
      title: 'Direct Peer Network',
      desc: 'Eliminates middleman fees and expensive marketplace markups. 100% free community resource sharing.',
      icon: Users,
      badge: '100% Free'
    },
    {
      title: 'Verified Student Safety',
      desc: 'Transparent college affiliation details so you know who you are coordinating with on campus.',
      icon: ShieldCheck,
      badge: 'Verified'
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-violet-500/30 text-xs font-semibold text-violet-300"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>Mission & Architecture</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight"
          >
            About <span className="text-gradient-lavender">ShareSphere</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-base sm:text-lg leading-relaxed"
          >
            ShareSphere bridges the gap between students with surplus resources and peers in need of essential academic tools. Built on a clean, scalable REST API architecture for instantaneous live updates.
          </motion.p>
        </div>

        {/* 3 Step Timeline */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="glass-panel glass-panel-hover rounded-3xl p-8 relative flex flex-col justify-between border border-white/10 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${step.color} p-[1px] shadow-lg`}>
                      <div className="w-full h-full bg-[#0d0d16] rounded-[15px] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                      </div>
                    </div>
                    <span className="text-3xl font-extrabold text-white/10 font-['Outfit'] group-hover:text-violet-400/30 transition-colors">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white font-['Outfit']">{step.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Core Pillars Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-violet-500/30 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-6 h-6 text-violet-400" />
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/20">
                    {pillar.badge}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-white">{pillar.title}</h4>
                <p className="text-xs text-gray-300 leading-relaxed">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

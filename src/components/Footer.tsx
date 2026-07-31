import React from 'react';
import { HeartHandshake, ArrowUp, Github, Shield, Globe, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 pt-20 pb-12 border-t border-white/10 bg-[#040407]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-pink-500 to-cyan-400 p-[1px]">
                <div className="w-full h-full bg-[#0d0d15] rounded-[11px] flex items-center justify-center">
                  <HeartHandshake className="w-5 h-5 text-violet-300" />
                </div>
              </div>
              <span className="font-bold text-2xl tracking-tight text-white font-['Outfit']">
                Share<span className="text-gradient-lavender">Sphere</span>
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              The premium peer-to-peer campus sharing platform. Empowers college students to donate textbooks, tech, lab supplies, and furniture, creating a sustainable zero-waste community.
            </p>

            <div className="flex items-center gap-2 pt-2 text-[11px] text-gray-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Connected directly to REST API at</span>
              <code className="text-violet-300 bg-violet-950/50 px-2 py-0.5 rounded-md border border-violet-500/20">
                share-sphere-p229.onrender.com
              </code>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Outfit']">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <a href="#about" onClick={(e) => scrollToSection(e, '#about')} className="hover:text-violet-300 transition-colors">
                  About ShareSphere
                </a>
              </li>
              <li>
                <a href="#donate" onClick={(e) => scrollToSection(e, '#donate')} className="hover:text-violet-300 transition-colors">
                  Donate an Item
                </a>
              </li>
              <li>
                <a href="#browse" onClick={(e) => scrollToSection(e, '#browse')} className="hover:text-violet-300 transition-colors">
                  Browse Available Catalog
                </a>
              </li>
              <li>
                <a href="#request" onClick={(e) => scrollToSection(e, '#request')} className="hover:text-violet-300 transition-colors">
                  Request an Item
                </a>
              </li>
            </ul>
          </div>

          {/* Account & Safety */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Outfit']">
              Member Portal
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Register or login to track your active donations and coordinate campus handoffs safely.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#register"
                onClick={(e) => scrollToSection(e, '#register')}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-violet-600/30 hover:bg-violet-600/50 border border-violet-500/30 transition-all"
              >
                Register
              </a>
              <a
                href="#login"
                onClick={(e) => scrollToSection(e, '#login')}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-300 hover:text-white bg-white/5 border border-white/10 transition-all"
              >
                Login
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            © {new Date().getFullYear()} ShareSphere Campus Network. Built for students worldwide.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-xs text-gray-300 hover:text-white hover:border-violet-500/40 transition-all group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-violet-400 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
};

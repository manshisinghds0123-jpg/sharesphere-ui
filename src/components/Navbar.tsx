import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, User, LogOut, Menu, X, HeartHandshake, Sparkles, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  user: { name: string; email: string } | null;
  onLogout: () => void;
  serverOnline: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout, serverOnline }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Donate', href: '#donate' },
    { name: 'Browse Items', href: '#browse' },
    { name: 'Request Item', href: '#request' },
    { name: 'Register', href: '#register' },
    { name: 'Login', href: '#login' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#08080d]/80 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-pink-500 to-cyan-400 p-[1px] shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-all">
              <div className="w-full h-full bg-[#0d0d15] rounded-[11px] flex items-center justify-center">
                <HeartHandshake className="w-5 h-5 text-violet-300 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-white flex items-center gap-1.5 font-['Outfit']">
                Share<span className="text-gradient-lavender">Sphere</span>
              </span>
              <span className="text-[10px] text-gray-400 tracking-wider uppercase font-medium">
                Campus Sharing Network
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="px-4 py-1.5 rounded-full text-xs font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action & User Controls */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Backend Server Status Indicator */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-300">
              <span className={`w-2 h-2 rounded-full ${serverOnline ? 'bg-emerald-400 animate-ping' : 'bg-amber-400 animate-pulse'}`} />
              <span className="text-gray-400">API:</span>
              <span className={serverOnline ? 'text-emerald-300 font-medium' : 'text-amber-300 font-medium'}>
                {serverOnline ? 'Live Backend' : 'Connecting'}
              </span>
            </div>

            {user ? (
              <div className="flex items-center gap-3 bg-violet-950/40 border border-violet-500/30 rounded-full pl-3 pr-1.5 py-1">
                <div className="flex items-center gap-2 text-xs text-violet-200 font-medium">
                  <User className="w-3.5 h-3.5 text-pink-400" />
                  <span>{user.name}</span>
                </div>
                <button
                  onClick={onLogout}
                  title="Log out"
                  className="p-1.5 rounded-full bg-white/10 hover:bg-rose-500/30 text-gray-300 hover:text-rose-200 transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <a
                href="#donate"
                onClick={(e) => scrollToSection(e, '#donate')}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-violet-600 via-pink-600 to-violet-500 hover:opacity-90 transition-all shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Donate Now</span>
              </a>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a12]/95 border-b border-white/10 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-6 py-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium text-gray-200 hover:bg-white/10 transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-gray-400 px-2">
                  <span>Backend Connection:</span>
                  <span className={`font-semibold ${serverOnline ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {serverOnline ? 'Live Backend Connected' : 'Connecting to Server...'}
                  </span>
                </div>

                {user ? (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-violet-950/40 border border-violet-500/30">
                    <span className="text-sm font-medium text-violet-200">Logged in as {user.name}</span>
                    <button
                      onClick={onLogout}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-semibold"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <a
                    href="#login"
                    onClick={(e) => scrollToSection(e, '#login')}
                    className="w-full text-center py-2.5 rounded-xl font-semibold text-sm bg-violet-600 text-white"
                  >
                    Sign In
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

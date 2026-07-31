import React from 'react';

export const BackgroundEffects: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Deep dark canvas background */}
      <div className="absolute inset-0 bg-[#060609]" />

      {/* Top Left Soft Lavender Glow Orb */}
      <div 
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[140px] opacity-30 animate-pulse-glow"
        style={{
          background: 'radial-gradient(circle, rgba(192,132,252,0.35) 0%, rgba(139,92,246,0.1) 70%, transparent 100%)'
        }}
      />

      {/* Top Right Blush Pink Glow Orb */}
      <div 
        className="absolute top-1/4 -right-40 w-[650px] h-[650px] rounded-full blur-[160px] opacity-25 animate-float-slow"
        style={{
          background: 'radial-gradient(circle, rgba(244,114,182,0.3) 0%, rgba(217,70,239,0.1) 70%, transparent 100%)'
        }}
      />

      {/* Center Icy Blue Subtle Aura */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[180px] opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(99,102,241,0.08) 70%, transparent 100%)'
        }}
      />

      {/* Bottom Subtle Violet Glow */}
      <div 
        className="absolute -bottom-40 left-1/3 w-[700px] h-[700px] rounded-full blur-[150px] opacity-25 animate-pulse-glow"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, rgba(124,58,237,0.1) 70%, transparent 100%)'
        }}
      />

      {/* Geometric Ambient Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: '36px 36px'
        }}
      />
    </div>
  );
};

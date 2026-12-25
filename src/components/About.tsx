import React, { useState } from 'react';
import { ShieldCheck, Target, Zap } from 'lucide-react';
import { Reveal } from './Reveal';

export const About: React.FC = () => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
  };

  return (
    <section id="about" className="py-20 md:py-28 bg-[#09090b] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Interactive 3D Tilt Image Column */}
          <Reveal variant="left" className="lg:col-span-6 relative">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
              className="group relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl shadow-black/60 transition-transform duration-200 ease-out"
            >
              <img
                src="/images/about-gym.jpg"
                alt="Modern strength and functional training floor at Zest Fitness Studio"
                className="w-full h-[360px] sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div className="bg-zinc-950/90 backdrop-blur-md border border-zinc-800 px-4 py-2.5 rounded-xl animate-float-gentle">
                  <p className="text-[11px] uppercase tracking-widest text-orange-400 font-semibold">
                    HSR Sector 7, Bangalore
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">
                    Strength • Conditioning • Community
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative orange corner accent */}
            <div className="hidden sm:block absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-orange-500/60 rounded-tl-2xl pointer-events-none" />
          </Reveal>

          {/* Copy Column */}
          <Reveal variant="right" delayMs={120} className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
              About Zest Fitness Studio
            </span>
            <h2 className="mt-3 font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Built for Serious Progress, Designed for Everyday Consistency.
            </h2>
            <p className="mt-5 text-zinc-400 text-base sm:text-lg leading-relaxed">
              Zest Fitness Studio in HSR Sector 7 is envisioned as a focused,
              high-energy training space where clean design meets functional
              performance. Whether you are stepping onto the gym floor for the first
              time or refining your compound lifts, our philosophy centers on proper
              movement, progressive overload, and sustainable habits.
            </p>
            <p className="mt-4 text-zinc-400 text-base leading-relaxed">
              No gimmicks, no overcrowded guesswork — just thoughtfully zoned
              equipment, attentive coaching, and an environment that keeps you showing
              up week after week.
            </p>

            {/* 3 Philosophy Pillars */}
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {[
                {
                  icon: Target,
                  title: 'Goal-Driven',
                  text: 'Structured strength & fat-loss focus',
                },
                {
                  icon: ShieldCheck,
                  title: 'Form First',
                  text: 'Safe, technique-led progression',
                },
                {
                  icon: Zap,
                  title: 'High Energy',
                  text: 'Motivating studio atmosphere',
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group p-4 rounded-xl bg-[#121216] border border-zinc-800/80 hover:border-orange-500/50 hover:-translate-y-1 transition-all duration-300"
                  >
                    <Icon className="w-5 h-5 text-orange-500 mb-2.5 group-hover:rotate-12 group-hover:scale-110 transition-transform" />
                    <h3 className="text-sm font-bold text-white">{pillar.title}</h3>
                    <p className="text-xs text-zinc-400 mt-1">{pillar.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

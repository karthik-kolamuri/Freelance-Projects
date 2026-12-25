import React from 'react';
import { WHY_CHOOSE_US } from '../data/studioConfig';
import { Reveal } from './Reveal';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#09090b] relative overflow-hidden">
      {/* Subtle Orange Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="blur" className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
            The Zest Advantage
          </span>
          <h2 className="mt-3 font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Why Train With Us
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Four core pillars designed to make every session in HSR Sector 7
            productive, welcoming, and results-focused.
          </p>
        </Reveal>

        {/* Blur-to-Sharp Focus Reveal */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <Reveal key={item.number} variant="blur" delayMs={idx * 110}>
              <div className="h-full p-7 rounded-2xl bg-[#121216] border border-zinc-800/80 hover:border-orange-500/50 hover:-translate-y-1.5 transition-all duration-300 group">
                <span className="inline-block font-[var(--font-display)] text-5xl text-orange-500/35 group-hover:text-orange-500 group-hover:scale-110 origin-left transition-all duration-300 leading-none">
                  {item.number}
                </span>
                <h3 className="mt-5 text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

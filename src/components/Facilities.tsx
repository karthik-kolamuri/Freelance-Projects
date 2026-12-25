import React from 'react';
import { Dumbbell, Flame, HeartPulse, UserCheck, Users } from 'lucide-react';
import { FACILITIES, FacilityItem } from '../data/studioConfig';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

const ICON_MAP: Record<FacilityItem['iconName'], React.ComponentType<{ className?: string }>> = {
  Dumbbell,
  Flame,
  HeartPulse,
  UserCheck,
  Users,
};

export const Facilities: React.FC = () => {
  return (
    <section id="facilities" className="py-20 md:py-28 bg-[#121216] bg-grid-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal variant="up" className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
            Training Zones & Facilities
          </span>
          <h2 className="mt-3 font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Everything You Need Under One Roof
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Purpose-built zones to support strength training, cardiovascular
            conditioning, personal coaching, and group workouts.
          </p>
        </Reveal>

        {/* Facilities Grid: 3D Flip-Up Reveal + Interactive Mouse Spotlight */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((facility, idx) => {
            const Icon = ICON_MAP[facility.iconName];
            return (
              <Reveal key={facility.id} variant="flip-up" delayMs={idx * 90}>
                <SpotlightCard className="group h-full p-7 rounded-2xl bg-[#09090b]/90 border border-zinc-800/90 hover:border-orange-500/50 hover:-translate-y-1.5 transition-all duration-300 shadow-lg shadow-black/30">
                  {/* Top animated orange accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 to-amber-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                  <div className="relative z-10 flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800">
                      {facility.category}
                    </span>
                  </div>

                  <h3 className="relative z-10 text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                    {facility.title}
                  </h3>
                  <p className="relative z-10 mt-3 text-sm text-zinc-400 leading-relaxed">
                    {facility.description}
                  </p>
                </SpotlightCard>
              </Reveal>
            );
          })}

          {/* CTA Summary Card */}
          <Reveal variant="flip-up" delayMs={FACILITIES.length * 90}>
            <SpotlightCard className="h-full p-7 rounded-2xl bg-gradient-to-br from-orange-500/15 via-[#16161c] to-[#09090b] border border-orange-500/30 hover:border-orange-500/60 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
                  Experience It Live
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-white">
                  Walk In for a Studio Tour
                </h3>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                  Explore the floor, test the equipment, and speak with a coach in HSR
                  Sector 7 before you commit.
                </p>
              </div>
              <a
                href="#contact"
                className="relative z-10 btn-shimmer mt-6 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
              >
                Schedule a Visit
              </a>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

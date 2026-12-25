import React from 'react';
import { Award } from 'lucide-react';
import { TRAINERS } from '../data/studioConfig';

export const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="py-20 md:py-28 bg-[#121216] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
              Our Coaching Team
            </span>
            <h2 className="mt-3 font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
              Train With Dedicated Specialists
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg">
              Illustrative trainer profile cards ready to be populated with Zest
              Fitness Studio&apos;s actual coaching roster and credentials.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-400">
            <Award className="w-3.5 h-3.5 text-orange-500" />
            Illustrative Sample Profiles
          </span>
        </div>

        {/* Trainer Cards (Always Visible Static Layout with Hover Animations) */}
        <div className="mt-12 grid md:grid-cols-3 gap-7">
          {TRAINERS.map((trainer) => (
            <div
              key={trainer.id}
              className="group h-full rounded-2xl overflow-hidden bg-[#09090b] border border-zinc-800/90 hover:border-orange-500/50 hover:-translate-y-1.5 transition-all duration-300 shadow-xl shadow-black/40"
            >
              <div className="relative h-80 overflow-hidden bg-zinc-900">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/20 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-zinc-950/85 backdrop-blur-sm border border-zinc-700/80 text-[11px] font-semibold uppercase tracking-wider text-orange-400">
                  {trainer.experienceLabel}
                </span>
              </div>

              <div className="p-6 -mt-6 relative z-10">
                <div className="h-[2px] w-0 group-hover:w-16 bg-orange-500 transition-all duration-500 mb-3" />
                <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
                  {trainer.role}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">{trainer.name}</h3>
                <p className="mt-2 text-xs font-medium text-zinc-300 bg-zinc-900/90 border border-zinc-800 inline-block px-3 py-1 rounded-md">
                  {trainer.specialization}
                </p>
                <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                  {trainer.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioConfig';
import { Reveal } from './Reveal';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#121216] border-y border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="right" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
              Member Stories
            </span>
            <h2 className="mt-3 font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
              Community Voices
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg">
              Sample member reviews below are illustrative placeholders showing how
              verified Google or member testimonials will appear on the live site.
            </p>
          </div>
          <span className="inline-flex items-center self-start md:self-auto px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-400">
            Illustrative Sample Reviews
          </span>
        </Reveal>

        {/* Diagonal Skew-Slide Entrance */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} variant="skew" delayMs={idx * 110}>
              <div className="group h-full p-7 rounded-2xl bg-[#09090b] border border-zinc-800/90 hover:border-orange-500/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 text-orange-500 fill-orange-500"
                        />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-zinc-800 group-hover:text-orange-500/40 animate-float-gentle transition-colors" />
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-zinc-800/80">
                  <p className="text-sm font-bold text-white">{item.author}</p>
                  <p className="text-xs text-orange-400/90 mt-0.5">{item.tag}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

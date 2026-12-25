import React from 'react';

const ITEMS = [
  'STRENGTH TRAINING',
  'PERSONAL COACHING',
  'CARDIO CONDITIONING',
  'GROUP FITNESS',
  'HSR SECTOR 7 • BANGALORE',
  'FREE TRIAL AVAILABLE',
];

export const MarqueeStrip: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 py-3.5 border-y border-orange-400/40 select-none">
      <div className="animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-6 px-6 font-[var(--font-display)] text-lg sm:text-xl tracking-[0.14em] text-zinc-950 font-bold"
              >
                <span>{item}</span>
                <span className="w-2 h-2 rounded-full bg-zinc-950/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

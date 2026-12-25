import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';

interface HeroProps {
  onBookTrial: () => void;
}

const EMBERS = [
  { left: '12%', bottom: '18%', duration: '5.5s', delay: '0s', size: 'w-1.5 h-1.5' },
  { left: '26%', bottom: '10%', duration: '7s', delay: '1.2s', size: 'w-1 h-1' },
  { left: '44%', bottom: '22%', duration: '6.2s', delay: '0.6s', size: 'w-1.5 h-1.5' },
  { left: '63%', bottom: '14%', duration: '5.8s', delay: '2s', size: 'w-1 h-1' },
  { left: '78%', bottom: '20%', duration: '6.8s', delay: '0.9s', size: 'w-2 h-2' },
  { left: '88%', bottom: '12%', duration: '5.2s', delay: '1.7s', size: 'w-1 h-1' },
];

export const Hero: React.FC<HeroProps> = ({ onBookTrial }) => {
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleVideo = () => {
    const videos = [desktopVideoRef.current, mobileVideoRef.current].filter(
      Boolean
    ) as HTMLVideoElement[];
    if (videos.length === 0) return;

    if (isPlaying) {
      videos.forEach((v) => v.pause());
      setIsPlaying(false);
    } else {
      videos.forEach((v) => v.play());
      setIsPlaying(true);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Background Video (9:16 portrait video for mobile, 16:9 widescreen for desktop) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={mobileVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-gym.jpg"
          className="md:hidden absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/videos/hero-gym-mobile.mp4" type="video/mp4" />
        </video>

        <video
          ref={desktopVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-gym.jpg"
          className="hidden md:block absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        >
          <source src="/videos/hero-gym.mp4" type="video/mp4" />
        </video>

        {/* Mobile-friendly vertical & desktop horizontal readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/65 via-[#09090b]/30 to-[#09090b]/90 md:bg-gradient-to-r md:from-[#09090b]/85 md:via-[#09090b]/40 md:to-transparent" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#09090b]/90 via-transparent to-[#09090b]/30" />

        {/* Dynamic orange ambient glows */}
        <div className="absolute -bottom-24 -left-24 w-[28rem] h-[28rem] bg-orange-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Floating ambient orange embers */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {EMBERS.map((ember, idx) => (
            <span
              key={idx}
              style={
                {
                  left: ember.left,
                  bottom: ember.bottom,
                  '--ember-duration': ember.duration,
                  '--ember-delay': ember.delay,
                } as React.CSSProperties
              }
              className={`ember-particle absolute ${ember.size} rounded-full bg-orange-400/80 blur-[0.5px]`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Location Tag */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-orange-500/35 text-orange-400 text-xs font-semibold uppercase tracking-[0.18em] mb-6 backdrop-blur-sm">
            <MapPin className="w-3.5 h-3.5 animate-pulse" />
            <span>HSR Sector 7 • Bangalore</span>
          </div>

          {/* Main Headline with Clip-Path Line Reveal */}
          <h1 className="font-[var(--font-display)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wide leading-[0.95] text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            <span className="block animate-clip-reveal">
              BUILD YOUR STRENGTH.
            </span>
            <span className="block animate-clip-reveal-delay text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400">
              TRANSFORM YOURSELF.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-up-delay-2 mt-6 text-base sm:text-lg md:text-xl text-zinc-200 max-w-xl leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            A modern strength, conditioning, and personal training studio crafted for
            HSR Sector 7. Train with purpose, build lasting discipline, and elevate
            every workout.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up-delay-3 mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href="#membership"
              className="btn-shimmer inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-base tracking-wide shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all"
            >
              <span>Explore Membership</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onBookTrial}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 hover:border-orange-500/60 text-white font-semibold text-base tracking-wide backdrop-blur-sm hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-orange-400" />
              <span>Book a Free Trial</span>
            </button>
          </div>

          {/* Highlight Strip */}
          <div className="animate-fade-up-delay-3 mt-14 pt-8 border-t border-zinc-800/80 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
            {[
              { label: 'Strength Zone', sub: 'Free Weights & Racks' },
              { label: 'Cardio Floor', sub: 'Conditioning Gear' },
              { label: 'Personal Coaching', sub: '1-on-1 Guidance' },
              { label: 'Group Sessions', sub: 'High-Energy Circuits' },
            ].map((item) => (
              <div key={item.label} className="group">
                <p className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors">
                  {item.label}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Ambient Video Play/Pause Control (available on mobile & desktop) */}
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
        className="inline-flex items-center gap-1.5 absolute bottom-5 left-4 sm:bottom-6 sm:left-6 z-10 px-3 py-1.5 rounded-full bg-zinc-950/75 hover:bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-300 backdrop-blur-sm transition-colors cursor-pointer"
      >
        {isPlaying ? (
          <>
            <Pause className="w-3 h-3 text-orange-400" />
            <span>Pause Reel</span>
          </>
        ) : (
          <>
            <Play className="w-3 h-3 text-orange-400" />
            <span>Play Reel</span>
          </>
        )}
      </button>

      {/* Animated Scroll Down Cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden md:flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-zinc-400 hover:text-orange-400 transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-orange-500" />
      </a>
    </section>
  );
};

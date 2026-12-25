import React from 'react';
import { Check, Sparkles, Tag } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/studioConfig';
import { Reveal } from './Reveal';

interface MembershipProps {
  selectedPlan: string;
  onSelectPlan: (planName: string) => void;
}

export const Membership: React.FC<MembershipProps> = ({
  selectedPlan,
  onSelectPlan,
}) => {
  return (
    <section id="membership" className="py-20 md:py-28 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal variant="zoom" className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Tag className="w-3.5 h-3.5" />
            <span>Demo Pricing • Editable Sample Rates</span>
          </div>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Flexible Membership Plans
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Choose a duration that matches your commitment. All prices shown below are
            editable demo placeholders for presentation purposes.
          </p>
        </Reveal>

        {/* Pricing Cards with Elastic Spring Pop-In */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            const isSelected = selectedPlan === plan.name;

            return (
              <Reveal key={plan.id} variant="spring" delayMs={idx * 100} className="flex">
                <div
                  className={`relative w-full flex flex-col justify-between p-7 rounded-2xl transition-all duration-300 ${
                    isPopular
                      ? 'bg-gradient-to-b from-[#1a1412] to-[#121216] border-2 border-orange-500 animate-pulse-glow lg:-translate-y-2 hover:-translate-y-3'
                      : 'bg-[#121216] border border-zinc-800 hover:border-orange-500/40 hover:-translate-y-1.5'
                  } ${isSelected ? 'ring-2 ring-orange-400/80' : ''}`}
                >
                  {isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500 text-white text-[11px] font-bold uppercase tracking-wider shadow-lg">
                      <Sparkles className="w-3 h-3" />
                      <span>Most Popular</span>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                      <span className="text-xs font-medium text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded-md border border-zinc-800">
                        {plan.duration}
                      </span>
                    </div>

                    <div className="mt-6 pb-6 border-b border-zinc-800/80">
                      <div className="flex items-baseline gap-2">
                        <span className="font-[var(--font-heading)] text-4xl font-extrabold text-white">
                          {plan.samplePrice}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-orange-400">
                        {plan.billingNote}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <Check className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.name)}
                    className={`mt-8 w-full py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all cursor-pointer ${
                      isPopular
                        ? 'btn-shimmer bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/25'
                        : 'bg-zinc-900 hover:bg-orange-500 text-white border border-zinc-700 hover:border-orange-500'
                    }`}
                  >
                    {isSelected ? 'Selected — Enquire Below' : `Select ${plan.name}`}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

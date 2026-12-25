import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { MEMBERSHIP_PLANS, STUDIO_CONFIG } from '../data/studioConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  selectedPlan: string;
  onPlanChange: (plan: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedPlan,
  onPlanChange,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setSubmitted(false);
  }, [selectedPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 8) {
      setError('Please enter your name and a valid phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappDirectUrl = buildWhatsAppUrl({
    name,
    phone,
    plan: selectedPlan === 'Free Trial' ? undefined : selectedPlan,
    enquiryType: selectedPlan === 'Free Trial' ? 'trial' : 'membership',
  });

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${STUDIO_CONFIG.mapsSearchQuery}`;

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal variant="up" className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
            Visit or Enquire
          </span>
          <h2 className="mt-3 font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Start Your Fitness Journey in HSR Sector 7
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Fill out the membership enquiry form or connect directly on WhatsApp.
            Phone &amp; map details below use editable demo placeholders.
          </p>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Membership Enquiry Form (Zoom Reveal) */}
          <Reveal variant="zoom" className="lg:col-span-6 p-7 sm:p-9 rounded-2xl bg-[#121216] border border-zinc-800 shadow-2xl shadow-black/50">
            <h3 className="text-2xl font-bold text-white">
              Membership &amp; Free Trial Enquiry
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Select a plan and leave your details — or send directly via WhatsApp.
            </p>

            {submitted ? (
              <div className="mt-8 p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center animate-fade-up">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-white">
                  Demo Enquiry Captured!
                </h4>
                <p className="mt-2 text-sm text-zinc-300">
                  Thank you, <span className="font-semibold text-white">{name}</span>.
                  Your interest in{' '}
                  <span className="font-semibold text-orange-400">
                    {selectedPlan}
                  </span>{' '}
                  ({phone}) is ready.
                </p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 font-bold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                    }}
                    className="px-5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-medium transition-colors cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#09090b] border border-zinc-800 focus:border-orange-500 focus:outline-none text-white placeholder:text-zinc-600 text-sm transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#09090b] border border-zinc-800 focus:border-orange-500 focus:outline-none text-white placeholder:text-zinc-600 text-sm transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-plan"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Selected Plan
                  </label>
                  <select
                    id="enquiry-plan"
                    value={selectedPlan}
                    onChange={(e) => onPlanChange(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#09090b] border border-zinc-800 focus:border-orange-500 focus:outline-none text-white text-sm transition-colors"
                  >
                    <option value="Free Trial">Book a Free Trial Session</option>
                    {MEMBERSHIP_PLANS.map((plan) => (
                      <option key={plan.id} value={plan.name}>
                        {plan.name} — {plan.samplePrice} (Demo Price)
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p className="text-xs text-red-400 font-medium">{error}</p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="btn-shimmer flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm tracking-wide shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Enquiry</span>
                  </button>

                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#4ade80] font-semibold text-sm tracking-wide transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </form>
            )}
          </Reveal>

          {/* Right: Location Info & Google Maps Placeholder (Slide Right + Radar Ping) */}
          <Reveal variant="right" delayMs={120} className="lg:col-span-6 space-y-6">
            {/* Contact Details Card */}
            <div className="p-7 rounded-2xl bg-[#121216] border border-zinc-800 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
                    Studio Location
                  </h4>
                  <p className="mt-1 text-base font-semibold text-white">
                    {STUDIO_CONFIG.brandName} — {STUDIO_CONFIG.locationShort}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {STUDIO_CONFIG.fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
                    Editable Phone / WhatsApp
                  </h4>
                  <p className="mt-1 text-base font-semibold text-white">
                    {STUDIO_CONFIG.displayPhone}{' '}
                    <span className="text-xs font-normal text-orange-400">
                      (Sample Placeholder)
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
                    Training Hours
                  </h4>
                  <p className="mt-1 text-sm text-zinc-300">
                    {STUDIO_CONFIG.hoursPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder Card with Radar Beacon */}
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500/40 transition-colors bg-[#121216] h-64 flex flex-col items-center justify-center p-6 text-center bg-grid-pattern">
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/90 via-transparent to-[#09090b]/50 pointer-events-none" />
              <div className="relative z-10 max-w-sm">
                <div className="relative w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-orange-500/35 animate-ping" />
                  <div className="relative w-12 h-12 rounded-full bg-orange-500/20 border border-orange-500/50 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-orange-500" />
                  </div>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-orange-400">
                  Google Maps Embed Placeholder
                </p>
                <h4 className="mt-1 text-lg font-bold text-white">
                  HSR Sector 7, Bengaluru
                </h4>
                <p className="mt-1 text-xs text-zinc-400">
                  Replace this placeholder with the studio&apos;s exact Google Maps
                  iframe embed once the pin is confirmed.
                </p>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-white transition-colors"
                >
                  <span>View HSR Sector 7 on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-orange-400" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

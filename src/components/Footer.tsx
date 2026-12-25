import React from 'react';
import { Flame, Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060608] border-t border-zinc-800/80 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-zinc-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block font-[var(--font-heading)] text-lg font-extrabold text-white">
                  ZEST <span className="text-orange-500">FITNESS</span>
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  HSR Sector 7
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
              Modern strength, conditioning, and personal coaching studio concept
              for HSR Sector 7, Bangalore.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Facilities', href: '#facilities' },
                { label: 'Membership Plans', href: '#membership' },
                { label: 'Our Trainers', href: '#trainers' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-orange-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span>{STUDIO_CONFIG.locationShort}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{STUDIO_CONFIG.displayPhone} (Placeholder)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{STUDIO_CONFIG.emailPlaceholder}</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Connect
            </h4>
            <p className="text-xs text-zinc-500 mb-4">
              Social links (placeholder links for demo preview)
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Youtube, label: 'YouTube' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href="#contact"
                    aria-label={`${social.label} placeholder link`}
                    className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-orange-500 hover:text-orange-400 flex items-center justify-center text-zinc-400 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONFIG.brandName} — HSR Sector 7,
            Bangalore.
          </p>
          <p className="text-center sm:text-right text-zinc-400">
            Sales Demonstration Website • Sample pricing, placeholder profiles &amp;
            illustrative reviews only.
          </p>
        </div>
      </div>
    </footer>
  );
};

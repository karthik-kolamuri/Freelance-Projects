import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Facilities } from './components/Facilities';
import { Membership } from './components/Membership';
import { Trainers } from './components/Trainers';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { buildWhatsAppUrl } from './utils/whatsapp';

export function App() {
  const [selectedPlan, setSelectedPlan] = useState<string>('Half-Yearly');

  const scrollToContact = (plan?: string) => {
    if (plan) {
      setSelectedPlan(plan);
    }
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 overflow-x-hidden">
      <ScrollProgress />
      <Navbar onJoinClick={() => scrollToContact('Half-Yearly')} />

      <main>
        <Hero onBookTrial={() => scrollToContact('Free Trial')} />
        <About />
        <Facilities />
        <Membership
          selectedPlan={selectedPlan}
          onSelectPlan={(planName) => scrollToContact(planName)}
        />
        <Trainers />
        <WhyChooseUs />
        <Testimonials />
        <ContactSection
          selectedPlan={selectedPlan}
          onPlanChange={setSelectedPlan}
        />
      </main>

      <Footer />

      {/* Floating WhatsApp Quick Enquiry Button */}
      <a
        href={buildWhatsAppUrl({ enquiryType: 'general' })}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="fixed bottom-6 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 font-bold text-sm shadow-2xl shadow-black/60 hover:scale-105 transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}

export default App;

import React from 'react';
import { Globe, Shield, Star, Inbox, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Discreetly enrolled in AURA VIP Off-Market Portfolio list. A Managing Advisor will coordinate verification.');
  };

  return (
    <footer id="main-footer" className="relative overflow-hidden border-t border-white/10 bg-[linear-gradient(180deg,#060606_0%,#030303_100%)] text-gray-400">
      <div className="absolute left-0 top-0 h-[1px] w-full bg-gradient-to-r from-transparent via-gold-400/45 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.1fr_0.7fr_0.7fr_0.8fr]">
          <div className="space-y-5">
            <button onClick={() => onPageChange('home')} className="group flex items-center gap-3 text-left focus:outline-none">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-gold-400/50 bg-black">
                <span className="text-sm font-medium tracking-widest text-gold-300">A</span>
              </div>
              <div>
                <h2 className="text-base font-semibold uppercase tracking-[0.35em] text-white">AURA</h2>
                <p className="mt-1 text-[6px] uppercase tracking-[0.6em] text-gold-400">ESTATES</p>
              </div>
            </button>

            <p className="max-w-md text-sm leading-7 text-gray-300">
              A refined advisory practice for discerning buyers seeking exceptional estates, discreet off-market opportunities, and expert acquisition strategy.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2  text-[12px] uppercase tracking-[0.2em] text-gold-300/80">
              <span className="flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-gold-500/80" />
                Sovereign Trust
              </span>
              <span className="h-3 w-[1px] bg-white/10" />
              <span className="flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 text-gold-500/80" />
                Est. 2004
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.25em] text-white">Explore</h3>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Featured Properties', id: 'properties' },
                { name: 'Luxury Services', id: 'services' },
                { name: 'Advisory Team', id: 'agents' },
                { name: 'Client FAQ', id: 'faq' },
              ].map((link) => (
                <li key={link.id}>
                  <button onClick={() => onPageChange(link.id)} className="text-left text-gray-400 transition-colors hover:text-gold-300">
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.25em] text-white">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-gold-500/70" />
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white">Bel Air</p>
                  <p>Los Angeles, CA</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-gold-500/70" />
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white">New York</p>
                  <p>Central Park South</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.25em] text-white">Private Registry</h3>
            <p className="text-sm leading-7 text-gray-400">
              Receive a curated list of off-market opportunities before public release.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  className="w-full rounded-sm border border-white/10 bg-black/60 px-3 py-3 pr-10  text-[12px] tracking-wider text-white placeholder-gray-600 transition-colors focus:border-gold-400/60 focus:outline-none"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gold-400 transition-transform hover:scale-105 hover:text-gold-300" title="Subscribe">
                  <Inbox className="h-4 w-4" />
                </button>
              </div>
              <p className="text-[11px]  leading-tight text-gray-600">Subject to identity verification and client discretion review.</p>
            </form>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-sm border border-white/10 bg-black/30 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
            <p className="text-[12px] uppercase leading-6 tracking-[0.2em] text-gray-500">
              AML & KYC COMPLIANCE: AURA operates under rigorous fiduciary and global regulatory standards.
            </p>
          </div>
          <button onClick={() => onPageChange('faq')} className="flex items-center gap-1 text-[11px]  uppercase tracking-[0.2em] text-gold-400 transition-colors hover:text-gold-300">
            <span>Vetting Rules</span>
            <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[12px] tracking-wide text-gray-500 lg:flex-row">
          <p className="text-center lg:text-left">&copy; {currentYear} AURA Global Partners LLC. All inquiries are handled with discretion and confidentiality.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2  uppercase tracking-[0.2em]">
            {[
              { name: 'Discretion Covenant', id: 'faq' },
              { name: 'Regulatory Disclosure', id: 'faq' },
              { name: 'Escrow Policy', id: 'faq' },
            ].map((link) => (
              <button key={link.id + link.name} onClick={() => onPageChange(link.id)} className="transition-colors hover:text-gold-400">
                {link.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


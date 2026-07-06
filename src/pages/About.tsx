import { ShieldCheck, Compass, Award, Building2, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-24">
      {/* 1. Header Column */}
      <div className="border-b border-white/5 pb-8">
        <span className=" text-[12px] tracking-[0.3em] text-gold-400 uppercase">
          AURA COVENANT & LEGACY
        </span>
        <h2 className="text-4xl sm:text-5xl text-white mt-2">
          Our Brand Narrative
        </h2>
        <p className="text-[14px] text-gray-500 mt-1 max-w-lg">
          For twenty years, AURA has curated the physical anchors of the world's most outstanding personal fortunes.
        </p>
      </div>

      {/* 2. Brand Story and Philosophy (Split Columns) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className=" text-[11px] tracking-[0.25em] text-gold-400 uppercase flex items-center gap-2">
            <Compass className="w-4 h-4 text-gold-400 animate-spin" style={{ animationDuration: '30s' }} />
            CHRONICLES OF ARCHITECTURE
          </span>
          <h3 className="text-3xl sm:text-4xl text-white leading-tight font-light">
            "We do not broker square footage; we catalog absolute design landmarks."
          </h3>
          <div className="h-[1.5px] w-20 bg-gold-400" />
          <p className="text-gray-300 text-sm leading-relaxed font-light">
            AURA was founded in Bel Air in 2004 under a singular instruction: to represent high-end real estate with the artistic reverence of an elite gallery. Standard brokerages focus heavily on transactional velocity. AURA, by contrast, operates on asset selection, discretion, and financial engineering.
          </p>
          <p className="text-gray-300 text-sm leading-relaxed font-light">
            We understand that a multi-million-dollar acquisition is a complex tax-sheltering operation, a lifestyle pivot, and a statement of legacy. To coordinate this, we require our brokers to understand private corporate structures, trust configurations, and offshore financing at the level of private bank executives.
          </p>
        </div>

        {/* Big Large Image */}
        <div className="lg:col-span-5 relative aspect-[3/4] bg-black border border-gold-500/20 overflow-hidden rounded-sm shadow-[0_15px_45px_rgba(0,0,0,0.9)]">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
            alt="Luxury Staircase details"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover origin-center"
          />
        </div>
      </section>

      {/* 3. Three pillars grid */}
      <section className="space-y-12">
        <div className="text-center space-y-2">
          <span className=" text-[11px] tracking-[0.25em] text-gold-400 uppercase">
            OPERATIONAL COVENANTS
          </span>
          <h3 className="text-3xl text-white">Our Three Core Pillars</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pillar 1 */}
          <div className="bg-[#080808] border border-white/5 p-8 rounded-sm hover:border-gold-500/20 transition-all duration-500 space-y-4">
            <div className="p-3 bg-black border border-white/5 w-fit rounded-sm text-gold-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-xl text-white font-medium">Absolute Discretion</h4>
            <p className="text-[12px] text-gray-500 leading-relaxed font-sans">
              All client names, financing pathways, site tours, and corporate trusts are guarded under ironclad non-disclosure agreements. Over 74% of our listings are traded entirely off-market.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-[#080808] border border-white/5 p-8 rounded-sm hover:border-gold-500/20 transition-all duration-500 space-y-4">
            <div className="p-3 bg-black border border-white/5 w-fit rounded-sm text-gold-400">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="text-xl text-white font-medium">Architectural Curation</h4>
            <p className="text-[12px] text-gray-500 leading-relaxed font-sans">
              We reject 90% of properties evaluated for listing. Our catalog contains only properties featuring exceptional design pedigree, unique natural alignment, and custom material honesty.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-[#080808] border border-white/5 p-8 rounded-sm hover:border-gold-500/20 transition-all duration-500 space-y-4">
            <div className="p-3 bg-black border border-white/5 w-fit rounded-sm text-gold-400">
              <Building2 className="w-5 h-5" />
            </div>
            <h4 className="text-xl text-white font-medium">Treasury Intelligence</h4>
            <p className="text-[12px] text-gray-500 leading-relaxed font-sans">
              We coordinate directly with family offices and offshore legal representatives. We design financing leveraging cash flow optimization, cross-border loans, and structured credit lines.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Global Footprint offices list */}
      <section className="bg-[#040404] py-16 border-y border-gold-500/5 text-center space-y-8">
        <div className="space-y-2">
          <span className=" text-[11px] tracking-[0.25em] text-gold-400 uppercase">
            GLOBAL CORRESPONDENCE OFFICES
          </span>
          <h3 className="text-3xl text-white">Private Physical Outposts</h3>
        </div>

        <div className="flex flex-wrap justify-center gap-12 text-center text-gray-400 italic text-base">
          <div className="space-y-1">
            <Globe className="w-4 h-4 text-gold-400 mx-auto" />
            <p className="text-white not-italic text-[12px] tracking-widest font-bold uppercase pt-1">Bel Air</p>
            <p className="text-xs">Los Angeles, CA</p>
          </div>
          <div className="space-y-1">
            <Globe className="w-4 h-4 text-gold-400 mx-auto" />
            <p className="text-white not-italic text-[12px] tracking-widest font-bold uppercase pt-1">Central Park South</p>
            <p className="text-xs">New York, NY</p>
          </div>
          <div className="space-y-1">
            <Globe className="w-4 h-4 text-gold-400 mx-auto" />
            <p className="text-white not-italic text-[12px] tracking-widest font-bold uppercase pt-1">Cap d’Ail</p>
            <p className="text-xs">Monaco Riviera</p>
          </div>
          <div className="space-y-1">
            <Globe className="w-4 h-4 text-gold-400 mx-auto" />
            <p className="text-white not-italic text-[12px] tracking-widest font-bold uppercase pt-1">Mayfair</p>
            <p className="text-xs">London, UK</p>
          </div>
          <div className="space-y-1">
            <Globe className="w-4 h-4 text-gold-400 mx-auto" />
            <p className="text-white not-italic text-[12px] tracking-widest font-bold uppercase pt-1">Ginza</p>
            <p className="text-xs">Tokyo, JP</p>
          </div>
        </div>
      </section>
    </div>
  );
}

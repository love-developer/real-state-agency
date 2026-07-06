import { Landmark, Compass, Award, Building2, HelpCircle, ShieldAlert, Star, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  const serviceList = [
    {
      title: 'Discreet Off-Market Publication',
      icon: <ShieldCheck className="w-6 h-6 text-gold-400" />,
      description: 'Over 74% of our client assets are cataloged in our encrypted registry. We coordinate direct, quiet private transactions between verified family offices without exposing listing pictures to public web indices.'
    },
    {
      title: 'Private Flight & Helicopter Site-Hosting',
      icon: <Compass className="w-6 h-6 text-gold-400" />,
      description: 'AURA organizes direct executive aviation transfers for estate inspections. Our advisors arrange helicopter charters, security details, and private chef hosting at the estate during the vetting period.'
    },
    {
      title: 'Discreet Sovereign Trust Structuring',
      icon: <Landmark className="w-6 h-6 text-gold-400" />,
      description: 'Our in-house legal team coordinates with elite global corporate law firms to structure real estate acquisitions under offshore companies, double-layer trusts, or sovereign legal protections to preserve client anonymity.'
    },
    {
      title: 'Bespoke Architectural Auditing',
      icon: <Award className="w-6 h-6 text-gold-400" />,
      description: 'Before committing to a multi-million-dollar acquisition, our structural engineers, luxury curators, and light-tracking designers evaluate the asset. We certify foundation geology, material origins, acoustic damping, and solar alignment.'
    },
    {
      title: 'Superyacht & Marine Infrastructure Verification',
      icon: <Zap className="w-6 h-6 text-gold-400" />,
      description: 'For coastal enclaves, our naval consulting specialists verify local depth lines, breakwaters, and private dock infrastructure. We confirm compliance with custom-designed superyacht hulls up to 120 meters.'
    },
    {
      title: 'Luxury Asset Conversion & Valuation',
      icon: <Building2 className="w-6 h-6 text-gold-400" />,
      description: 'We structure complex transactional leverage by collateralizing alternative luxury assets—including high-value fine art, physical gold reserves, aircraft portfolios, or blue-chip stock reserves.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-16">
      {/* Editorial Header */}
      <div className="border-b border-white/5 pb-8">
        <span className="  text-[12px] tracking-[0.3em] text-gold-400 uppercase">
          AURA ELITE SERVICES
        </span>
        <h2 className="text-4xl sm:text-5xl text-white mt-2">
          Concierge Services
        </h2>
        <p className="text-[14px] text-gray-500 mt-1 max-w-lg">
          We integrate real estate with private wealth management, corporate structures, and premium logistics to deliver unmatched capital fluidity.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {serviceList.map((ser, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#080808] border border-white/5 hover:border-gold-500/30 p-8 rounded-sm space-y-4 group transition-all duration-500 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="p-3 bg-black border border-white/5 w-fit rounded-sm group-hover:border-gold-500/30 transition-colors">
                {ser.icon}
              </div>
              <h4 className="text-xl text-white font-medium group-hover:text-gold-300 transition-colors">
                {ser.title}
              </h4>
              <p className="text-[12px] text-gray-400 leading-relaxed font-light">
                {ser.description}
              </p>
            </div>
            
            <span className="block text-[8px]   text-gray-600 tracking-[0.2em] uppercase pt-6 border-t border-white/5 mt-6">
              AURA EXECUTIVE PORTAL
            </span>
          </motion.div>
        ))}
      </div>

      {/* Trust Quote */}
      <div className="border border-gold-400/20 bg-gold-950/10 p-8 text-center rounded-sm max-w-4xl mx-auto space-y-4">
        <span className="  text-[11px] tracking-[0.3em] text-gold-400 uppercase">
          SECURE ESCROW GUARANTEE
        </span>
        <p className="italic text-[14px] sm:text-2xl text-white">
          "A transaction with AURA is not complete when deeds are signed; it is complete when our client's sovereign peace of mind is certified."
        </p>
        <p className="text-[12px] text-gray-500 tracking-widest uppercase">
          &mdash; Alessandra Moretti, Managing Partner
        </p>
      </div>
    </div>
  );
}

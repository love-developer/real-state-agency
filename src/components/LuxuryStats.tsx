import React from 'react';
import { LUXURY_STATS } from '../data';
import { Award, Landmark, TrendingUp, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function LuxuryStats() {
  const statsList = [
    {
      icon: <TrendingUp className="w-5 h-5 text-gold-400" />,
      value: LUXURY_STATS.totalSalesVolume,
      label: 'HISTORIC TRANSACTION VOLUME',
      detail: 'Coordination of secure private asset transfers globally.'
    },
    {
      icon: <Landmark className="w-5 h-5 text-gold-400" />,
      value: LUXURY_STATS.averageListingPrice,
      label: 'AVERAGE PORTFOLIO VALUE',
      detail: 'Curated properties with singular architectural pedigrees.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-gold-400" />,
      value: LUXURY_STATS.offMarketPercentage,
      label: 'OFF-MARKET TRANSFERS',
      detail: 'Discreet listings handled via private trust covenants.'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {statsList.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-[#080808] border border-gold-500/10 p-8 rounded-sm hover:border-gold-400/30 transition-all duration-500 flex flex-col justify-between group"
        >
          {/* Accent glow on top left corner */}
          <div className="absolute top-0 left-0 w-8 h-[1px] bg-gold-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
          <div className="absolute top-0 left-0 h-8 w-[1px] bg-gold-400 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />

          <div className="space-y-6">
            <div className="p-2.5 bg-black border border-white/5 w-fit rounded-sm">
              {stat.icon}
            </div>
            
            <div className="space-y-2">
              <span className="block  text-[11px] tracking-[0.25em] text-gray-500 uppercase">
                {stat.label}
              </span>
              <h4 className="text-4xl lg:text-5xl text-gold-300 font-light tracking-tight">
                {stat.value}
              </h4>
            </div>
          </div>

          <p className="text-[12px] text-gray-500 leading-relaxed pt-6 border-t border-white/5 mt-6">
            {stat.detail}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

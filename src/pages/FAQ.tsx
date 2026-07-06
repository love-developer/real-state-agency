import { useState } from 'react';
import { FAQ } from '../types';
import { ChevronDown, ChevronUp, HelpCircle, ShieldAlert, Landmark, Scale, Headset } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQProps {
  faqs: FAQ[];
}

export default function FAQPage({ faqs }: FAQProps) {
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Acquisitions' | 'Financing' | 'Legal' | 'Concierge'>('All');

  const categories = ['All', 'Acquisitions', 'Financing', 'Legal', 'Concierge'];

  const filteredFaqs = faqs.filter((f) => {
    if (activeCategory === 'All') return true;
    return f.category === activeCategory;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Acquisitions':
        return <HelpCircle className="w-4 h-4 text-gold-400" />;
      case 'Financing':
        return <Landmark className="w-4 h-4 text-gold-400" />;
      case 'Legal':
        return <Scale className="w-4 h-4 text-gold-400" />;
      case 'Concierge':
        return <Headset className="w-4 h-4 text-gold-400" />;
      default:
        return <HelpCircle className="w-4 h-4 text-gold-400" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-24 space-y-16">
      {/* Editorial Header */}
      <div className="border-b border-white/5 pb-8 text-center max-w-xl mx-auto">
        <span className=" text-[12px] tracking-[0.3em] text-gold-400 uppercase">
          OPERATIONAL DIRECTIVES
        </span>
        <h2 className="text-4xl sm:text-5xl text-white mt-2">
          Discretion FAQ
        </h2>
        <p className="text-[12px] text-gray-500 mt-2">
          Answering administrative queries regarding sovereign escrow procedures, client identities protection, and custom leverage configurations.
        </p>
      </div>

      {/* Category selector capsules */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat as any);
              setExpandedId(null);
            }}
            className={`px-4 py-2.5 text-[12px] tracking-[0.15em] uppercase rounded-sm border transition-all cursor-pointer focus:outline-none ${
              activeCategory === cat
                ? 'bg-gold-500/20 border-gold-400 text-gold-300'
                : 'bg-black/40 border-white/5 text-gray-400 hover:border-gold-500/30 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordions list */}
      <div className="space-y-4">
        {filteredFaqs.map((faq) => {
          const isExpanded = expandedId === faq.id;
          return (
            <div
              key={faq.id}
              className={`bg-[#080808] border rounded-sm overflow-hidden transition-all duration-300 ${
                isExpanded ? 'border-gold-500/30' : 'border-white/5'
              }`}
            >
              {/* Heading Tab click trigger */}
              <button
                id={`faq-btn-${faq.id}`}
                onClick={() => toggleExpand(faq.id)}
                className="w-full text-left p-6 flex justify-between items-center hover:bg-gold-950/5 transition-colors cursor-pointer focus:outline-none"
              >
                <div className="flex items-center gap-4 pr-6">
                  <div className="p-2 bg-black border border-white/5 rounded-sm shrink-0">
                    {getCategoryIcon(faq.category)}
                  </div>
                  <h4 className="text-sm sm:text-base md:text-[14px] text-white font-medium leading-tight">
                    {faq.question}
                  </h4>
                </div>
                <div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gold-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </div>
              </button>

              {/* Collapsed Answers content (AnimatePresence) */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-6 pt-0 border-t border-white/5 bg-[#030303]/40 text-[12px] sm:text-sm text-gray-300 leading-relaxed font-light space-y-4">
                      <p>{faq.answer}</p>
                      
                      {/* Supplementary details note for premium aesthetic */}
                      <div className="text-[12px]  text-gold-400/70 uppercase tracking-widest pt-2 border-t border-white/5 flex items-center gap-2">
                        <ShieldAlert className="w-3.5 h-3.5 text-gold-500 animate-pulse" />
                        <span>Governed under legal disclosure policy &bull; confidential</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

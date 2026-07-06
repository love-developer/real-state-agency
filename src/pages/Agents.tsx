import { Agent, Property } from '../types';
import { Award, Mail, Phone, Calendar, Instagram, Star, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface AgentsProps {
  agents: Agent[];
  properties: Property[];
  onSelectProperty: (id: string) => void;
}

export default function Agents({ agents, properties, onSelectProperty }: AgentsProps) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-16">
      {/* Editorial Header */}
      <div className="border-b border-white/5 pb-8">
        <span className=" text-[12px] tracking-[0.3em] text-gold-400 uppercase">
          AURA MANAGING BROKERS
        </span>
        <h2 className="text-4xl sm:text-5xl text-white mt-2">
          Global Advisors
        </h2>
        <p className="text-[14px] text-gray-500 mt-1 max-w-lg">
          Vetted representatives coordinating high-volume private acquisitions. Hand-selected for absolute discretion and structural legal expertise.
        </p>
      </div>

      {/* Agents List Loop */}
      <div className="space-y-16">
        {agents.map((ag, i) => {
          // Get listings assigned to this agent
          const agentListings = properties.filter((p) => p.agentId === ag.id);

          return (
            <motion.div
              key={ag.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#080808] border border-gold-500/10 rounded-sm p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start hover:border-gold-400/30 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Gold borders on hover */}
              <div className="absolute top-0 left-0 w-16 h-[1.5px] bg-gold-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              <div className="absolute top-0 left-0 h-16 w-[1.5px] bg-gold-400 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />

              {/* Column 1: Image & Contact buttons (4 Cols) */}
              <div className="lg:col-span-4 space-y-6">
                <div className="aspect-[3/4] rounded-sm overflow-hidden border border-gold-500/10">
                  <img src={ag.image} alt={ag.name} referrerPolicy="no-referrer" className="w-full h-full object-cover origin-center transition-transform duration-700 group-hover:scale-105" />
                </div>

                <div className="space-y-3">
                  <div className="flex gap-2 text-[12px]  ">
                    <a
                      href={`mailto:${ag.email}`}
                      className="flex-1 flex items-center justify-center gap-2 border border-white/5 bg-black/40 hover:bg-gold-500/10 hover:border-gold-500/20 py-3 text-gold-300 rounded-sm transition-colors cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5 text-gold-400" />
                      <span>SECURE EMAIL</span>
                    </a>
                    {ag.instagram && (
                      <a
                        href={`https://instagram.com/${ag.instagram}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 border border-white/5 bg-black/40 hover:bg-gold-500/10 hover:border-gold-500/20 text-gold-400 hover:text-gold-300 rounded-sm transition-colors cursor-pointer"
                        title="Private Instagram feed"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <a
                    href={`tel:${ag.phone}`}
                    className="w-full flex items-center justify-center gap-2 border border-gold-400/30 bg-gold-500/5 py-3 text-[12px] tracking-[0.15em] text-gold-300 hover:bg-gold-500/15 transition-all uppercase rounded-sm cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-gold-400" />
                    <span>SECURE AUDIO PORTAL</span>
                  </a>
                </div>
              </div>

              {/* Column 2: Bio & Details (8 Cols) */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
                  <div className="space-y-1">
                    <h3 className="text-3xl text-white font-medium">{ag.name}</h3>
                    <p className="text-[12px] text-gold-300 tracking-[0.15em] uppercase font-light">
                      {ag.title}
                    </p>
                  </div>
                  {/* Rating Block */}
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                      ))}
                    </div>
                    <span className=" text-[12px] text-gray-500">({ag.rating})</span>
                  </div>
                </div>

                {/* Paragraph biography */}
                <div className="space-y-4">
                  <p className="text-gray-300 text-sm leading-relaxed font-light">
                    {ag.bio}
                  </p>
                  <p className="text-[12px] text-gold-400/80 tracking-[0.1em] uppercase">
                    SPECIALTY JURISDICTION: {ag.specialty}
                  </p>
                </div>

                {/* Credentials & accomplishments */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-black/40 border border-white/5 p-5 rounded-sm">
                  <div className="space-y-2">
                    <h5 className="text-[12px] tracking-[0.2em] text-gray-400 uppercase font-semibold">
                      VERIFIED CREDENTIALS
                    </h5>
                    <ul className="space-y-2 text-[12px] italic text-gray-300">
                      {ag.credentials.map((cred, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{cred}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-5">
                    <h5 className="text-[12px] tracking-[0.2em] text-gray-400 uppercase font-semibold">
                      PORTFOLIO SCOPE
                    </h5>
                    <div className="grid grid-cols-2 gap-4 text-center py-2">
                      <div className="space-y-1">
                        <span className=" text-[11px] text-gray-600">LISTINGS ACTIVE</span>
                        <p className="text-xl text-gold-300 font-light">{ag.listingsCount}</p>
                      </div>
                      <div className="space-y-1">
                        <span className=" text-[11px] text-gray-600">CLIENTS SERVED</span>
                        <p className="text-xl text-gold-300 font-light">120+</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Active Listings from Agent */}
                {agentListings.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h5 className="text-[12px] tracking-[0.2em] text-gray-400 uppercase font-semibold">
                      ACTIVE DEEDED PORTFOLIOS ({agentListings.length})
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {agentListings.map((listing) => (
                        <div
                          key={listing.id}
                          onClick={() => onSelectProperty(listing.id)}
                          className="flex items-center gap-3 bg-black border border-white/5 p-2 rounded-sm hover:border-gold-500/35 transition-colors cursor-pointer group/listing"
                        >
                          <div className="w-12 h-12 rounded-sm overflow-hidden shrink-0 border border-white/5">
                            <img src={listing.image} alt={listing.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <h6 className="text-[12px] text-white group-hover/listing:text-gold-300 transition-colors line-clamp-1">{listing.title}</h6>
                            <p className=" text-[12px] text-gold-400 mt-0.5">
                              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(listing.price)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

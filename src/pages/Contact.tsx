import React, { useState } from 'react';
import { Mail, Phone, Calendar, Globe, Send, ShieldCheck, Landmark } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    entity: '',
    assetTier: '$10M - $30M',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Secure dossier submission completed for entity "${formData.entity || formData.name}". A Senior Managing Broker has been assigned and will establish contact via secure channels.`);
    setFormData({
      name: '',
      email: '',
      phone: '',
      entity: '',
      assetTier: '$10M - $30M',
      notes: ''
    });
  };

  return (
    <div id="contact-page-root" className="max-w-7xl mx-auto px-6 py-24 space-y-16">
      {/* Editorial Header */}
      <div className="border-b border-white/5 pb-8">
        <span className="  text-[12px] tracking-[0.3em] text-gold-400 uppercase">
          AURA CENTRAL DISPATCH
        </span>
        <h2 className="text-4xl sm:text-5xl text-white mt-2">
          Private Communications
        </h2>
        <p className="text-[14px] text-gray-500 mt-1 max-w-lg">
          Connect with our global private partners or request secure documentation delivery regarding elite property portfolios.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Column 1: Secure Inquiry Form (7 Cols) */}
        <div className="lg:col-span-7 bg-[#080808] border border-gold-500/15 p-6 md:p-8 rounded-sm space-y-6 shadow-[0_15px_40px_rgba(0,0,0,0.85)]">
          <div className="space-y-1 border-b border-white/5 pb-4">
            <span className="  text-[11px] tracking-[0.25em] text-gold-400 uppercase flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-gold-500" />
              NDA-PROTECTED TRANSMISSION
            </span>
            <h3 className="text-2xl text-white">Inquiry Filing</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-gray-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="block text-[12px]   uppercase text-gray-500">
                  REPRESENTATIVE FULL NAME
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Vanessa Rojas-Sinclair"
                  className="w-full bg-[#030303] border border-white/5 focus:border-gold-400 text-sm py-3 px-4 text-white focus:outline-none placeholder-gray-800 rounded-sm font-sans"
                />
              </div>

              {/* Company Entity / Trust name */}
              <div className="space-y-1">
                <label className="block text-[12px]   uppercase text-gray-500">
                  TRUST ENTITY / FAMILY OFFICE
                </label>
                <input
                  type="text"
                  name="entity"
                  value={formData.entity}
                  onChange={handleInputChange}
                  placeholder="e.g. Sinclair Private Capital"
                  className="w-full bg-[#030303] border border-white/5 focus:border-gold-400 text-sm py-3 px-4 text-white focus:outline-none placeholder-gray-800 rounded-sm font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Secure Email */}
              <div className="space-y-1">
                <label className="block text-[12px]   uppercase text-gray-500">
                  SECURE COMPLIANT EMAIL
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. representative@sinclair.com"
                  className="w-full bg-[#030303] border border-white/5 focus:border-gold-400 text-sm py-3 px-4 text-white focus:outline-none placeholder-gray-800 rounded-sm font-sans"
                />
              </div>

              {/* Secure audio phone line */}
              <div className="space-y-1">
                <label className="block text-[12px]   uppercase text-gray-500">
                  AUDIO PORTAL / TELEPHONE
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. +1 (310) 555-0190"
                  className="w-full bg-[#030303] border border-white/5 focus:border-gold-400 text-sm py-3 px-4 text-white focus:outline-none placeholder-gray-800 rounded-sm font-sans"
                />
              </div>
            </div>

            {/* Price evaluation bracket */}
            <div className="space-y-1">
              <label className="block text-[12px]   uppercase text-gray-500">
                PORTFOLIO TARGET BRACKET
              </label>
              <select
                name="assetTier"
                value={formData.assetTier}
                onChange={handleInputChange}
                className="w-full bg-[#030303] border border-white/5 focus:border-gold-400 text-sm py-3 px-4 text-gold-300 focus:outline-none rounded-sm font-sans"
              >
                <option value="$10M - $30M">$10M - $30M (Elite Estates)</option>
                <option value="$30M - $60M">$30M - $60M (Trophy Properties)</option>
                <option value="$60M - $100M">$60M - $100M (Monuments & Private Islands)</option>
                <option value="$100M+">$100M+ (Sovereign Holdings)</option>
              </select>
            </div>

            {/* Notes / Message */}
            <div className="space-y-1">
              <label className="block text-[12px]   uppercase text-gray-500">
                SPECIAL SECURITY & INFRASTRUCTURE REQUESTS
              </label>
              <textarea
                name="notes"
                rows={4}
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Detail security borders, helipad specifications, superyacht slip depth, or private jet hosting needs..."
                className="w-full bg-[#030303] border border-white/5 focus:border-gold-400 text-sm py-3 px-4 text-white focus:outline-none placeholder-gray-800 rounded-sm resize-none"
              />
            </div>

            {/* Submission button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black text-[12px] font-semibold tracking-[0.25em] py-4 rounded-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
            >
              <Send className="w-4 h-4" />
              <span>SUBMIT PRIVATE FILE DOSSIER</span>
            </button>
          </form>
        </div>

        {/* Column 2: Dispatch Centers coordinates (5 Cols) */}
        <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="  text-[11px] tracking-[0.25em] text-gold-400 uppercase">
                AURA GLOBAL OPERATIONS
              </span>
              <h3 className="text-2xl text-white">Direct Desks</h3>
            </div>

            {/* Dynamic details */}
            <div className="space-y-4 text-sm font-sans">
              {/* Phone Line */}
              <div className="flex gap-4 p-4 border border-white/5 bg-black/40 rounded-sm">
                <div className="p-2.5 bg-[#080808] border border-white/5 rounded-sm text-gold-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[12px]   text-gray-500 uppercase tracking-widest">Global dispatch voice line</p>
                  <p className="text-white text-sm font-semibold   tracking-wider">+1 (310) 902-8800</p>
                </div>
              </div>

              {/* Email Compliant */}
              <div className="flex gap-4 p-4 border border-white/5 bg-black/40 rounded-sm">
                <div className="p-2.5 bg-[#080808] border border-white/5 rounded-sm text-gold-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[12px]   text-gray-500 uppercase tracking-widest">General compliant escrow mail</p>
                  <p className="text-white text-sm font-semibold   tracking-wider">concierge@aura.realestate</p>
                </div>
              </div>

              {/* Hours dispatch */}
              <div className="flex gap-4 p-4 border border-white/5 bg-black/40 rounded-sm">
                <div className="p-2.5 bg-[#080808] border border-white/5 rounded-sm text-gold-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[12px]   text-gray-500 uppercase tracking-widest">Operating calendars</p>
                  <p className="text-white text-sm font-semibold   tracking-wider">24/7 Global Escrow Desk Active</p>
                </div>
              </div>
            </div>
          </div>

          {/* Luxury legal disclosure frame */}
          <div className="border border-gold-500/10 p-5 rounded-sm bg-black/40 space-y-3">
            <span className="flex items-center gap-1.5 text-[12px] text-gold-400 uppercase tracking-widest">
              <Landmark className="w-4 h-4 text-gold-400" />
              AML & KYC COMPLIANCE NOTE
            </span>
            <p className="text-[13px] text-gray-500 leading-relaxed font-sans">
              All communications submitted through these systems are protected under absolute attorney-client privilege. Vetting processes involve mandatory international Anti-Money Laundering verification (AML) and structured identity disclosures prior to escrow creation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

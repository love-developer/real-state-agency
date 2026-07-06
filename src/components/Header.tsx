import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Header({ currentPage, onPageChange }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home', label: '01' },
    {
      name: 'Properties',
      id: 'properties',
      label: '02',
      submenu: [
        { name: 'Featured Estates', id: 'properties', description: 'Private collection residences' },
        { name: 'Neighborhood Guides', id: 'about', description: 'Curated luxury districts' },
      ],
    },
    {
      name: 'Services',
      id: 'services',
      label: '03',
      submenu: [
        { name: 'Buying Advisory', id: 'services', description: 'White-glove acquisition support' },
        { name: 'Concierge Planning', id: 'contact', description: 'Tailored relocation & closing' },
      ],
    },
    { name: 'Agents', id: 'agents', label: '04' },
    { name: 'About', id: 'about', label: '05' },
    { name: 'Blog', id: 'blog', label: '06' },
    { name: 'FAQ', id: 'faq', label: '07' },
    { name: 'Contact', id: 'contact', label: '08' },
  ];

  return (
    <header id="main-header" className="fixed top-0 left-0 w-full z-50 transition-all duration-500">
      <div className="w-full bg-[#060606]/95 border-b border-white/10 py-2 px-6 hidden lg:block backdrop-blur-sm">
        <div className="font-bold mx-auto flex max-w-7xl items-center justify-between text-[11px]  tracking-[0.1em] text-gray-500">
          <div className="flex items-center gap-5 font-bold">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-400" />
              <span className="text-gold-400/80">AURA ESCROW PORTAL SECURE</span>
            </span>
            <span className="text-white/10">|</span>
            <span className="cursor-default transition-colors hover:text-gold-300">OFF-MARKET REGISTRY COMPLIANT</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="transition-colors hover:text-gold-300">LA HQ Desk: +1 (310) 902-8800</span>
            <span className="text-white/10">|</span>
            <span className="font-medium text-gold-400/60">GMT DESK</span>
          </div>
        </div>
      </div>

      <div
        className={`w-full transition-all duration-500 bg-[#050505] ${
          isScrolled
            ? 'border-b border-gold-500/15 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.9)] backdrop-blur-md'
            : 'border-b border-white/10 py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <button
            id="logo-btn"
            onClick={() => {
              onPageChange('home');
              setIsOpen(false);
            }}
            className="group flex items-center gap-3.5 text-left focus:outline-none"
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
              <div className="absolute inset-0 rotate-45 border border-gold-400/35 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90" />
              <div className="absolute inset-[3px] -rotate-45 border border-gold-500/10 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45" />
              <span className="relative z-10 pb-[1px] text-sm font-light tracking-widest text-gold-300 transition-colors duration-500 group-hover:text-white">
                A
              </span>
            </div>
            <div>
              <h1 className="text-[1.15rem] font-medium uppercase tracking-[0.42em] text-white leading-none transition-colors duration-300 group-hover:text-gold-300">
                AURA
              </h1>
              <p className="mt-1.5 text-[7px] uppercase tracking-[0.7em] text-gold-400 transition-colors duration-300">
                ESTATES
              </p>
            </div>
          </button>

          <nav id="desktop-nav" className="hidden items-center gap-7 lg:flex">
            <ul className="flex items-center gap-6 xl:gap-7">
              {navItems.map((item) => (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.submenu ? item.id : null)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    id={`nav-item-${item.id}`}
                    onClick={() => {
                      if (item.submenu) {
                        setActiveDropdown((prev) => (prev === item.id ? null : item.id));
                        return;
                      }
                      onPageChange(item.id);
                    }}
                    className={`relative flex items-center gap-1.5 py-2 text-[12px] font-medium uppercase transition-all focus:outline-none ${
                      currentPage === item.id
                        ? 'text-gold-300'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.submenu && (
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${activeDropdown === item.id ? 'rotate-180' : ''}`} />
                    )}
                    {currentPage === item.id && (
                      <motion.div
                        layoutId="activeNavBullet"
                        className="absolute bottom-[-6px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-black bg-gold-400"
                        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {item.submenu && activeDropdown === item.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full mt-3 w-64 -translate-x-1/2 rounded-[0.25rem] border border-white/10 bg-[#050505]/95 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl"
                      >
                        <div className="space-y-2">
                          {item.submenu.map((child) => (
                            <button
                              key={child.id + child.name}
                              onClick={() => {
                                onPageChange(child.id);
                                setActiveDropdown(null);
                              }}
                              className="w-full rounded-[0.25rem] border border-transparent px-3 py-3 text-left transition-all hover:border-gold-400/20 hover:bg-gold-500/10"
                            >
                              <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-gold-400">{child.name}</p>
                              <p className="mt-1 text-sm text-gray-400">{child.description}</p>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            <div className="mx-1 h-4 w-[1px] bg-white/10" />

            <button
              id="concierge-nav-btn"
              onClick={() => onPageChange('contact')}
              className={`relative flex items-center gap-2 rounded-sm border px-5 py-2.5 text-[12px]  uppercase tracking-[0.25em] transition-all focus:outline-none ${
                currentPage === 'contact'
                  ? 'border-gold-400 bg-gold-500 text-black'
                  : 'border-gold-500/30 bg-black/50 text-gold-300 hover:border-gold-400 hover:bg-gold-500/10 hover:text-white'
              }`}
            >
              <Globe className={`h-3.5 w-3.5 transition-transform duration-700 ${currentPage === 'contact' ? 'text-black' : 'text-gold-400 group-hover:rotate-90'}`} />
              <span className="relative z-10 font-bold">ELITE PORTAL</span>
            </button>
          </nav>

          <div className="flex items-center gap-4 lg:hidden">
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-sm border border-white/10 bg-black/30 p-2 text-white transition-colors hover:text-gold-300 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-0 top-[74px] z-40 flex h-[calc(100vh-74px)] w-full flex-col justify-between overflow-y-auto border-t border-gold-500/15 bg-[#030303]/98 p-8 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-8 pt-4">
              <span className="block border-b border-white/5 pb-2  text-[11px] uppercase tracking-[0.3em] text-gold-400">
                AURA GLOBAL NAVIGATION
              </span>
              <ul className="grid grid-cols-1 gap-4">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.5 }}
                  >
                    <div>
                      <button
                        id={`mobile-nav-item-${item.id}`}
                        onClick={() => {
                          if (item.submenu) {
                            setActiveMobileSubmenu((prev) => (prev === item.id ? null : item.id));
                            return;
                          }
                          onPageChange(item.id);
                          setIsOpen(false);
                        }}
                        className="flex w-full items-center justify-between py-1 text-left focus:outline-none"
                      >
                        <div className="flex items-center gap-4">
                          <span className=" text-[11px] uppercase tracking-widest text-gold-500/40">{item.label}</span>
                          <span
                            className={`text-xl tracking-wider transition-colors duration-300 sm:text-2xl ${
                              currentPage === item.id ? 'font-medium text-gold-300' : 'text-gray-300 group-hover:text-gold-300'
                            }`}
                          >
                            {item.name}
                          </span>
                        </div>
                        {item.submenu && <ChevronDown className={`h-4 w-4 text-gold-400 transition-transform ${activeMobileSubmenu === item.id ? 'rotate-180' : ''}`} />}
                        {currentPage === item.id && !item.submenu && <div className="h-1.5 w-1.5 animate-ping rounded-full bg-gold-400" />}
                      </button>

                      <AnimatePresence>
                        {item.submenu && activeMobileSubmenu === item.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 space-y-2 overflow-hidden pl-8"
                          >
                            {item.submenu.map((child) => (
                              <button
                                key={child.id + child.name}
                                onClick={() => {
                                  onPageChange(child.id);
                                  setIsOpen(false);
                                }}
                                className="w-full rounded-lg border border-white/5 bg-white/5 px-3 py-2 text-left"
                              >
                                <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-gold-400">{child.name}</p>
                                <p className="mt-1 text-sm text-gray-400">{child.description}</p>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 border-t border-white/5 pt-8">
              <div className="grid grid-cols-2 gap-4 text-[12px]  text-gray-500">
                <div>
                  <p className="mb-1 font-semibold uppercase tracking-widest text-gold-400/60">GLOBAL HOTLINE</p>
                  <p className="text-gray-300">+1 (310) 902-8800</p>
                </div>
                <div>
                  <p className="mb-1 font-semibold uppercase tracking-widest text-gold-400/60">SECURITY CLEARANCE</p>
                  <p className="text-gray-300">LEVEL 4 DISCRETION</p>
                </div>
              </div>

              <button
                id="mobile-concierge-btn"
                onClick={() => {
                  onPageChange('contact');
                  setIsOpen(false);
                }}
                className="flex w-full items-center justify-center gap-3 rounded-sm border border-gold-400 bg-gold-500/10 px-4 py-3.5 text-[12px] uppercase tracking-[0.2em] text-gold-300 transition-all hover:bg-gold-500/20 focus:outline-none"
              >
                <Compass className="h-4 w-4 animate-spin text-gold-400" style={{ animationDuration: '20s' }} />
                <span>REQUEST CONCIERGE DOSSIER</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


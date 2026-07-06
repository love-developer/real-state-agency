import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Datasets
import { PROPERTIES, AGENTS, TESTIMONIALS, BLOGS, FAQS } from './data';

// Global Layout Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import Agents from './pages/Agents';
import About from './pages/About';
import Services from './pages/Services';
import BlogPage from './pages/Blog';
import FAQPage from './pages/FAQ';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  // Auto scroll to top when changing pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Navigate to specific Property Details
  const handleSelectProperty = (id: string) => {
    setSelectedPropertyId(id);
    setCurrentPage('details');
  };

  const handleBackToProperties = () => {
    setSelectedPropertyId(null);
    setCurrentPage('properties');
  };

  // Render the appropriate page content
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            properties={PROPERTIES}
            testimonials={TESTIMONIALS}
            onSelectProperty={handleSelectProperty}
            onPageChange={setCurrentPage}
          />
        );
      case 'properties':
        return (
          <Properties
            properties={PROPERTIES}
            onSelectProperty={handleSelectProperty}
          />
        );
      case 'details':
        if (selectedPropertyId) {
          const selectedProp = PROPERTIES.find((p) => p.id === selectedPropertyId);
          if (selectedProp) {
            const selectedAgent = AGENTS.find((a) => a.id === selectedProp.agentId) || AGENTS[0];
            return (
              <PropertyDetails
                property={selectedProp}
                agent={selectedAgent}
                onBack={handleBackToProperties}
              />
            );
          }
        }
        return <Home properties={PROPERTIES} testimonials={TESTIMONIALS} onSelectProperty={handleSelectProperty} onPageChange={setCurrentPage} />;
      case 'services':
        return <Services />;
      case 'agents':
        return (
          <Agents
            agents={AGENTS}
            properties={PROPERTIES}
            onSelectProperty={handleSelectProperty}
          />
        );
      case 'about':
        return <About />;
      case 'blog':
        return <BlogPage blogs={BLOGS} />;
      case 'faq':
        return <FAQPage faqs={FAQS} />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <Home
            properties={PROPERTIES}
            testimonials={TESTIMONIALS}
            onSelectProperty={handleSelectProperty}
            onPageChange={setCurrentPage}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-[#f5edd6] overflow-x-hidden selection:bg-gold-500 selection:text-black">
      {/* Absolute background stars/ambience layer */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#050505]" />

      {/* Header bar */}
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* Main viewport area with absolute spacing and clean fade animation */}
      <main id="main-content" className="flex-grow pt-16 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPageContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer bar */}
      <Footer onPageChange={setCurrentPage} />
    </div>
  );
}

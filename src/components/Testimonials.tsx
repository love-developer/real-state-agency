import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto scroll testimonials every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <div className="relative bg-[#060606] border border-gold-500/10 rounded-sm p-8 md:p-12 lg:p-16 overflow-hidden">
      {/* Background Decorative Frame */}
      <div className="absolute inset-0 border-[8px] border-black/40 pointer-events-none" />
      <div className="absolute top-4 right-4 text-gold-500/10 text-[120px] select-none leading-none pointer-events-none">
        ”
      </div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        {/* Five Star rating */}
        <div className="flex justify-center gap-1">
          {[...Array(current.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
          ))}
        </div>

        {/* Testimonial Quote Carousel */}
        <div className="min-h-[160px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="text-center space-y-6"
            >
              <blockquote className="italic text-[14px] sm:text-2xl md:text-3xl text-gold-50 leading-relaxed tracking-wide">
                "{current.quote}"
              </blockquote>
              
              <div className="space-y-1">
                <cite className="not-italic text-[12px] tracking-[0.2em] text-white uppercase font-medium">
                  {current.name}
                </cite>
                <p className="text-[12px]   tracking-widest text-gold-400 uppercase">
                  {current.role} &bull; Acquired: {current.propertyBought}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls */}
        <div className="flex justify-between items-center pt-4 border-t border-white/5">
          {/* Back button */}
          <button
            onClick={handlePrev}
            className="p-2 border border-white/5 hover:border-gold-500/40 text-gray-500 hover:text-gold-300 transition-all rounded-sm focus:outline-none cursor-pointer"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1 transition-all rounded-full cursor-pointer focus:outline-none ${
                  currentIndex === index ? 'w-8 bg-gold-400' : 'w-2 bg-gray-800'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Forward button */}
          <button
            onClick={handleNext}
            className="p-2 border border-white/5 hover:border-gold-500/40 text-gray-500 hover:text-gold-300 transition-all rounded-sm focus:outline-none cursor-pointer"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Dumbbell } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#features' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Tools', href: '#fitness-tools' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Plans', href: '#pricing' },
  ];

  return (
    <>
      {/* Urgency Banner */}
      <div className="bg-[#FF6B00] text-black text-center py-2 px-4 font-bebas tracking-widest text-sm md:text-base z-[60] relative">
        <span className="animate-pulse mr-2">🔥</span> 
        LIMITED TIME OFFER: GET FREE DIET CONSULTATION + 1 PERSONAL TRAINING SESSION ON PREMIUM PLAN!
      </div>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/5 py-3 mt-0' : 'bg-transparent py-4 md:py-6 mt-[36px] md:mt-[40px]'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 md:px-12 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2 group relative z-50">
          <Dumbbell className="w-6 h-6 md:w-8 md:h-8 text-[#FF6B00] transition-transform duration-500 group-hover:rotate-45" />
          <span className="font-bebas text-xl md:text-2xl tracking-wider text-white">
            THE FITNESS <span className="text-[#FF6B00]">WARRIORS</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-wider relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF6B00] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a
             href="#contact"
             className="px-6 py-2 bg-white text-black font-semibold font-bebas tracking-wide flex items-center gap-2 hover:bg-[#FF6B00] hover:text-white transition-all duration-300 transform hover:scale-105"
          >
            FREE TRIAL
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden relative z-50 text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-[#0A0A0A]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 z-40 md:hidden"
          >
            {navLinks.map((link) => (
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-bebas text-3xl text-white hover:text-[#FF6B00] transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               href="#contact"
               onClick={() => setIsMobileMenuOpen(false)}
               className="mt-6 px-8 py-3 bg-[#FF6B00] text-white font-bebas text-xl tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              BOOK FREE TRIAL
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
    </>
  );
}

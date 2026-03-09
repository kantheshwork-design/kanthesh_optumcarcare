'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-gray-200/20 border border-white/20 rounded-full px-6 py-3' 
            : 'bg-transparent px-0 py-0'
        }`}>
          <div className="flex-shrink-0">
            <a href="#" className="flex flex-col items-start leading-none group">
              <div className="text-3xl font-black tracking-tighter flex items-center">
                <span className="text-yellow-500">OPT</span>
                <span className={isScrolled ? 'text-gray-900' : 'text-white'}>UM</span>
              </div>
              <span className={`text-[0.65rem] font-bold tracking-[0.3em] mt-1 ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                CAR CARE
              </span>
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className={`flex items-baseline space-x-1 ${isScrolled ? 'bg-gray-100/50 rounded-full p-1' : ''}`}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-all duration-300 px-4 py-2 rounded-full hover:text-yellow-500 ${
                    isScrolled ? 'text-gray-600 hover:bg-white shadow-sm' : 'text-gray-200 hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#booking"
              className="bg-yellow-500 text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-yellow-400 transition-all duration-300 shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/40 hover:-translate-y-0.5"
            >
              Book Appointment
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-full transition-colors ${isScrolled ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 bg-white/95 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-base font-medium text-gray-900 rounded-2xl hover:bg-yellow-50 hover:text-yellow-600 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-2">
                <a
                  href="#booking"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center bg-yellow-500 text-black px-6 py-4 rounded-2xl text-base font-bold hover:bg-yellow-400 transition-colors shadow-lg shadow-yellow-500/20"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

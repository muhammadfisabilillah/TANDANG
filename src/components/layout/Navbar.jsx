import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bg-main/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
          <span className="text-2xl font-bold font-heading text-dark tracking-tight">
            TANDANG
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-primary mt-1"></span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo('tentang')} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer">Tentang</button>
          <button onClick={() => scrollTo('fitur')} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer">Fitur</button>
          <button onClick={() => scrollTo('dashboard')} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer">Dashboard</button>
          <button onClick={() => scrollTo('kontak')} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer">Kontak</button>
          <Button onClick={() => scrollTo('dashboard')} size="sm">Coba Demo</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-dark cursor-pointer p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg py-4 px-4 flex flex-col gap-4">
          <button onClick={() => scrollTo('tentang')} className="text-left py-2 text-gray-600 hover:text-primary font-medium">Tentang</button>
          <button onClick={() => scrollTo('fitur')} className="text-left py-2 text-gray-600 hover:text-primary font-medium">Fitur</button>
          <button onClick={() => scrollTo('dashboard')} className="text-left py-2 text-gray-600 hover:text-primary font-medium">Dashboard</button>
          <button onClick={() => scrollTo('kontak')} className="text-left py-2 text-gray-600 hover:text-primary font-medium">Kontak</button>
          <Button onClick={() => scrollTo('dashboard')} className="w-full">Coba Demo</Button>
        </div>
      )}
    </nav>
  );
}

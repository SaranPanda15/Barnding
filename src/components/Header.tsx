'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // No scroll effect or state needed - header remains transparent at all times

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-transparent bg-white py-4 sticky top-0 z-50 border border-2 rounded-sm">
      <div className="container-custom flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="#home" className="text-primary font-primary font-bold text-2xl flex items-center">
            <div className="relative w-10 h-10 mr-2">
              {/* Imported Logo */}
              <Image 
                src="/images/logos/logo.svg" 
                alt="BrandMaster Logo" 
                width={40} 
                height={40} 
                priority
              />
            </div>
          
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 font-secondary">
          <Link href="#about" className="text-primary hover:text-secondary transition-colors font-bold">
            About Us
          </Link>
          <Link href="#services" className="text-primary hover:text-secondary transition-colors font-bold">
            Services
          </Link>
          <Link href="#guidelines" className="text-primary hover:text-secondary transition-colors font-bold">
            Guidelines
          </Link>
          <Link href="#contact" className="text-primary hover:text-secondary transition-colors font-bold">
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-primary focus:outline-none" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 border border-gray-200 mt-2 shadow-lg rounded-md">
          <div className="container-custom py-4 flex flex-col space-y-4 font-secondary">
            <Link 
              href="#about" 
              className="text-primary hover:text-secondary transition-colors font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link 
              href="#services" 
              className="text-primary hover:text-secondary transition-colors font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              href="#guidelines" 
              className="text-primary hover:text-secondary transition-colors font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              Guidelines
            </Link>
            <Link 
              href="#contact" 
              className="text-primary hover:text-secondary transition-colors font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
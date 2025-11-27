
import React, { useState } from 'react';
import type { Language } from '../types';

interface HeaderProps {
  lang: Language;
  toggleLang: () => void;
  content: {
    home: string;
    about: string;
    courses: string;
    pricing: string;
    testimonials: string;
    contact: string;
    langToggle: string;
  };
}

const Header: React.FC<HeaderProps> = ({ lang, toggleLang, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#home', text: content.home },
    { href: '#about', text: content.about },
    { href: '#courses', text: content.courses },
    { href: '#pricing', text: content.pricing },
    { href: '#testimonials', text: content.testimonials },
    { href: '#contact', text: content.contact },
  ];

  return (
    <header className="bg-secondary/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#home" className="text-2xl font-bold text-primary">
              Auto-École Cité
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ltr:ml-10 rtl:mr-10 flex items-baseline ltr:space-x-4 rtl:space-x-reverse">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:bg-lightBlue hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
             <button
              onClick={toggleLang}
              className="bg-accent text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-orange-700 transition-colors"
            >
              {content.langToggle}
            </button>
          </div>
          <div className="ltr:-mr-2 rtl:-ml-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-primary inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-600 hover:bg-lightBlue hover:text-primary block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300"
              >
                {link.text}
              </a>
            ))}
            <button
              onClick={() => { toggleLang(); setIsOpen(false); }}
              className="bg-accent text-white w-full text-left mt-2 block px-3 py-2 rounded-md text-base font-medium"
            >
              {content.langToggle}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

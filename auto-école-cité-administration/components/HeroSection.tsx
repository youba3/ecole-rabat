
import React from 'react';
import type { Language } from '../types';

interface HeroSectionProps {
  lang: Language;
  content: {
    title: string;
    subtitle: string;
    cta: string;
  };
}

const HeroSection: React.FC<HeroSectionProps> = ({ lang, content }) => {
  return (
    <section id="home" className="relative bg-cover bg-center text-white" style={{ backgroundImage: "url('https://picsum.photos/seed/drivingschool/1920/1080')" }}>
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
          <h1 className={`text-4xl md:text-6xl font-bold mb-4 leading-tight ${lang === 'ar' ? 'font-arabic' : ''}`}>{content.title}</h1>
          <p className="text-lg md:text-xl max-w-2xl mb-8 text-gray-200">{content.subtitle}</p>
          <a
            href="#courses"
            className="bg-accent text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-orange-700 transition-transform transform hover:scale-105 duration-300 shadow-lg"
          >
            {content.cta}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

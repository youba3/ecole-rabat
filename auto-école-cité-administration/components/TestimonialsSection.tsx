
import React from 'react';
import type { Language, Testimonial } from '../types';

interface TestimonialsProps {
  lang: Language;
  content: {
    title: string;
    subtitle:string;
    reviews: Testimonial[];
  };
}

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const TestimonialCard: React.FC<{ review: Testimonial }> = ({ review }) => (
  <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col">
    <div className="flex items-center mb-4">
      {[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < review.rating} />)}
    </div>
    <p className="text-gray-600 italic mb-4 flex-grow">"{review.feedback}"</p>
    <p className="font-bold text-primary text-right">- {review.name}</p>
  </div>
);

const TestimonialsSection: React.FC<TestimonialsProps> = ({ lang, content }) => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">{content.title}</h2>
          <p className="text-lg text-gray-600 mt-2">{content.subtitle}</p>
          <div className="w-24 h-1 bg-accent mx-auto mt-4"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.reviews.map((review, index) => (
            <TestimonialCard key={index} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

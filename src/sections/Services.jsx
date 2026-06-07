import React from 'react';
import services from '../data/services';
import ServiceCard from '../components/ServiceCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * Services Section
 * A grid of professional offerings featuring glassmorphism cards and scroll animations.
 */
const Services = () => {
  const { elementRef, isVisible } = useScrollAnimation();

  // Adding a 4th "Custom Package" card as an optional MVP feature
  const allServices = [
    ...services,
    {
      id: 's4',
      icon: 'Settings',
      title: 'Custom Package',
      description: 'Looking for a specific combination of services tailored to your brand’s unique needs? We design bespoke production packages that scale with your vision.',
      ctaLabel: "Let's Talk →",
      ctaHref: '#contact'
    }
  ];

  return (
    <section
      id="services"
      ref={elementRef}
      className="py-24 px-6 bg-brand-surface relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className={`text-xs tracking-[0.3em] uppercase text-brand-gold font-body font-medium transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Expertise
          </span>
          <h2 className={`text-5xl md:text-7xl font-display font-semibold text-brand-text mt-4 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            What I Offer
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((service, index) => (
            <div
              key={service.id}
              className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

import React from 'react';
import * as LucideIcons from 'lucide-react';

/**
 * ServiceCard Component
 * Glassmorphism card representing a professional service.
 *
 * @param {Object} props
 * @param {string} props.icon - Name of the Lucide icon to render.
 * @param {string} props.title - Title of the service.
 * @param {string} props.description - Description of the service.
 * @param {string} [props.ctaLabel] - Optional CTA text (e.g., "Let's Talk →").
 * @param {string} [props.ctaHref] - Optional CTA link.
 */
const ServiceCard = ({ icon, title, description, ctaLabel, ctaHref }) => {
  const IconComponent = LucideIcons[icon];

  return (
    <div className="group relative backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 transition-all duration-300 hover:border-b-2 hover:border-brand-gold">
      {/* Icon Container */}
      <div className="bg-brand-gold/10 rounded-lg p-2 w-fit mb-6 text-brand-gold group-hover:scale-110 transition-transform duration-300">
        {IconComponent ? <IconComponent size={32} /> : <span>Icon Not Found</span>}
      </div>

      {/* Text Content */}
      <h3 className="text-2xl font-display font-semibold text-brand-text mb-4">
        {title}
      </h3>
      <p className="text-brand-muted font-body leading-relaxed mb-8">
        {description}
      </p>

      {/* Optional CTA */}
      {ctaLabel && (
        <a
          href={ctaHref || '#contact'}
          className="text-brand-gold text-sm font-body font-medium hover:underline transition-all"
        >
          {ctaLabel}
        </a>
      )}
    </div>
  );
};

export default ServiceCard;

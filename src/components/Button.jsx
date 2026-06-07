import React from 'react';

/**
 * Button Component
 * Reusable button with support for primary and ghost variants.
 *
 * @param {Object} props
 * @param {string} props.children - The text or element to render inside the button.
 * @param {string} props.variant - The visual style of the button ('primary' | 'ghost').
 * @param {string} props.href - The destination URL or section ID for the button link.
 * @param {string} [props.className] - Additional CSS classes.
 */
const Button = ({ children, variant = 'primary', href = '#', className = '' }) => {
  const baseStyles = 'px-8 py-4 rounded-full font-body font-medium transition-all duration-300 text-center inline-block';

  const variants = {
    primary: 'bg-brand-gold text-brand-black hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] hover:scale-105',
    ghost: 'bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold/10',
  };

  return (
    <a
      href={href}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
};

export default Button;

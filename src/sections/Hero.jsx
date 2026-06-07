import React from 'react';
import Button from '../components/Button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * Hero Section
 * The cinematic entrance of the portfolio featuring a full-screen background video,
 * a dark overlay for text contrast, and a centered content area.
 */
const Hero = () => {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section id="hero" className="relative min-h-[100svh] w-full overflow-hidden pt-16 md:pt-0">
      {/* Background Video Layer */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero-fallback.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-reel.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay for Contrast */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Foreground Content Wrapper */}
      <div
        ref={elementRef}
        className="relative z-10 flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-6 py-16 text-center md:py-0"
      >
        <span
          className={`text-xs tracking-[0.3em] uppercase text-brand-gold font-body font-medium mb-4 md:mb-6 transition-all ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0'}`}
          style={{ animationDelay: '0ms' }}
        >
          Available for projects worldwide
        </span>

        <h1
          className={`text-4xl sm:text-5xl md:text-8xl font-display font-semibold leading-[0.95] text-brand-text max-w-5xl transition-all ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0'}`}
          style={{ animationDelay: '150ms' }}
        >
          We Don't Shoot Moments.<br />
          We Architect Stories.
        </h1>

        <p
          className={`text-brand-muted font-body text-base md:text-lg max-w-xl mx-auto mt-5 md:mt-6 mb-8 md:mb-10 transition-all ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0'}`}
          style={{ animationDelay: '300ms' }}
        >
          Crafting high-end cinematic experiences for global brands and creators who demand visual excellence.
        </p>

        <div
          className={`flex flex-col sm:flex-row gap-4 transition-all ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0'}`}
          style={{ animationDelay: '450ms' }}
        >
          <Button variant="primary" href="#contact">
            Book a Shoot
          </Button>
          <Button variant="ghost" href="#portfolio">
            View Reel ↓
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

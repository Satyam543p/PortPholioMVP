import React, { useState } from 'react';
import portfolioItems from '../data/portfolioItems';
import PortfolioCard from '../components/PortfolioCard';
import VideoModal from '../components/VideoModal';

/**
 * Portfolio Section
 * A masonry grid showcase of selected work with a category filter.
 */
const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [modalState, setModalState] = useState({ isOpen: false, embedUrl: '' });

  // Derive unique categories from portfolio data
  const categories = ['All', ...new Set(portfolioItems.map(item => item.category))];

  const openVideo = (url) => {
    setModalState({ isOpen: true, embedUrl: url });
  };

  const closeVideo = () => {
    setModalState({ isOpen: false, embedUrl: '' });
  };

  const filteredItems = activeFilter === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 px-6 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header Block */}
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-brand-gold font-body font-medium">
            Selected Work
          </span>
          <div className="w-12 h-px bg-brand-gold mx-auto my-4" />
          <h2 className="text-5xl md:text-7xl font-display font-semibold text-brand-text">
            The Reel
          </h2>
        </div>

        {/* Filter Row */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`relative py-2 text-sm font-body transition-colors duration-300 ${
                activeFilter === category ? 'text-brand-gold' : 'text-brand-muted hover:text-brand-text'
              }`}
            >
              {category}
              {activeFilter === category && (
                <span className="absolute bottom-0 left-0 w-full h-px bg-brand-gold animate-in fade-in slide-in-from-left-2 duration-300" />
              )}
            </button>
          ))}
        </div>

        {/* Masonry Grid Layout */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="break-inside-avoid mb-4"
            >
              <PortfolioCard
                {...item}
                onClick={openVideo}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={modalState.isOpen}
        embedUrl={modalState.embedUrl}
        onClose={closeVideo}
      />
    </section>
  );
};

export default Portfolio;

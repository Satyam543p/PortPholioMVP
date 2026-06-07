import React from 'react';
import { Play } from 'lucide-react';

/**
 * PortfolioCard Component
 * Renders an individual portfolio item. Supports image and video types.
 *
 * @param {Object} props
 * @param {'image'|'video'} props.type - The content type.
 * @param {string} props.src - The source URL (embed for video, image for image).
 * @param {string} props.thumbnail - The thumbnail image URL.
 * @param {string} props.title - The title of the work.
 * @param {string} props.category - The category of the work.
 * @param {string} props.aspectRatio - CSS padding-bottom for masonry height variance.
 * @param {Function} props.onClick - Callback function when a video card is clicked.
 */
const PortfolioCard = ({ type, src, thumbnail, title, category, aspectRatio, onClick }) => {
  return (
    <div
      className="group relative overflow-hidden rounded-xl cursor-pointer hover:scale-[1.02] transition-transform duration-500"
      style={{ paddingBottom: aspectRatio }}
    >
      {/* Content Layer */}
      <div className="absolute inset-0 w-full h-full">
        {type === 'image' ? (
          <>
            <img
              src={src}
              alt={title}
              className="w-full h-full object-cover"
            />
            {/* Hover Overlay for Images */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <p className="text-brand-gold text-xs tracking-widest uppercase font-body mb-1">{category}</p>
              <h3 className="text-brand-text font-display text-xl font-semibold">{title}</h3>
            </div>
          </>
        ) : (
          <>
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover"
            />
            {/* Play Icon Overlay for Videos */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-4 rounded-full bg-black/40 backdrop-blur-sm group-hover:bg-black/20 transition-all duration-300">
                <Play size={48} className="text-white opacity-80 fill-current" />
              </div>
            </div>
            {/* Hover Overlay for Videos */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <p className="text-brand-gold text-xs tracking-widest uppercase font-body mb-1">{category}</p>
              <h3 className="text-brand-text font-display text-xl font-semibold">{title}</h3>
            </div>
          </>
        )}
      </div>

      {/* Click handler for videos */}
      {type === 'video' && (
        <div
          className="absolute inset-0 z-10"
          onClick={() => onClick(src)}
        />
      )}
    </div>
  );
};

export default PortfolioCard;

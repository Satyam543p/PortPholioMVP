import React, { useEffect } from 'react';
import { X } from 'lucide-react';

/**
 * VideoModal Component
 * A full-screen overlay to display embedded videos.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether the modal is visible.
 * @param {string} props.embedUrl - The URL of the video to embed.
 * @param {Function} props.onClose - Callback to close the modal.
 */
const VideoModal = ({ isOpen, embedUrl, onClose }) => {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 text-brand-text hover:text-brand-gold transition-colors duration-200 z-50"
        aria-label="Close modal"
      >
        <X size={32} />
      </button>

      {/* Video Container */}
      <div
        className="relative w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the video
      >
        <iframe
          src={embedUrl}
          className="absolute inset-0 w-full h-full"
          title="Portfolio Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default VideoModal;

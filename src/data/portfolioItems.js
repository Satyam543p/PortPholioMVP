/**
 * Portfolio item data for the masonry grid.
 * @typedef {Object} PortfolioItem
 * @property {string} id - Unique identifier
 * @property {'video'|'image'} type - Content type
 * @property {string} src - Embed URL (video) or full image URL (image)
 * @property {string} thumbnail - Thumbnail image URL
 * @property {string} title - Display title
 * @property {string} category - Category for filtering
 * @property {string} aspectRatio - CSS padding-bottom for masonry height variance
 */

/** @type {PortfolioItem[]} */
const portfolioItems = [
  {
    id: 'p1',
    type: 'video',
    src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://picsum.photos/seed/cinema1/800/450',
    title: 'Brand Film — Meridian Hotels',
    category: 'Cinematography',
    aspectRatio: '56.25%',
  },
  {
    id: 'p2',
    type: 'image',
    src: 'https://picsum.photos/seed/drone1/800/1000',
    thumbnail: 'https://picsum.photos/seed/drone1/800/1000',
    title: 'Aerial — Santorini Coastline',
    category: 'Drone',
    aspectRatio: '125%',
  },
  {
    id: 'p3',
    type: 'video',
    src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://picsum.photos/seed/edit1/800/450',
    title: 'Product Launch — Aura Skincare',
    category: 'Editing',
    aspectRatio: '56.25%',
  },
  {
    id: 'p4',
    type: 'image',
    src: 'https://picsum.photos/seed/cinema2/800/600',
    thumbnail: 'https://picsum.photos/seed/cinema2/800/600',
    title: 'Documentary — The Silent Trade',
    category: 'Cinematography',
    aspectRatio: '75%',
  },
  {
    id: 'p5',
    type: 'video',
    src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://picsum.photos/seed/drone2/800/450',
    title: 'Resort Flyover — Maldives',
    category: 'Drone',
    aspectRatio: '56.25%',
  },
  {
    id: 'p6',
    type: 'image',
    src: 'https://picsum.photos/seed/edit2/800/1200',
    thumbnail: 'https://picsum.photos/seed/edit2/800/1200',
    title: 'Music Video — Echoes',
    category: 'Editing',
    aspectRatio: '125%',
  },
];

export default portfolioItems;

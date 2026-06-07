/**
 * Service card data for the Services section.
 * @typedef {Object} ServiceItem
 * @property {string} id - Unique identifier
 * @property {string} icon - Lucide icon component name
 * @property {string} title - Service title
 * @property {string} description - Service description (2–3 sentences)
 */

/** @type {ServiceItem[]} */
const services = [
  {
    id: 's1',
    icon: 'Clapperboard',
    title: 'Cinematography',
    description:
      'Narrative-driven commercial and brand video production that transforms your vision into a cinematic experience. From concept development to final delivery, every frame is crafted with intention and precision.',
  },
  {
    id: 's2',
    icon: 'Film',
    title: 'Video Editing',
    description:
      'Expert post-production including color grading, sound design, and motion graphics. Your raw footage is sculpted into a polished narrative that captivates audiences and elevates your brand.',
  },
  {
    id: 's3',
    icon: 'Plane',
    title: 'Drone Aerials',
    description:
      'FAA-licensed aerial cinematography for travel, real estate, and live events. Breathtaking perspectives captured with precision equipment and years of flight experience.',
  },
];

export default services;

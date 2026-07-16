import { FaHandSparkles, FaLeaf, FaGem, FaBolt, FaAward, FaShippingFast } from 'react-icons/fa';
import modernCraftsmanshipImg from '../assets/2.jpg';

export const brandFeatures = [
  {
    id: 1,
    icon: FaHandSparkles,
    title: 'Handmade',
    description: 'Each lamp is individually crafted by skilled artisans with decades of experience.',
  },
  {
    id: 2,
    icon: FaLeaf,
    title: 'Sustainable Materials',
    description: 'Responsibly sourced wood from certified sustainable forests.',
  },
  {
    id: 3,
    icon: FaGem,
    title: 'Elegant Design',
    description: 'Timeless aesthetics that complement any interior style.',
  },
  {
    id: 4,
    icon: FaBolt,
    title: 'Energy Efficient',
    description: 'Premium LED lighting with warm, ambient glow and low energy consumption.',
  },
  {
    id: 5,
    icon: FaAward,
    title: 'Premium Quality',
    description: 'Rigorous quality control ensures every piece meets our exacting standards.',
  },
  {
    id: 6,
    icon: FaShippingFast,
    title: 'Fast Delivery',
    description: 'Carefully packaged and delivered to your doorstep within 3-5 business days.',
  },
];

export const aboutValues = [
  {
    title: 'Handcrafted Excellence',
    description:
      'Every Lumora lamp begins as a vision and ends as a masterpiece. Our artisans spend hours shaping, sanding, and finishing each piece by hand.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
  },
  {
    title: 'Sustainable Wood',
    description:
      'We partner with certified suppliers to ensure our wood comes from responsibly managed forests, preserving nature for future generations.',
    image: '/sustainable%20woods.jpg',
  },
  {
    title: 'Premium Materials',
    description:
      'From solid walnut and oak to premium LED components, we never compromise on the materials that define true luxury.',
    image: '/premium-material.jpg',
  },
  {
    title: 'Modern Craftsmanship',
    description:
      'Blending traditional woodworking techniques with contemporary design principles to create lamps that feel both timeless and fresh.',
    image: modernCraftsmanshipImg,
  },
];

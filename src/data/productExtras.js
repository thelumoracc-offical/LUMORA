import lampImg from '../assets/lamp.jpg';
import moonImg from '../assets/moon.jpg';

const repeatImage = (src, count = 4) => Array.from({ length: count }, () => src);

const extras = {
  lamp: {
    rating: 4.9,
    reviewCount: 47,
    description:
      'The Lumora Lamp is a handcrafted wooden piece made to bring warm, ambient light into your space. ' +
      'Each lamp is shaped by hand, with natural wood grain that makes every unit slightly unique. ' +
      'It measures 14×8 inches — compact enough for a bedside table, desk, or shelf, yet striking as a décor accent. ' +
      'It runs on a gentle 5 watt bulb, giving a soft glow that is easy on the eyes and ideal for evening relaxation.',
    images: repeatImage(lampImg),    reviews: [
      {
        id: 1,
        name: 'Sarah Ahmed',
        rating: 5,
        date: '2025-11-12',
        comment: 'Absolutely stunning craftsmanship. The warm glow transforms our living room every evening.',
      },
      {
        id: 2,
        name: 'Omar Hassan',
        rating: 5,
        date: '2025-10-28',
        comment: 'Premium quality wood and the attention to detail is remarkable. Worth every rupee.',
      },
    ],
  },
  moon: {
    rating: 4.8,
    reviewCount: 32,
    description:
      'The Lumora Moon is an elegant moon-inspired light built around a flexible LED rope light, ' +
      'wrapped in handcrafted wooden form for a soft, diffused glow. ' +
      'Its 18×18 inch size makes it a calm focal point on a wall shelf, console, or bedside — ' +
      'perfect for bedrooms, living areas, or any corner that deserves a warm, lunar ambience.',
    images: repeatImage(moonImg),    reviews: [
      {
        id: 1,
        name: 'Fatima Khan',
        rating: 5,
        date: '2025-12-01',
        comment: 'The moon design is perfect for our minimalist home. Beautiful and functional.',
      },
      {
        id: 2,
        name: 'Ali Raza',
        rating: 4,
        date: '2025-11-05',
        comment: 'Elegant lamp with excellent build quality. Delivery was fast too.',
      },
    ],
  },
};

export const enrichProduct = (apiProduct) => {
  const slugKey = (apiProduct.slug || apiProduct.id || '').toLowerCase();
  const extra = extras[slugKey] || {};
  const defaultImage = slugKey === 'moon' ? moonImg : lampImg;
  const fallbackImage = extra.images?.[0] || defaultImage;
  const images =
    extra.images?.length > 0
      ? extra.images
      : fallbackImage
        ? repeatImage(fallbackImage)
        : [];  return {
    id: apiProduct.id,
    title: apiProduct.name,
    slug: apiProduct.slug,
    price: apiProduct.price,
    stock: apiProduct.stock,
    shortDescription: apiProduct.shortDescription || extra.description?.slice(0, 80) || '',
    description: extra.description || apiProduct.shortDescription || '',
    category: apiProduct.category || 'General',
    rating: extra.rating || 4.5,
    reviewCount: extra.reviewCount || 0,
    images: images.length > 0 ? images : [fallbackImage],
    imageUrl: images[0] || fallbackImage,
    specifications: extra.specifications || {},
    reviews: extra.reviews || [],
  };
};

export const categories = ['All', 'Ambient', 'Scandinavian', 'Table', 'Floor'];

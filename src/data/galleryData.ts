import { CAFE_IMAGES } from './cafeData';

export type GalleryCategory = 'All' | 'Interiors' | 'Drinks' | 'Food' | 'Paw-Friendly';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  alt: string;
  aspectClass: string;
  note: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Interiors',
  'Drinks',
  'Food',
  'Paw-Friendly',
];

export const GALLERY_CONCEPT_DISCLAIMER =
  'All images displayed in this gallery are illustrative concept visuals created for this independent website demonstration — not actual photographs of Cup eBong Cafe or its dishes. Visit @cupebong on Instagram for real photography from the cafe.';

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-interior-light',
    src: CAFE_IMAGES.heroInterior,
    title: 'Afternoon Light & Cane Chairs',
    category: 'Interiors',
    caption:
      'Editorial mood study pairing deep forest tones, louvered timber shutters, and relaxed cafe seating.',
    alt: 'Illustrative concept visual of an independent Kolkata cafe interior with deep forest green walls, wooden louvered shutters, cane chairs, brass lamps, and morning light',
    aspectClass: 'aspect-[16/10]',
    note: 'Illustrative concept visual',
  },
  {
    id: 'gal-adda-corner',
    src: CAFE_IMAGES.addaCorner,
    title: 'The Reading & Adda Corner',
    category: 'Interiors',
    caption:
      'Mood study depicting two ceramic cups, a paperback, and leafy afternoon shadows across warm plaster.',
    alt: 'Illustrative concept visual of a quiet cafe corner with a guest reading a book in a woven cane armchair beside two stoneware tea cups',
    aspectClass: 'aspect-[3/4]',
    note: 'Illustrative concept visual',
  },
  {
    id: 'gal-coffee-tea',
    src: CAFE_IMAGES.coffeeTeaCraft,
    title: 'Stoneware Latte & First-Flush Steep',
    category: 'Drinks',
    caption:
      'Visual concept pairing textured espresso coffee beside golden loose-leaf tea on weathered wood.',
    alt: 'Illustrative concept visual of a speckled stoneware cup with latte art beside a glass teapot of golden Darjeeling tea on a dark wooden table',
    aspectClass: 'aspect-[4/3]',
    note: 'Illustrative concept visual',
  },
  {
    id: 'gal-darjeeling-momos',
    src: CAFE_IMAGES.darjeelingFood,
    title: 'Steamed Bamboo Basket',
    category: 'Food',
    caption:
      'Editorial food concept showcasing Darjeeling-inspired steamed momos with roasted tomato and sesame chutney.',
    alt: 'Illustrative concept visual of hand-pleated steamed momos inside a natural bamboo steamer beside a stoneware bowl of tomato sesame chutney',
    aspectClass: 'aspect-[4/3]',
    note: 'Illustrative concept visual',
  },
  {
    id: 'gal-paw-companion',
    src: CAFE_IMAGES.pawFriendly,
    title: 'Happy Paws by the Window',
    category: 'Paw-Friendly',
    caption:
      'Editorial concept study illustrating relaxed pet-friendly cafe warmth alongside potted greenery.',
    alt: 'Illustrative concept visual of a calm golden retriever resting on terracotta and patterned cafe tiles beside a wooden table and indoor ferns',
    aspectClass: 'aspect-[4/3]',
    note: 'Illustrative concept visual',
  },
  {
    id: 'gal-morning-table',
    src: CAFE_IMAGES.breakfastSpread,
    title: 'Slow Morning Spread',
    category: 'Food',
    caption:
      'Editorial food concept featuring toasted country sourdough, flaky butter pastry, and a flat white.',
    alt: 'Illustrative concept visual of a cafe breakfast table with toasted sourdough, poached egg, butter croissant, and flat white coffee',
    aspectClass: 'aspect-[4/3]',
    note: 'Illustrative concept visual',
  },
];

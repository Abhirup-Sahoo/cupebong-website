export type RoutePath =
  | '/'
  | '/menu'
  | '/our-story'
  | '/paw-friendly'
  | '/gallery'
  | '/contact';

export interface NavItem {
  label: string;
  path: RoutePath;
}

export interface RouteSeo {
  title: string;
  description: string;
}

export const CAFE_INFO = {
  brandName: 'Cup eBong Cafe',
  wordmark: 'Cup eBong',
  tagline: 'Coffee. Tea. Lots More.',
  secondaryMessage: 'Come as friends, leave as family.',
  addressLine1: '58 E, Ground Floor, beside Byloom,',
  addressLine2: 'Hindustan Park, Kolkata, West Bengal 700029, India',
  shortAddress: '58 E, Ground Floor, beside Byloom, Hindustan Park, Kolkata 700029',
  neighborhood: 'Hindustan Park, Kolkata',
  phoneDisplay: '+91 98743 66645',
  phoneHref: 'tel:+919874366645',
  whatsappHref:
    'https://wa.me/919874366645?text=Hello%20Cup%20eBong%20Cafe%2C%20I%20would%20like%20to%20enquire%20about%20visiting%20the%20cafe.',
  instagramHandle: '@cupebong',
  instagramHref: 'https://www.instagram.com/cupebong/',
  mapsDirectionsHref:
    'https://www.google.com/maps/search/?api=1&query=Cup+eBong+Cafe+58+E+Ground+Floor+beside+Byloom+Hindustan+Park+Kolkata+700029',
  hoursNote:
    'Unavailable until confirmed. Operating hours have not been verified — please call +91 98743 66645 or check @cupebong on Instagram before visiting.',
  demoNoticeShort:
    'Independent, unofficial website concept created for demonstration only.',
  demoNoticeFull:
    'Independent, unofficial website concept for Cup eBong Cafe. Not affiliated with, approved by, owned by, or endorsed by the business. Sample menu entries, descriptions, and illustrative photography are placeholders until verified directly with the cafe.',
} as const;

export const CAFE_IMAGES = {
  heroInterior: '/src/assets/images/hero_cafe_interior_1796965022608.jpg',
  coffeeTeaCraft: '/src/assets/images/coffee_tea_craft_1796965021912.jpg',
  darjeelingFood: '/src/assets/images/darjeeling_comfort_food_1796965022097.jpg',
  breakfastSpread: '/src/assets/images/cafe_breakfast_spread_1796965021275.jpg',
  pawFriendly: '/src/assets/images/paw_friendly_cafe_1796965023604.jpg',
  addaCorner: '/src/assets/images/adda_warm_corner_1796965198934.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Our Story', path: '/our-story' },
  { label: 'Paw-Friendly', path: '/paw-friendly' },
  { label: 'Gallery', path: '/gallery' },
];

export const ALL_ROUTES: NavItem[] = [
  ...NAV_ITEMS,
  { label: 'Contact', path: '/contact' },
];

export const ROUTE_SEO: Record<RoutePath, RouteSeo> = {
  '/': {
    title: 'Cup eBong Cafe — Coffee, Tea & Adda in Hindustan Park, Kolkata',
    description:
      'Discover Cup eBong Cafe in Hindustan Park, Kolkata — an independent website concept celebrating coffee, tea, Darjeeling-inspired comfort food, Bengali adda, and paw-friendly warmth.',
  },
  '/menu': {
    title: 'Sample Menu — Cup eBong Cafe, Hindustan Park, Kolkata',
    description:
      'Explore illustrative menu categories for Cup eBong Cafe including Coffee & Beverages, Tea Collection, Breakfast, Starters, Main Course, and Desserts. Sample demo menu pending verification.',
  },
  '/our-story': {
    title: 'Our Story & Adda Culture — Cup eBong Cafe, Kolkata',
    description:
      'Experience the spirit of Bengali adda, slow conversations, Darjeeling-inspired comfort plates, and warm neighborhood hospitality in Hindustan Park, Kolkata.',
  },
  '/paw-friendly': {
    title: 'Paw-Friendly Cafe Experience — Cup eBong Cafe, Kolkata',
    description:
      'Good food, great company, happy paws. Discover the welcoming pet-friendly cafe atmosphere at Cup eBong Cafe in Hindustan Park, Kolkata.',
  },
  '/gallery': {
    title: 'Gallery — Interiors, Food & Brews | Cup eBong Cafe',
    description:
      'Browse concept photography celebrating cafe interiors, pour-over coffee, Darjeeling tea, comforting plates, and pet-friendly warmth for Cup eBong Cafe.',
  },
  '/contact': {
    title: 'Visit & Contact — Cup eBong Cafe, Hindustan Park, Kolkata',
    description:
      'Find Cup eBong Cafe at 58 E, Ground Floor, beside Byloom, Hindustan Park, Kolkata 700029. Call +91 98743 66645, get Google Maps directions, or message on WhatsApp.',
  },
};

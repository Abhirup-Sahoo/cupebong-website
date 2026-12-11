import { CAFE_IMAGES } from './cafeData';

export type MenuCategoryId =
  | 'coffee-beverages'
  | 'tea-collection'
  | 'breakfast'
  | 'starters'
  | 'main-course'
  | 'desserts';

export type DietaryLabel =
  | 'Vegetarian (unverified sample)'
  | 'Contains egg (unverified sample)'
  | 'Non-vegetarian (unverified sample)'
  | 'Dietary info unverified';

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  subtitle: string;
  editorialNote: string;
  featuredImage: string;
  featuredAlt: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceDisplay: string;
  dietary: DietaryLabel;
  image?: string;
  imageAlt?: string;
  isDemoSample: true;
}

export const MENU_DEMO_DISCLAIMER =
  'Sample menu only — unverified demonstration content. Every dish name, description, dietary tag, and illustrative photograph below is a placeholder. Official offerings, availability, and prices must be confirmed directly with Cup eBong Cafe.';

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'coffee-beverages',
    title: 'Coffee & Beverages',
    subtitle: 'Sample category · Espresso & chilled brews',
    editorialNote:
      'Illustrative coffee bar sample entries demonstrating layout and editorial presentation until the official menu is confirmed.',
    featuredImage: CAFE_IMAGES.coffeeTeaCraft,
    featuredAlt:
      'Illustrative concept image of a stoneware latte cup beside a glass teapot of golden tea on a dark wooden table',
  },
  {
    id: 'tea-collection',
    title: 'Tea Collection',
    subtitle: 'Sample category · Leaf teas & infusions',
    editorialNote:
      'Illustrative tea selections inspired by Kolkata’s tea culture and Darjeeling leaf infusions, shown as unverified sample content.',
    featuredImage: CAFE_IMAGES.addaCorner,
    featuredAlt:
      'Illustrative concept image of two ceramic tea cups on a wooden table in a sunlit reading corner',
  },
  {
    id: 'breakfast',
    title: 'Breakfast',
    subtitle: 'Sample category · Morning plates & bakes',
    editorialNote:
      'Illustrative morning dishes demonstrating editorial menu structure pending confirmation of official offerings.',
    featuredImage: CAFE_IMAGES.breakfastSpread,
    featuredAlt:
      'Illustrative concept image of toasted sourdough with poached egg, croissant, and flat white on a wooden table',
  },
  {
    id: 'starters',
    title: 'Starters',
    subtitle: 'Sample category · Darjeeling-inspired small plates',
    editorialNote:
      'Illustrative shareable plates shown as sample placeholders until official starters are verified.',
    featuredImage: CAFE_IMAGES.darjeelingFood,
    featuredAlt:
      'Illustrative concept image of steamed pleated momos in a woven bamboo steamer with tomato sesame chutney',
  },
  {
    id: 'main-course',
    title: 'Main Course',
    subtitle: 'Sample category · Bowls & cafe mains',
    editorialNote:
      'Illustrative main course entries shown for demonstration only until official cafe dishes are confirmed.',
    featuredImage: CAFE_IMAGES.darjeelingFood,
    featuredAlt:
      'Illustrative concept image of comforting hillside-inspired food served on warm linen',
  },
  {
    id: 'desserts',
    title: 'Desserts',
    subtitle: 'Sample category · Bakery & sweet finishes',
    editorialNote:
      'Illustrative dessert placeholders shown to demonstrate category styling until official desserts are confirmed.',
    featuredImage: CAFE_IMAGES.breakfastSpread,
    featuredAlt:
      'Illustrative concept image of flaky pastry served alongside coffee on stoneware',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Coffee & Beverages
  {
    id: 'coffee-flat-white',
    category: 'coffee-beverages',
    name: 'Velvet Flat White',
    description:
      'Sample description: double espresso folded with lightly textured milk in stoneware. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    image: CAFE_IMAGES.coffeeTeaCraft,
    imageAlt: 'Illustrative concept image of a textured flat white coffee in stoneware',
    isDemoSample: true,
  },
  {
    id: 'coffee-pour-over',
    category: 'coffee-beverages',
    name: 'Single-Origin Manual Pour-Over',
    description:
      'Sample description: hand-brewed filter coffee highlighting balanced roast notes. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },
  {
    id: 'coffee-iced-jaggery',
    category: 'coffee-beverages',
    name: 'Iced Espresso with Palm Jaggery Note',
    description:
      'Sample description: chilled espresso layered over ice with a subtle sweet finish. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },
  {
    id: 'coffee-cappuccino',
    category: 'coffee-beverages',
    name: 'Classic Cappuccino',
    description:
      'Sample description: espresso topped with silky steamed milk. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },

  // Tea Collection
  {
    id: 'tea-darjeeling-first-flush',
    category: 'tea-collection',
    name: 'Darjeeling First Flush Pot',
    description:
      'Sample description: delicate whole-leaf infusion steeped in glass for floral aroma. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    image: CAFE_IMAGES.coffeeTeaCraft,
    imageAlt: 'Illustrative concept image of a glass teapot filled with golden leaf tea',
    isDemoSample: true,
  },
  {
    id: 'tea-darjeeling-second-flush',
    category: 'tea-collection',
    name: 'Muscatel Second Flush Brew',
    description:
      'Sample description: amber whole-leaf infusion with soft fruity undertones. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },
  {
    id: 'tea-spiced-chai',
    category: 'tea-collection',
    name: 'Kolkata Adda Spiced Chai',
    description:
      'Sample description: Assam leaf simmered with crushed cardamom and fresh ginger. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },
  {
    id: 'tea-hibiscus-iced',
    category: 'tea-collection',
    name: 'Chilled Citrus & Herbal Steep',
    description:
      'Sample description: crisp cold-steeped botanical tea served over ice. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },

  // Breakfast
  {
    id: 'breakfast-sourdough-eggs',
    category: 'breakfast',
    name: 'Poached Eggs on Country Sourdough',
    description:
      'Sample description: toasted sourdough with whipped butter, soft-poached eggs, and herbs. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Contains egg (unverified sample)',
    image: CAFE_IMAGES.breakfastSpread,
    imageAlt: 'Illustrative concept image of toasted sourdough topped with a poached egg',
    isDemoSample: true,
  },
  {
    id: 'breakfast-butter-croissant',
    category: 'breakfast',
    name: 'Warm Flaky Croissant & Preserve',
    description:
      'Sample description: golden pastry served warm beside butter and fruit preserve. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },
  {
    id: 'breakfast-mushroom-toast',
    category: 'breakfast',
    name: 'Herb-Roasted Mushroom Toast',
    description:
      'Sample description: sautéed mushrooms folded with thyme over grilled bread. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },

  // Starters
  {
    id: 'starters-darjeeling-momo',
    category: 'starters',
    name: 'Darjeeling-Style Steamed Momos',
    description:
      'Sample description: hand-pleated steamed dumplings with roasted tomato and sesame chutney. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Dietary info unverified',
    image: CAFE_IMAGES.darjeelingFood,
    imageAlt: 'Illustrative concept image of steamed momos in a woven bamboo steamer',
    isDemoSample: true,
  },
  {
    id: 'starters-pan-seared-kothey',
    category: 'starters',
    name: 'Crisp Pan-Seared Kothey Dumplings',
    description:
      'Sample description: pan-seared dumplings paired with chilli garlic dip and herbs. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Dietary info unverified',
    isDemoSample: true,
  },
  {
    id: 'starters-spiced-potato',
    category: 'starters',
    name: 'Hillside Roasted Potato & Herb Bowl',
    description:
      'Sample description: crisp skin-on potatoes tossed with toasted spices and lime. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },

  // Main Course
  {
    id: 'main-thukpa-bowl',
    category: 'main-course',
    name: 'Comforting Darjeeling Thukpa Bowl',
    description:
      'Sample description: aromatic noodle broth layered with seasonal vegetables and scallions. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Dietary info unverified',
    image: CAFE_IMAGES.darjeelingFood,
    imageAlt: 'Illustrative concept image of hillside-inspired comfort food on stoneware',
    isDemoSample: true,
  },
  {
    id: 'main-cafe-roast-plate',
    category: 'main-course',
    name: 'Herb-Glazed Grilled Chicken & Greens',
    description:
      'Sample description: pan-roasted chicken served with garlic mash and charred vegetables. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Non-vegetarian (unverified sample)',
    isDemoSample: true,
  },
  {
    id: 'main-creamy-pesto',
    category: 'main-course',
    name: 'Fresh Basil & Pine Nut Pasta',
    description:
      'Sample description: pasta tossed in green basil emulsion and cracked black pepper. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Vegetarian (unverified sample)',
    isDemoSample: true,
  },

  // Desserts
  {
    id: 'desserts-espresso-tiramisu',
    category: 'desserts',
    name: 'House Espresso Tiramisu',
    description:
      'Sample description: coffee-soaked sponge layered with whipped mascarpone and cocoa. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Dietary info unverified',
    image: CAFE_IMAGES.breakfastSpread,
    imageAlt: 'Illustrative concept image of bakery pastry plated on matte stoneware',
    isDemoSample: true,
  },
  {
    id: 'desserts-warm-brownie',
    category: 'desserts',
    name: 'Dark Chocolate Walnut Bake',
    description:
      'Sample description: fudgy chocolate square baked with toasted walnuts. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Dietary info unverified',
    isDemoSample: true,
  },
  {
    id: 'desserts-spiced-teacake',
    category: 'desserts',
    name: 'Cardamom & Almond Tea Cake',
    description:
      'Sample description: soft-crumb butter loaf lightly perfumed with green cardamom. Unverified placeholder entry.',
    priceDisplay: 'Price unavailable — verify in cafe',
    dietary: 'Dietary info unverified',
    isDemoSample: true,
  },
];

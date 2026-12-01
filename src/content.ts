export type ImageAsset = {
  filename: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type MenuItem = {
  name: string;
  price: number;
};

export type MenuCategory = {
  id: string;
  index: string;
  name: string;
  kicker: string;
  note: string;
  items: MenuItem[];
  placeholder?: string;
  images: ImageAsset[];
};

export type ExperienceBlockData = {
  index: string;
  label: string;
  title: string;
  copy: string;
  image: ImageAsset;
  variant: "full" | "split" | "offset";
};

const original = (
  filename: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
): ImageAsset => ({
  filename,
  src: `/assets/originals/${encodeURIComponent(filename)}`,
  width,
  height,
  alt,
  caption,
});

export const site = {
  name: "ATIL CIRCLE",
  title: "ATIL CIRCLE | Café and Dining",
  description:
    "ATIL CIRCLE is a café and dining destination in Sholinganallur, Chennai, for coffee, food, desserts and smoothies. Explore the menu and find your circle.",
  siteUrl: (
    import.meta.env.VITE_SITE_URL || "https://atilcircle.example"
  ).replace(/\/+$/, ""),
};

export const nav: NavItem[] = [
  { label: "Home", href: "#top" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const assets = {
  facade: original(
    "Atil Circle Café Facade.png",
    1448,
    1086,
    "The ATIL CIRCLE café facade, with the illuminated wordmark above arched glass doors, dark planters and a sunlit terrace.",
    "The storefront, in the afternoon light.",
  ),
  springRolls: original(
    "Crispy Vegetable Spring Rolls with Chili Dip.png",
    1485,
    1059,
    "Crispy vegetable spring rolls on a white platter, with a bowl of dark chilli dipping sauce and scattered spring onion.",
    "Crispy vegetable spring rolls.",
  ),
  menuPoster: original(
    "Earthy Minimalist Cafe Menu Poster.png",
    1086,
    1448,
    "The ATIL CIRCLE printed menu poster, listing specials, smoothies and refreshers with prices.",
    "The printed menu card.",
  ),
  dumplings: original(
    "Glossy Dumplings in Bamboo Steamer.png",
    1485,
    1059,
    "Glossy steamed dumplings in a bamboo steamer lined with a green leaf, with a bowl of orange dipping sauce.",
    "Dumplings in a bamboo steamer.",
  ),
  pancakes: original(
    "Golden Pancake Stack with Caramelized Bananas.png",
    1087,
    1446,
    "A tall stack of golden pancakes with caramelised banana, dark chocolate pieces, maple syrup and icing sugar.",
    "Pancakes with caramelised banana.",
  ),
  pizza: original(
    "Gourmet Roasted Vegetable Pizza.png",
    1085,
    1450,
    "A pizza topped with melted cheese, sliced vegetables, peppers, red onion and herbs on a dark metal plate.",
    "A pizza from the kitchen.",
  ),
  goldenNiches: original(
    "Modern Café Interior with Golden Niches.png",
    1448,
    1086,
    "The ATIL CIRCLE dining room, with arched golden niches, pendant lights, tan chairs and tables laid for guests.",
    "The dining room, with its arched niches.",
  ),
  tiledDisplay: original(
    "Modern Café with Tiled Display.png",
    1448,
    1086,
    "The ATIL CIRCLE counter and tiled display plinth, with a coffee list painted on the wall and a barista at the espresso machine.",
    "The counter and the tiled display.",
  ),
  rusticLatte: original(
    "Rustic Café Latte with Rosette Art.png",
    1448,
    1086,
    "A speckled ceramic cup of latte with rosette art, resting on a saucer with a spoon.",
    "A latte with rosette art.",
  ),
  spacious: original(
    "Spacious Modern Café Interior.png",
    1448,
    1086,
    "The spacious ATIL CIRCLE dining room, with rows of pendant lights, arched wall panels, tables and large windows onto green trees.",
    "The main room at ATIL CIRCLE.",
  ),
  speckledLatte: original(
    "Speckled Latte in a Cozy Café.png",
    1448,
    1086,
    "A speckled ceramic cup of latte on a saucer in the foreground, with the blurred dining room and arched niches behind.",
    "A speckled cup, a quiet table.",
  ),
  sunlit: original(
    "Sunlit Modern Café Interior.png",
    1448,
    1086,
    "The sunlit ATIL CIRCLE dining room, with warm light across the tables, tan chairs and tall windows onto green trees.",
    "The sunlit dining room.",
  ),
  cookies: original(
    "Warm Chocolate Chip Cookie Stack.png",
    1448,
    1086,
    "A stack of warm chocolate chip cookies on a speckled plate, with a white ATIL CIRCLE cup behind.",
    "Chocolate chip cookies.",
  ),
};

export const hero = {
  wordmark: "ATIL CIRCLE",
  headline: "A Little Moment. A Lasting Experience.",
  support:
    "Coffee, food and thoughtfully crafted moments — all in one circle.",
  primary: { label: "Explore Our Menu", href: "#menu" },
  secondary: { label: "Discover Our Space", href: "#experience" },
  detailLine: "Coffee · Food · Desserts · Smoothies",
  image: assets.facade,
};

export const story = {
  label: "01 / Our Story",
  headline: "More Than Coffee. A Place to Belong.",
  paragraphs: [
    "ATIL CIRCLE is a café and dining space for the hours in between. Coffee in the morning, something from the kitchen when you are hungry, a dessert you did not plan on, and a smoothie on the way out.",
    "The room is open and unhurried, with warm light, arched corners and tables that invite you to stay. Come alone with a book or bring the people who make you feel at home.",
    "There is room in the circle.",
  ],
  quote: "A table is a small circle. We keep it open.",
  image: assets.sunlit,
};

export const menuSection = {
  label: "02 / The Menu",
  headline: "A Menu for Lingering.",
  intro:
    "Coffee, food, desserts, smoothies and refreshers, listed as served. Take your time with it.",
  navLabel: "Menu categories",
  jumpLabel: "Jump to",
  meta: "Six chapters · Prices in ₹",
  coldTitle: "Cold and Bright.",
  coldCopy:
    "Seven smoothies and seven refreshers, listed as served. Cold, generous and made for a slower hour.",
  coldLabel: "The cold list",
  featureLabel: "On the menu",
  posterLabel: "The printed card",
  posterTitle: "The Menu, as Served.",
  posterCopy:
    "The printed card, shown whole. Select it to read every line at full size.",
  posterLink: "Open the full menu",
  posterCaption:
    "The printed card lists the specials, smoothies and refreshers above.",
  poster: assets.menuPoster,
};

export const menuCategories: MenuCategory[] = [
  {
    id: "coffee",
    index: "01",
    name: "Coffee & Beverages",
    kicker: "The cup we build the day around.",
    note: "Coffee items and prices are to be confirmed.",
    items: [],
    placeholder: "[EDIT: add item and price]",
    images: [assets.rusticLatte],
  },
  {
    id: "specials",
    index: "02",
    name: "Specials",
    kicker: "Seven to start with.",
    note: "A little something beyond the everyday.",
    items: [
      { name: "Hot Chocolate", price: 189 },
      { name: "Iced Brew", price: 192 },
      { name: "Cold Chocolate", price: 249 },
      { name: "Ube Latte", price: 279 },
      { name: "Caramel Matcha", price: 349 },
      { name: "Biscoff Frappé", price: 349 },
      { name: "Tokyo Mocha", price: 359 },
    ],
    images: [assets.speckledLatte],
  },
  {
    id: "smoothies",
    index: "03",
    name: "Smoothies",
    kicker: "Seven blends, listed as served.",
    note: "Cold, bright and made for a slow morning.",
    items: [
      { name: "Chocolate Nutty Malt", price: 329 },
      { name: "Mango Creamy Cap", price: 329 },
      { name: "Avocado Honey Glow", price: 349 },
      { name: "Strawberry Banana Bliss", price: 319 },
      { name: "Fig Date Dream", price: 349 },
      { name: "Creamy Peanut Coco", price: 339 },
      { name: "Blue Dragon Bowl", price: 379 },
    ],
    images: [],
  },
  {
    id: "refreshers",
    index: "04",
    name: "Refreshers",
    kicker: "Seven refreshers, listed as served.",
    note: "For the warmer hours and the longer afternoons.",
    items: [
      { name: "Pineapple Breeze", price: 249 },
      { name: "Watermelon Smash", price: 249 },
      { name: "Lemon Light", price: 279 },
      { name: "Chili Mango", price: 279 },
      { name: "Spicy Guava", price: 299 },
      { name: "Exotic Kombucha", price: 319 },
      { name: "Yuzu Sparkle", price: 319 },
    ],
    images: [],
  },
  {
    id: "food",
    index: "05",
    name: "Food",
    kicker: "From the kitchen, photographed.",
    note: "Food items and prices are to be confirmed. The photographs show the dishes.",
    items: [],
    placeholder: "[EDIT: add item and price]",
    images: [assets.springRolls, assets.dumplings, assets.pizza],
  },
  {
    id: "desserts",
    index: "06",
    name: "Desserts",
    kicker: "For the table, or just you.",
    note: "Dessert items and prices are to be confirmed. The photographs show the dishes.",
    items: [],
    placeholder: "[EDIT: add item and price]",
    images: [assets.cookies, assets.pancakes],
  },
];

export const experience = {
  label: "03 / Experience",
  headline: "Your Space. Your Pace. Your Circle.",
  intro: "Come for a coffee. Stay for the room.",
  blocks: [
    {
      index: "i",
      label: "The room",
      title: "Settle in.",
      copy: "Warm light, arched corners and a room that gives you space. Choose a banquette, a table by the window, or the seat where the afternoon slows down.",
      image: assets.goldenNiches,
      variant: "full",
    },
    {
      index: "ii",
      label: "The table",
      title: "Take your time.",
      copy: "Coffee, a plate, a long conversation. The room holds all three. There is no hurry here, only the next cup.",
      image: assets.tiledDisplay,
      variant: "split",
    },
    {
      index: "iii",
      label: "The light",
      title: "Stay for one more.",
      copy: "The light changes, the plates clear, and the table is still yours. Stay for dessert. Stay for the circle.",
      image: assets.spacious,
      variant: "offset",
    },
  ] satisfies ExperienceBlockData[],
};

export const gallerySection = {
  label: "04 / Gallery",
  headline: "Inside the Circle.",
  intro:
    "The room, the plates, the small pauses in between. Select any photograph to see it whole.",
  items: [
    assets.facade,
    assets.rusticLatte,
    assets.pancakes,
    assets.springRolls,
    assets.menuPoster,
    assets.tiledDisplay,
    assets.cookies,
    assets.goldenNiches,
    assets.pizza,
    assets.dumplings,
    assets.speckledLatte,
    assets.spacious,
    assets.sunlit,
  ] satisfies ImageAsset[],
};

const address = [
  "1-4, Kumarasamy Nagar Main Road",
  "Sholinganallur, Chennai",
  "Tamil Nadu 600119, India",
];

const mapQuery = encodeURIComponent(address.join(", "));

export const contact = {
  label: "05 / Contact",
  headline: "Come Find Your Circle.",
  intro: "Coffee is better with company. The door is open.",
  addressLabel: "Address",
  address,
  phoneLabel: "Phone",
  phone: "+91 75488 01276",
  phoneHref: "tel:+917548801276",
  hoursLabel: "Hours",
  hours: "Monday – Sunday, 11:00 AM – 10:00 PM",
  instagramLabel: "Instagram",
  instagramHandle: "@atilcircle",
  instagramUrl: "https://www.instagram.com/atilcircle/",
  directionsLabel: "Get Directions",
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  mapLabel: "Find us",
  map: {
    embedUrl: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
    fallbackTitle: "Find us on the map.",
    fallbackCopy:
      "The map preview is unavailable. Use Get Directions to open Google Maps.",
    externalLabel: "Open in Google Maps",
  },
};

export const footer = {
  tagline: "A little moment. A lasting experience.",
  blurb: "Coffee, food, desserts and smoothies. A place to belong.",
  instagramLabel: "Instagram",
  navLabel: "Explore",
};

export const ui = {
  primaryNavLabel: "Primary",
  mobileMenuLabel: "Site menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  menuNavLabel: "Menu categories",
  openPhotoPrefix: "Open photograph: ",
  lightboxLabel: "Photograph viewer",
  closeLightbox: "Close photograph viewer",
  previousPhoto: "Previous photograph",
  nextPhoto: "Next photograph",
  openOriginal: "Open original file",
  lightboxHelp:
    "Use the left and right arrow keys to move between photographs. Press Escape to close.",
  mapLoading: "Loading map",
  findUs: "Find Us",
  directionsExternal: "Opens Google Maps in a new tab.",
  footerNavLabel: "Footer",
  backToTop: "Back to top",
  currentSection: "Current section",
  pricePrefix: "Price: ",
  rupees: "rupees",
} as const;

export const placeholders = [
  "Menu item names and prices for Coffee & Beverages, Food and Desserts",
  "Public site URL (VITE_SITE_URL)",
];

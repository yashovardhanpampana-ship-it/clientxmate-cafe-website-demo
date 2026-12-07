export type MenuCategory = 'All' | 'Signature Coffee' | 'Artisan Patisserie' | 'Seasonal Brunch';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  priceInr: number;
  description: string;
  notes: string;
  ingredients: string[];
  tastingNotes: string[];
  originOrPrep: string;
  dietary: string;
  pairing: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ExperiencePillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
}

export interface GalleryPlate {
  id: string;
  plate: string;
  title: string;
  caption: string;
  moment: string;
  src: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
}

export interface ReservationTimeSlot {
  time: string;
  available: boolean;
  tablesRemaining: number;
  label: string;
}

export function formatInr(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(amount)}`;
}

export const DEMO_ORDER_TAX_RATE = 0.05; // Illustrative 5% GST estimate for demo preview

export const CAFE_IMAGES = {
  heroSalon: '/src/assets/images/hero_noir_salon_1796633059751.jpg',
  storyPour: '/src/assets/images/story_barista_pour_1796633060698.jpg',
  menuCoffee: '/src/assets/images/menu_signature_latte_1796633060778.jpg',
  menuBrunch: '/src/assets/images/menu_artisan_brunch_1796633060343.jpg',
  experiencePastry: '/src/assets/images/experience_pastry_craft_1796633060551.jpg',
  galleryBeans: '/src/assets/images/gallery_roastery_beans_1796633061052.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export const HERO_PROVENANCE = [
  { label: 'Single-Origin Roasts', value: 'Ethiopia, Chikmagalur & Panama' },
  { label: 'Morning Bake', value: 'Stone-milled T55 & cultured butter' },
  { label: 'Extraction Craft', value: '93°C spring water · 28-second pull' },
  { label: 'Daily Salon Hours', value: '07:30 – 20:00 · Seven days' },
] as const;

export const STORY_MILESTONES = [
  {
    year: '2019',
    title: 'The Roastery Atelier',
    detail: 'Founded as a micro-lot cupping room dedicated to light-medium Nordic and Parisian roast profiles.',
  },
  {
    year: '2022',
    title: 'Seventy-Two Hour Lamination',
    detail: 'Added an in-house boulangerie lab using heritage cultured butter and natural levain fermentation.',
  },
  {
    year: 'Today',
    title: 'A Sanctuary for Slow Mornings',
    detail: 'Twenty-eight walnut and travertine seats designed around natural daylight, vinyl acoustics, and quiet conversation.',
  },
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'velvet-cortado',
    name: 'Noir Signature Cortado',
    category: 'Signature Coffee',
    priceInr: 420,
    description:
      'Double ristretto of washed Ethiopian Guji folded into steamed Jersey cream milk with raw Madagascar vanilla.',
    notes: 'Double Ristretto · Dark Cocoa · Caramelized Fig',
    ingredients: [
      'Washed Ethiopian Guji Espresso (19g)',
      'Steamed Single-Herd Jersey Milk',
      'Raw Madagascar Vanilla Bean Infusion',
    ],
    tastingNotes: ['Dark Cocoa', 'Caramelized Fig', 'Velvety Microfoam'],
    originOrPrep: '93°C extraction · 28-second ristretto pull',
    dietary: 'Vegetarian · Oat Milk Substitute Available',
    pairing: 'Best paired warm with our Caramelized Kouign-Amann.',
    image: CAFE_IMAGES.menuCoffee,
    imageAlt: 'Noir Signature Cortado in fluted smoked glass beside a flaky golden pastry',
    featured: true,
  },
  {
    id: 'geisha-pour-over',
    name: 'Boquete Geisha V60',
    category: 'Signature Coffee',
    priceInr: 680,
    description:
      'Hand-poured table-side in smoked borosilicate glass using crisp mineral-balanced spring water.',
    notes: 'Single-Origin · Bergamot · White Peach · Jasmine',
    ingredients: [
      'Panama Boquete High-Altitude Geisha (16g)',
      'Remineralized Spring Water (256ml)',
      'Unbleached Abaca Paper Filter',
    ],
    tastingNotes: ['Bergamot Blossom', 'White Peach', 'Jasmine Finish'],
    originOrPrep: '94°C slow spiral bloom · 2m 50s drawdown',
    dietary: 'Vegan · Naturally Dairy-Free',
    pairing: 'Served black alongside chilled sparkling mineral water.',
    image: CAFE_IMAGES.storyPour,
    imageAlt: 'Artisan barista pouring water from a gooseneck kettle into a V60 dripper',
    featured: true,
  },
  {
    id: 'burnt-sugar-latte',
    name: 'Cardamom & Burnt Sugar Latte',
    category: 'Signature Coffee',
    priceInr: 460,
    description:
      'Velvety double espresso infused with freshly cracked Malabar green cardamom pods and house muscovado reduction.',
    notes: 'House Reduction · Oat Option Available · Spiced Aroma',
    ingredients: [
      'Chikmagalur Ratnagiri Estate Espresso',
      'Freshly Cracked Malabar Green Cardamom',
      'Caramelized Muscovado Cane Reduction',
      'Textured Whole or Barista Oat Milk',
    ],
    tastingNotes: ['Toasted Muscovado', 'Warm Cardamom', 'Roasted Hazelnut'],
    originOrPrep: '1:4 Espresso-to-milk ratio · Infused to order',
    dietary: 'Vegetarian · Plant-Based Milk Option',
    pairing: 'Complements warm hazelnut financiers or butter croissants.',
    image: CAFE_IMAGES.galleryBeans,
    imageAlt: 'Freshly roasted single-origin Arabica coffee beans in a hammered copper tray',
  },
  {
    id: 'smoked-espresso-tonic',
    name: 'Chilled Espresso & Yuzu Tonic',
    category: 'Signature Coffee',
    priceInr: 490,
    description:
      'Flash-chilled single-origin Kenyan espresso layered over botanical quinine tonic and expressed yuzu peel.',
    notes: 'Flash Chilled · Citrus Zest · Crisp Botanical Finish',
    ingredients: [
      'Washed Kenyan AA Double Espresso',
      'Artisanal Low-Sugar Botanical Tonic',
      'Cold-Pressed Yuzu Peel Oil',
      'Hand-Cut Crystal Ice Block',
    ],
    tastingNotes: ['Bright Yuzu', 'Blackcurrant', 'Crisp Quinine'],
    originOrPrep: 'Flash-chilled over crystal ice · Served tall',
    dietary: 'Vegan · Low Sugar',
    pairing: 'Ideal afternoon refresher on the courtyard terrace.',
    image: CAFE_IMAGES.heroSalon,
    imageAlt: 'Sunlit specialty coffee salon interior with travertine bar',
  },
  {
    id: 'cultured-croissant',
    name: '27-Layer Cultured Butter Croissant',
    category: 'Artisan Patisserie',
    priceInr: 360,
    description:
      'Seventy-two hour cold-fermented dough laminated with cultured AOP butter for an airy honeycomb crumb.',
    notes: 'Stone-Milled T55 · Cultured Butter · Baked Hourly',
    ingredients: [
      'French Stone-Milled T55 Flour',
      'Cultured Normandy AOP Butter (84% Fat)',
      'Natural Liquid Levain Starter',
      'Sea Salt & Organic Milk Wash',
    ],
    tastingNotes: ['Toasted Hazelnut Butter', 'Shattering Crust', 'Honeycomb Crumb'],
    originOrPrep: '72-hour cold proof · Baked on hearth stone',
    dietary: 'Vegetarian · Contains Dairy & Gluten',
    pairing: 'Pairs effortlessly with a Noir Signature Cortado.',
    image: CAFE_IMAGES.experiencePastry,
    imageAlt: 'Golden laminated butter croissants cooling on a brushed brass rack',
  },
  {
    id: 'pain-au-chocolat',
    name: 'Single-Estate 70% Pain au Chocolat',
    category: 'Artisan Patisserie',
    priceInr: 410,
    description:
      'Crisp caramelized pastry cradling twin batons of 70% single-estate dark chocolate and roasted cacao nibs.',
    notes: '70% Dark Chocolate · Flaky Crust · Sea Salt Finish',
    ingredients: [
      '72-Hour Laminated Brioche-Croissant Dough',
      'Twin Batons of 70% Dark Couverture Chocolate',
      'Roasted Cacao Nib Dust',
      'Flaky Sea Salt',
    ],
    tastingNotes: ['Bittersweet Cacao', 'Cultured Butter', 'Delicate Sea Salt'],
    originOrPrep: 'Baked in small morning batches at 205°C',
    dietary: 'Vegetarian · Contains Dairy & Gluten',
    pairing: 'Balanced against the floral brightness of our Boquete Geisha V60.',
    image: CAFE_IMAGES.experiencePastry,
    imageAlt: 'Freshly baked pain au chocolat and croissants on a dark marble counter',
  },
  {
    id: 'salted-kouign-amann',
    name: 'Caramelized Kouign-Amann',
    category: 'Artisan Patisserie',
    priceInr: 430,
    description:
      'Breton laminated crown folded with demerara cane sugar and flaky sea salt until deeply amber and crisp.',
    notes: 'Burnt Caramel · Sea Salt · Crisp Sugar Base',
    ingredients: [
      'Laminated Stone-Milled Pastry Dough',
      'Cultured Salted Butter',
      'Raw Demerara Cane Sugar',
      'Guérande Sea Salt Crystals',
    ],
    tastingNotes: ['Amber Caramel', 'Salted Butter', 'Crisp Lace Base'],
    originOrPrep: 'Baked in individual cast rings until caramelized',
    dietary: 'Vegetarian · Contains Dairy & Gluten',
    pairing: 'Signature morning indulgence with espresso.',
    image: CAFE_IMAGES.menuCoffee,
    imageAlt: 'Caramelized Kouign-Amann pastry resting beside a specialty cortado',
    featured: true,
  },
  {
    id: 'noir-mille-feuille',
    name: 'Roasted Espresso Mille-Feuille',
    category: 'Artisan Patisserie',
    priceInr: 580,
    description:
      'Inverted puff pastry layered with Madagascar vanilla mascarpone and dark espresso praline ganache.',
    notes: 'Inverted Puff · Espresso Praline · Chilled Crème',
    ingredients: [
      'Caramelized Inverted Puff Pastry',
      'Whipped Madagascar Vanilla Mascarpone',
      'Espresso-Infused Hazelnut Praline',
      'Dark Chocolate Espresso Glaze',
    ],
    tastingNotes: ['Roasted Espresso', 'Silky Mascarpone', 'Toasted Praline'],
    originOrPrep: 'Assembled to order to preserve pastry crispness',
    dietary: 'Vegetarian · Contains Nuts, Dairy & Gluten',
    pairing: 'Crafted for afternoon tea and unhurried conversation.',
    image: CAFE_IMAGES.heroSalon,
    imageAlt: 'Luxury coffee salon table with pastry and espresso',
  },
  {
    id: 'fig-ricotta-tartine',
    name: 'Roasted Black Fig & Ricotta Tartine',
    category: 'Seasonal Brunch',
    priceInr: 1150,
    description:
      'Charred country levain topped with lemon-whipped ricotta, caramelized black figs, crushed pistachios, and wild thyme honey.',
    notes: '36-Hour Levain · Wild Honey · Vegetarian',
    ingredients: [
      '36-Hour Fermented Country Sourdough',
      'Lemon-Zested Whipped Artisan Ricotta',
      'Caramelized Black Mission Figs',
      'Toasted Green Pistachios & Wild Thyme Honey',
    ],
    tastingNotes: ['Jammy Fig', 'Bright Lemon Curd', 'Savory Charred Crumb'],
    originOrPrep: 'Grilled over olive oil · Served warm',
    dietary: 'Vegetarian · Contains Dairy, Nuts & Gluten',
    pairing: 'Balanced by our Cardamom & Burnt Sugar Latte.',
    image: CAFE_IMAGES.menuBrunch,
    imageAlt: 'Sourdough tartine with whipped ricotta, roasted figs, pistachios, and thyme',
    featured: true,
  },
  {
    id: 'soft-egg-brioche',
    name: 'Truffled Soft-Scrambled Brioche',
    category: 'Seasonal Brunch',
    priceInr: 1290,
    description:
      'Toasted house milk brioche folded with slow-curd free-range eggs, shaved aged Comté, chives, and black truffle butter.',
    notes: 'Free-Range Eggs · Aged Cheese · Vegetarian',
    ingredients: [
      'Thick-Cut House Milk Brioche',
      'Slow-Folded Free-Range Eggs',
      '18-Month Aged Alpine Comté',
      'Black Truffle Cultured Butter & Fresh Chives',
    ],
    tastingNotes: ['Silky Truffle Butter', 'Nutty Aged Cheese', 'Toasted Brioche'],
    originOrPrep: 'Cooked slowly over low heat · Served immediately',
    dietary: 'Vegetarian · Contains Eggs, Dairy & Gluten',
    pairing: 'Serve alongside our crisp Chilled Espresso & Yuzu Tonic.',
    image: CAFE_IMAGES.menuBrunch,
    imageAlt: 'Artisan brunch tartine plated on matte dark stoneware',
  },
  {
    id: 'cured-trout-galette',
    name: 'Smoked Trout & Buckwheat Galette',
    category: 'Seasonal Brunch',
    priceInr: 1380,
    description:
      'Crisp organic buckwheat crepe with dill crème fraîche, cold-smoked trout, pickled shallots, and caper berries.',
    notes: 'Organic Buckwheat · Naturally Gluten-Free · Savory',
    ingredients: [
      'Stone-Ground Organic Buckwheat Batter',
      'Cold-Smoked Himalayan River Trout',
      'Dill & Lemon Crème Fraîche',
      'Pickled Red Shallots & Caper Berries',
    ],
    tastingNotes: ['Earthy Buckwheat', 'Delicate Smoke', 'Bright Citrus Dill'],
    originOrPrep: 'Crisped on cast-iron bilig plate',
    dietary: 'Pescatarian · Naturally Gluten-Free',
    pairing: 'Elevated by the floral citrus notes of Boquete Geisha V60.',
    image: CAFE_IMAGES.menuBrunch,
    imageAlt: 'Savory artisan brunch plate over Belgian linen',
  },
  {
    id: 'poached-pear-oat',
    name: 'Saffron Poached Pear & Toasted Oats',
    category: 'Seasonal Brunch',
    priceInr: 920,
    description:
      'Steel-cut oats simmered in house almond milk with saffron-poached Anjou pear, toasted pecans, and maple cardamom crumble.',
    notes: 'Plant-Based · Warm Spices · Nutritious Bowl',
    ingredients: [
      'Steel-Cut Rolled Oats',
      'House-Pressed Almond Milk',
      'Kashmiri Saffron Poached Anjou Pear',
      'Toasted Pecans & Maple Cardamom Granola',
    ],
    tastingNotes: ['Floral Saffron', 'Warm Roasted Pecan', 'Gentle Maple'],
    originOrPrep: 'Slow-simmered 22 minutes to order',
    dietary: 'Vegan · Dairy-Free · Contains Tree Nuts',
    pairing: 'Gentle morning pairing with a single-origin oat flat white.',
    image: CAFE_IMAGES.experiencePastry,
    imageAlt: 'Warm artisanal morning bake and breakfast craft',
  },
];

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    number: '01',
    title: 'Small-Batch Roasting',
    subtitle: 'Traceable Single-Origin Lots',
    description:
      'Every harvest is roasted in twelve-kilogram batches twice weekly on a cast-iron drum roaster, preserving terroir clarity without bitterness.',
    detail: 'Cupped daily at 06:45 · Resting 7 days before service',
  },
  {
    number: '02',
    title: 'Laminated Viennoiserie',
    subtitle: 'Three-Day Cold Fermentation',
    description:
      'Our pastry chefs laminate French stone-milled flour with cultured Normandy butter in temperature-controlled rooms for shattering crispness.',
    detail: 'First tray leaves the stone deck oven at 07:15',
  },
  {
    number: '03',
    title: 'The Quiet Salon',
    subtitle: 'Architecture for Presence',
    description:
      'Designed with acoustic walnut coffered ceilings, honed travertine counters, and warm brass sconces to soften the pace of the city outside.',
    detail: '28 indoor seats · 10 sunlit courtyard tables',
  },
];

export const ARCHITECTURAL_MATERIALS = [
  { name: 'Roasted Walnut', origin: 'Hand-rubbed oil finish', swatch: '#3B2B20' },
  { name: 'Honed Travertine', origin: 'Tivoli quarry slabs', swatch: '#D6CBB8' },
  { name: 'Brushed Brass', origin: 'Unlacquered living patina', swatch: '#A47B50' },
  { name: 'Belgian Linen', origin: 'Unbleached natural weave', swatch: '#EDE3D3' },
] as const;

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'plate-salon',
    plate: 'Plate I',
    title: 'Morning Light in the Main Salon',
    caption: 'Early sunlight across honed travertine counters and dark walnut millwork before the mid-morning rush.',
    moment: '07:45 · Main Espresso Bar',
    src: CAFE_IMAGES.heroSalon,
    alt: 'Sunlight streaming across the marble espresso bar and dark walnut seating of NOIR & BEAN',
    spanClass: 'md:col-span-2 md:row-span-2',
    aspectClass: 'aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    id: 'plate-pourover',
    plate: 'Plate II',
    title: 'Precision Pour-Over Ritual',
    caption: 'Slow spiral bloom extraction at ninety-three degrees Celsius, measured to the tenth of a gram.',
    moment: '09:15 · Filter Brew Counter',
    src: CAFE_IMAGES.storyPour,
    alt: 'Barista pouring hot water from a matte black gooseneck kettle into a ceramic coffee dripper',
    spanClass: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[3/4] md:aspect-auto md:h-full',
  },
  {
    id: 'plate-cortado',
    plate: 'Plate III',
    title: 'Microfoam & Fluted Glass',
    caption: 'Noir Signature Cortado served beside almond laminated pastry on warm travertine.',
    moment: '10:30 · Window Banquette',
    src: CAFE_IMAGES.menuCoffee,
    alt: 'Specialty cortado coffee in ribbed glass next to a flaky pastry on a travertine coaster',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'plate-viennoiserie',
    plate: 'Plate IV',
    title: 'Straight from the Deck Oven',
    caption: 'Golden croissants and pain au chocolat resting on unlacquered brass cooling racks.',
    moment: '07:20 · Bakery Atelier',
    src: CAFE_IMAGES.experiencePastry,
    alt: 'Freshly baked croissants and pain au chocolat cooling on a brass rack in the bakery',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'plate-tartine',
    plate: 'Plate V',
    title: 'Seasonal Tartine Service',
    caption: 'Roasted black figs, whipped ricotta, and wild thyme honey over charred house sourdough.',
    moment: '11:45 · Brunch Table',
    src: CAFE_IMAGES.menuBrunch,
    alt: 'Sourdough tartine topped with whipped ricotta, roasted figs, pistachios, and thyme on a dark plate',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'plate-roastery',
    plate: 'Plate VI',
    title: 'Copper Cooling & Cupping',
    caption: 'Small-batch single-origin Arabica beans resting in hand-hammered copper prior to daily cupping.',
    moment: '06:30 · Roastery Table',
    src: CAFE_IMAGES.galleryBeans,
    alt: 'Freshly roasted single-origin coffee beans in a hammered copper tray beside ceramic cupping bowls',
    spanClass: 'md:col-span-3',
    aspectClass: 'aspect-[16/9] md:aspect-[21/9]',
  },
];

// Illustrative demo time slots for reservation preview (not live table inventory)
export const RESERVATION_TIME_SLOTS: ReservationTimeSlot[] = [
  { time: '08:00', available: true, tablesRemaining: 4, label: 'Morning Service' },
  { time: '09:00', available: true, tablesRemaining: 2, label: 'Morning Service' },
  { time: '10:30', available: true, tablesRemaining: 1, label: 'Last Table (Demo)' },
  { time: '12:00', available: false, tablesRemaining: 0, label: 'Full in Demo' },
  { time: '13:30', available: true, tablesRemaining: 3, label: 'Afternoon Salon' },
  { time: '15:00', available: true, tablesRemaining: 5, label: 'Afternoon Salon' },
  { time: '16:30', available: true, tablesRemaining: 4, label: 'Tea & Viennoiserie' },
  { time: '18:00', available: true, tablesRemaining: 2, label: 'Evening Espresso' },
];

export const SEATING_AREAS = [
  { id: 'Main Salon', label: 'Main Salon', note: 'Walnut banquettes beneath warm brass chandeliers' },
  { id: 'Window Banquette', label: 'Window Banquette', note: 'Natural morning light overlooking the boulevard' },
  { id: 'Espresso Counter', label: 'Espresso Counter', note: 'Front-row travertine seating for filter & lever flights' },
  { id: 'Quiet Courtyard', label: 'Quiet Courtyard', note: 'Sheltered open-air terrace among olive trees' },
] as const;

/**
 * Centralized Demo Contact Configuration
 * Replace placeholder values below with verified business details before production launch.
 */
export const DEMO_CONTACT_CONFIG = {
  brand: 'NOIR & BEAN',
  tagline: 'The Art of Slowing Down.',
  isDemoPlaceholder: true,
  addressLine1: 'Demo Flagship Salon · 12 Heritage Arcade',
  addressLine2: 'Placeholder Quarter · Demo Configuration',
  phoneDisplay: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  emailDisplay: 'demo-concierge@noirandbean.example',
  emailHref: 'mailto:demo-concierge@noirandbean.example',
  // Configurable WhatsApp endpoint (replace whatsappNumber with E.164 digits without +)
  whatsappNumber: '910000000000',
  whatsappPrefill: 'Hello NOIR & BEAN, I am inquiring about a salon reservation or tasting (Demo).',
  instagramHandle: '@noirandbean.demo',
  instagramHref: 'https://instagram.com/noirandbean.demo',
  hours: [
    { days: 'Monday – Friday', time: '07:30 – 20:00' },
    { days: 'Saturday – Sunday', time: '08:00 – 21:00' },
    { days: 'Seasonal Brunch', time: '08:30 – 14:30' },
  ],
} as const;

export function getWhatsAppHref(config = DEMO_CONTACT_CONFIG): string {
  const digits = config.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(config.whatsappPrefill);
  return `https://wa.me/${digits}?text=${text}`;
}

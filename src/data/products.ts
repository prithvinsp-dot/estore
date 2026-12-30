export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  gallery: string[];
  category: CategorySlug;
  rating: number;
  reviewCount: number;
  stock: number;
  badge?: 'New' | 'Best Seller' | 'Limited';
  featured: boolean;
  specs: { label: string; value: string }[];
}

export type CategorySlug =
  | 'keyboards'
  | 'mice'
  | 'audio'
  | 'lighting'
  | 'desk-essentials';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string;
}

export const categories: Category[] = [
  {
    slug: 'keyboards',
    name: 'Keyboards',
    description: 'Tactile boards built for long sessions',
    icon: 'Keyboard',
  },
  {
    slug: 'mice',
    name: 'Mice',
    description: 'Precision pointers, zero wrist strain',
    icon: 'Mouse',
  },
  {
    slug: 'audio',
    name: 'Audio',
    description: 'Immersive sound for deep focus',
    icon: 'Headphones',
  },
  {
    slug: 'lighting',
    name: 'Lighting',
    description: 'Set the mood, protect your eyes',
    icon: 'Lamp',
  },
  {
    slug: 'desk-essentials',
    name: 'Desk Essentials',
    description: 'Stands, docks and organizers',
    icon: 'MonitorSmartphone',
  },
];

const px = (id: number, w = 940, h = 650) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

export const products: Product[] = [
  {
    id: 'flux-75-keyboard',
    name: 'Flux 75 Mechanical Keyboard',
    tagline: 'Hot-swappable 75% board with south-facing RGB',
    description:
      'The Flux 75 pairs a gasket-mounted aluminum chassis with pre-lubed linear switches for a typing feel that is cushioned, quiet and addictive. Hot-swap sockets let you change switches without a soldering iron, while three layers of dampening keep every keystroke deep and muted. Connect over 2.4GHz, Bluetooth or USB-C and switch between three devices instantly.',
    price: 129,
    compareAtPrice: 159,
    image: px(5152261),
    gallery: [px(5152261), px(17350368), px(32755762), px(11382767)],
    category: 'keyboards',
    rating: 4.8,
    reviewCount: 342,
    stock: 14,
    badge: 'Best Seller',
    featured: true,
    specs: [
      { label: 'Layout', value: '75% (82 keys)' },
      { label: 'Switches', value: 'Pre-lubed linear, hot-swappable' },
      { label: 'Connectivity', value: 'USB-C / 2.4GHz / Bluetooth 5.1' },
      { label: 'Battery', value: '4,000mAh, up to 120h' },
      { label: 'Keycaps', value: 'Double-shot PBT' },
      { label: 'Weight', value: '1.2 kg' },
    ],
  },
  {
    id: 'vector-pro-mouse',
    name: 'Vector Pro Wireless Mouse',
    tagline: '58g esports sensor in a right-handed shell',
    description:
      'Engineered around a 26,000 DPI optical sensor and a featherweight 58-gram shell, the Vector Pro tracks flawlessly on glass or cloth pads. PTFE skates and a 2,000Hz polling rate keep every flick exact, while a 90-hour battery means you can forget the charger exists.',
    price: 79,
    image: px(7151696),
    gallery: [px(7151696), px(7151698), px(38006271), px(4034473)],
    category: 'mice',
    rating: 4.7,
    reviewCount: 219,
    stock: 32,
    badge: 'New',
    featured: true,
    specs: [
      { label: 'Sensor', value: '26,000 DPI optical' },
      { label: 'Weight', value: '58 g' },
      { label: 'Polling rate', value: '2,000 Hz' },
      { label: 'Battery', value: '90 hours' },
      { label: 'Switches', value: '90M-rated optical' },
    ],
  },
  {
    id: 'halo-one-headphones',
    name: 'Halo One ANC Headphones',
    tagline: 'Adaptive noise cancelling with 40h playtime',
    description:
      'Slip on the Halo One and the office disappears. Adaptive ANC reads your environment 500 times per second, while memory-foam earcups wrapped in vegan leather keep the 40-hour sessions comfortable. Multipoint pairing moves you between laptop and phone without touching a menu.',
    price: 199,
    compareAtPrice: 249,
    image: px(7772548),
    gallery: [px(7772548), px(29407274), px(3081173), px(8356854)],
    category: 'audio',
    rating: 4.9,
    reviewCount: 517,
    stock: 8,
    badge: 'Best Seller',
    featured: true,
    specs: [
      { label: 'ANC', value: 'Adaptive hybrid, 500Hz' },
      { label: 'Battery', value: '40h ANC on, 55h off' },
      { label: 'Codecs', value: 'LDAC, AAC, SBC' },
      { label: 'Driver', value: '40mm titanium-coated' },
      { label: 'Charging', value: 'USB-C, 10min = 5h' },
    ],
  },
  {
    id: 'lumen-task-lamp',
    name: 'Lumen Task Lamp',
    tagline: 'Tunable 2700K-6500K light with matte joints',
    description:
      'A minimalist light bar that floats above your desk. Touch the top to dim, tap the rear to shift color temperature from warm evening to daylight focus. The weighted base and friction hinges hold any angle without wobble.',
    price: 89,
    image: px(7439756),
    gallery: [px(7439756), px(1552616), px(7439754), px(28461166)],
    category: 'lighting',
    rating: 4.6,
    reviewCount: 148,
    stock: 21,
    featured: true,
    specs: [
      { label: 'Temperature', value: '2700K - 6500K' },
      { label: 'Brightness', value: 'Up to 1,200 lumens' },
      { label: 'CRI', value: '95+' },
      { label: 'Power', value: 'USB-C PD, 24W' },
      { label: 'Material', value: 'Anodized aluminum' },
    ],
  },
  {
    id: 'axis-monitor-stand',
    name: 'Axis Laptop Stand',
    tagline: 'Aircraft-grade aluminum riser with airflow',
    description:
      'The Axis lifts your laptop to eye level and lets it breathe, dropping surface temperatures by up to 18%. Silicone pads grip without scratching and the whole stand folds flat into a laptop sleeve.',
    price: 59,
    image: px(34502055),
    gallery: [px(34502055), px(34502061), px(5301762), px(8316281)],
    category: 'desk-essentials',
    rating: 4.5,
    reviewCount: 96,
    stock: 45,
    featured: true,
    specs: [
      { label: 'Material', value: '6063 aluminum' },
      { label: 'Height', value: '6 levels, 6-20cm' },
      { label: 'Fits', value: '10" - 17" laptops' },
      { label: 'Load', value: 'Up to 20 kg' },
      { label: 'Folded', value: '1.5 cm profile' },
    ],
  },
  {
    id: 'signal-usb-c-dock',
    name: 'Signal 8-in-1 USB-C Dock',
    tagline: 'Dual 4K displays, 100W passthrough',
    description:
      'One cable for everything. The Signal drives two 4K60 monitors, gigabit ethernet, SD and microSD, three USB-A devices and 100W of passthrough charging from a single USB-C port, wrapped in a brushed aluminum shell that matches your machine.',
    price: 99,
    image: px(5861326),
    gallery: [px(5861326), px(6415), px(31198908), px(7057)],
    category: 'desk-essentials',
    rating: 4.4,
    reviewCount: 187,
    stock: 0,
    featured: false,
    specs: [
      { label: 'Video', value: '2x 4K60 HDMI' },
      { label: 'Power', value: '100W passthrough' },
      { label: 'USB', value: '3x USB-A 3.2, 1x USB-C' },
      { label: 'Network', value: 'Gigabit ethernet' },
      { label: 'Cards', value: 'SD + microSD UHS-II' },
    ],
  },
  {
    id: 'pulse-60-keyboard',
    name: 'Pulse 60 Gaming Keyboard',
    tagline: 'Ultra-polling 60% board built for speed',
    description:
      'A compact tournament board with magnetic hall-effect switches, adjustable actuation and an 8,000Hz polling rate. The Pulse 60 registers inputs faster than any opponent can react, in a footprint that leaves room for wide mouse swipes.',
    price: 149,
    image: px(32755764),
    gallery: [px(32755764), px(34877295), px(36203655), px(4792720)],
    category: 'keyboards',
    rating: 4.7,
    reviewCount: 203,
    stock: 17,
    badge: 'Limited',
    featured: false,
    specs: [
      { label: 'Layout', value: '60% (61 keys)' },
      { label: 'Switches', value: 'Magnetic hall-effect' },
      { label: 'Actuation', value: '0.1 - 3.4mm adjustable' },
      { label: 'Polling rate', value: '8,000 Hz' },
      { label: 'Weight', value: '890 g' },
    ],
  },
  {
    id: 'drift-vertical-mouse',
    name: 'Drift Ergonomic Mouse',
    tagline: '57-degree vertical grip, silent clicks',
    description:
      'The Drift reorients your hand into a natural handshake position that relieves wrist pressure over eight-hour days. Silent switches, a sculpted thumb shelf and a 4,000 DPI sensor make it as precise as it is comfortable.',
    price: 69,
    image: px(38006271),
    gallery: [px(38006271), px(4034473), px(27559487), px(19055620)],
    category: 'mice',
    rating: 4.3,
    reviewCount: 84,
    stock: 26,
    featured: false,
    specs: [
      { label: 'Angle', value: '57-degree vertical' },
      { label: 'Sensor', value: '4,000 DPI' },
      { label: 'Battery', value: '70 hours' },
      { label: 'Clicks', value: 'Silent, 60M-rated' },
      { label: 'Connectivity', value: 'Bluetooth / 2.4GHz' },
    ],
  },
  {
    id: 'monolith-speakers',
    name: 'Monolith Desktop Speakers',
    tagline: 'Compact 2.0 monitors with real low end',
    description:
      'Fifty watts of bi-amplified sound in cabinets the size of a coffee mug. The Monoliths use woven flax drivers and rear ports for bass that reaches 58Hz, plus a USB-DAC input that bypasses your computer audio entirely.',
    price: 229,
    image: px(12575728),
    gallery: [px(12575728), px(13650607), px(577768), px(13792279)],
    category: 'audio',
    rating: 4.6,
    reviewCount: 132,
    stock: 11,
    featured: false,
    specs: [
      { label: 'Power', value: '50W bi-amplified' },
      { label: 'Inputs', value: 'USB-DAC, 3.5mm, RCA' },
      { label: 'Frequency', value: '58Hz - 20kHz' },
      { label: 'Drivers', value: '4" flax woofer, silk tweeter' },
    ],
  },
  {
    id: 'aura-light-bar',
    name: 'Aura Monitor Light Bar',
    tagline: 'Screen-mounted ambient lighting, zero glare',
    description:
      'The Aura clamps onto any monitor and throws even, flicker-free light across your desk without ever reflecting in your screen. A wireless dial controls brightness and temperature; an ambient rear strip syncs subtle color to your setup.',
    price: 49,
    compareAtPrice: 69,
    image: px(10922370),
    gallery: [px(10922370), px(7888643), px(8369211), px(7063741)],
    category: 'lighting',
    rating: 4.5,
    reviewCount: 268,
    stock: 38,
    badge: 'New',
    featured: false,
    specs: [
      { label: 'Mount', value: 'Monitor clamp, 1-6cm' },
      { label: 'Temperature', value: '2700K - 6500K' },
      { label: 'Control', value: 'Wireless dial' },
      { label: 'CRI', value: '95+' },
    ],
  },
  {
    id: 'orbit-desk-mat',
    name: 'Orbit XL Desk Mat',
    tagline: 'Vegetable-tanned leather, stitched edge',
    description:
      'A full-desk mat cut from vegetable-tanned leather that ages into a patina unique to your desk. The underside grips any surface and the stitched edge will never fray.',
    price: 39,
    image: px(4006143),
    gallery: [px(4006143), px(36123565), px(21325132), px(5366225)],
    category: 'desk-essentials',
    rating: 4.8,
    reviewCount: 412,
    stock: 64,
    badge: 'Best Seller',
    featured: false,
    specs: [
      { label: 'Size', value: '90 x 40 cm' },
      { label: 'Material', value: 'Vegetable-tanned leather' },
      { label: 'Backing', value: 'Anti-slip suede' },
      { label: 'Thickness', value: '3 mm' },
    ],
  },
  {
    id: 'cipher-cable-organizer',
    name: 'Cipher Cable Tray',
    tagline: 'Under-desk cable routing, tool-free',
    description:
      'A machined aluminum tray that clamps to any desk edge and swallows power strips, hubs and cable spaghetti. Mounts in seconds with no drilling and swings down for access.',
    price: 29,
    image: px(5366225),
    gallery: [px(5366225), px(33572895), px(7055), px(27559523)],
    category: 'desk-essentials',
    rating: 4.2,
    reviewCount: 57,
    stock: 73,
    featured: false,
    specs: [
      { label: 'Material', value: 'Machined aluminum' },
      { label: 'Fits desks', value: '1.2 - 4.5 cm thick' },
      { label: 'Load', value: '5 kg' },
      { label: 'Tools', value: 'None required' },
    ],
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const getFeaturedProducts = () => products.filter((p) => p.featured);

export const getBestSellers = () =>
  products
    .filter((p) => p.badge === 'Best Seller' || p.rating >= 4.6)
    .slice(0, 8);

export const getRelatedProducts = (product: Product, count = 4) =>
  products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.category !== product.category))
    .slice(0, count);

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);

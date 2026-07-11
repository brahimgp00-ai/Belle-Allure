import { Product, Category, Review, FAQItem } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'watches',
    name: 'Luxury Watches',
    slug: 'watches',
    image: 'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000dd2471f4a4e8b50e8791335e.png'
  },
  {
    id: 'jewelry',
    name: 'Jewelry & Accessories',
    slug: 'jewelry',
    image: 'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000004cc7243a72b988ec0aa20d3.png'
  },
  {
    id: 'bags',
    name: 'Bags & Vanity Cases',
    slug: 'bags',
    image: 'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000800c72468c8653c7a3b90731.png'
  },
  {
    id: 'parfumerie',
    name: 'Parfumerie & Bukhoor',
    slug: 'parfumerie',
    image: 'https://belleallure.ma/wp-content/uploads/2026/04/image1.png'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'mk-timeless-elegance',
    slug: 'mk-timeless-elegance',
    name: 'MK Timeless Elegance',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_000000004ee0724384d9b15e3ba87dfd.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000a3a07246813eb2ce090556da.png'
    ],
    description: 'A masterpiece of classic watchmaking, designed to represent timeless beauty, precision, and modest luxury. Perfectly sized to rest gracefully on any feminine wrist with an adjustable links bracelet and a sparkling gold finish dial.',
    details: [
      'Luxurious polished links bracelet with deployment clasp',
      'High-grade quartz movement for precision timekeeping',
      'Splash-resistant brass casing in signature champagne gold',
      'Delivered in an elegant Belle Allure brand velvet pouch'
    ],
    rating: 4.8
  },
  {
    id: 'dw-square-watch',
    slug: 'dw-square-watch',
    name: 'Daniel Wellington Square Watch',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_000000009a787243bc532bb0fdd0fc88.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000113472439fc7156b4076be8d.png'
    ],
    description: 'An elegant square face watch with minimalist design lines and a modern feminine vibe. The polished rose-gold mesh band is extremely smooth and lightweight, combining current trends with a classic shape.',
    details: [
      'Sleek square bezel in classic champagne-gold plating',
      'Ultra-thin comfortable mesh strap with secure sliding buckle',
      'Clean minimalist white dial with gold baton markers',
      'Sustained Japanese quartz movement'
    ],
    rating: 4.9
  },
  {
    id: 'symbol-of-elegance-watch',
    slug: 'symbol-of-elegance-watch',
    name: 'Symbol of Elegance Women\'s Watch',
    price: 160,
    originalPrice: 180,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000dd2471f4a4e8b50e8791335e.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000ec48720aacc22a2e5f9881c7.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000bc2071f486527345caebfafa.png'
    ],
    description: 'A gorgeous symbol of elegance, femininity, and effortless luxury. This exquisitely detailed watch features a jewel-embellished bezel that radiates brilliance and highlights your everyday style.',
    details: [
      'Premium polished gold finish with stunning crystal details',
      'Jewelry clasp closure for a seamless luxurious look',
      'High accuracy micro-quartz movement',
      'Presented in a premium padded box, ready for gifting'
    ],
    rating: 5.0
  },
  {
    id: 'luxurious-feminine-watch',
    slug: 'luxurious-feminine-watch',
    name: 'Luxurious Feminine Gold Watch',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000cab071f4b3ff1f8de4e4ede2.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000e53c71f4ab03c8e300c4bf8e.png'
    ],
    description: 'A luxurious feminine watch that balances sophisticated chic with a casual touch. Excellent details around the dial frame make it an absolute favorite of modern modest wear.',
    details: [
      'Fine polished details with textured dial',
      'Comfortable adjustment pin strap',
      'Long-lasting battery life (approx 2 years)',
      'Delivered in beautiful boutique gift envelope packaging'
    ],
    rating: 4.7
  },
  {
    id: 'elegant-rose-gold-watch',
    slug: 'elegant-rose-gold-watch',
    name: 'Elegant Rose Gold Women\'s Watch',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000f51071f4a62d59a7d2589c71.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000c24471f495cb909a075917e0.png'
    ],
    description: 'An elegant rose gold women\'s watch with a distinct blush undertone. Gives an incredible touch of luxury to both abayas and casual luxury looks.',
    details: [
      'Rose gold-tone stainless steel mesh strap',
      'Beautiful minimalist dial with high-contrast hands',
      'Premium scratch-resistant mineral crystal glass face',
      'Perfect romantic gift choice'
    ],
    rating: 4.8
  },
  {
    id: 'two-tone-square-watch',
    slug: 'two-tone-square-watch',
    name: 'Elegant Two-Tone Square Watch',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000087687243994b8ec0fa5eb44d.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_000000006f947243808a885d66444748.png'
    ],
    description: 'A gorgeous two-tone watch that transitions flawlessly from day to night. Featuring gold and silver accents on a high-shine square bezel.',
    details: [
      'Dual-tone metal links with secure deployment clasp',
      'Timeless rectangular casing with vintage dial numbering',
      'Water resistant structure for light daily splash protection',
      'Signature luxury styling'
    ],
    rating: 4.9
  },
  {
    id: 'golden-floral-cuff',
    slug: 'golden-floral-cuff',
    name: 'Golden Floral Cuff Bracelet',
    price: 50,
    originalPrice: 60,
    category: 'jewelry',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000004cc7243a72b988ec0aa20d3.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000003147243bff49b45b27aa125.png'
    ],
    description: 'An exquisitely carved golden floral cuff bracelet that wraps elegantly around the wrist. Adds a feminine, natural charm with intricate detailing inspired by royal Morrocan floral motifs.',
    details: [
      'Premium brass alloy with double gold plating',
      'Flexible open-cuff structure fits all wrist sizes comfortably',
      'Delicate flower petal motifs with high polish finish',
      'Resistant to tarnishing under proper care'
    ],
    rating: 5.0
  },
  {
    id: 'gold-hammered-cuff',
    slug: 'gold-hammered-cuff',
    name: 'Gold Hammered Cuff Bracelet',
    price: 50,
    originalPrice: 60,
    category: 'jewelry',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000056f07243a69b598de2723db4.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000e3cc7243a54817cbb4380772.png'
    ],
    description: 'A bold, hand-finished hammered cuff bracelet displaying beautiful organic textures that capture and reflect the light magnificently.',
    details: [
      'Textured hammered finish creating stunning multi-angle glow',
      'Elegant wide-band design to make a modern luxury statement',
      'Hypoallergenic gold electroplated brass',
      'Comes packaged in signature blush ribbon box'
    ],
    rating: 4.8
  },
  {
    id: 'lv-luxury-vanity-case',
    slug: 'lv-luxury-vanity-case',
    name: 'Luxury Vanity Case – Louis Vuitton style',
    price: 160,
    originalPrice: 180,
    category: 'bags',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000800c72468c8653c7a3b90731.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_000000001c2c7246a8874bab4a0dd2c8.png'
    ],
    description: 'This gorgeous vanity case is the perfect home for all your high-end cosmetics and jewelry. Made with premium monogrammed vegan leather, featuring a large mirror and beautifully divided interior structures.',
    details: [
      'Monogrammed high-grade water-resistant vegan leather',
      'Double gold zipper closures with brand logo hardware',
      'Built-in elastic brush holders and large rectangular makeup mirror',
      'Top sturdy carry handle for effortless travel styling'
    ],
    rating: 4.9
  },
  {
    id: 'musk-al-tahara',
    slug: 'musk-al-tahara',
    name: 'Musk Al Tahara by Aqeeq — The Essence of Purity',
    price: 50,
    originalPrice: 65,
    category: 'parfumerie',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/image1.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/image2.png'
    ],
    description: 'Experience pure sensory bliss with Musk Al Tahara. Famed for its thick, creamy texture and clean, powdery aroma, it represents ultimate physical and spiritual freshness.',
    details: [
      'Thick, long-lasting non-alcoholic oil formulation',
      'Delicate white musk scent with soft powdery floral notes',
      'Compact glass applicator bottle with gold filigree collar',
      'Highly valued in Moroccan spiritual routines'
    ],
    rating: 5.0
  },
  {
    id: 'haiba-incense',
    slug: 'haiba-incense',
    name: 'Prestige "HAIBA" Incense for a Sublime Spirituality',
    price: 30,
    originalPrice: 45,
    category: 'parfumerie',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/bukhoor_2.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/bukhoor_1.png'
    ],
    description: 'Elevate your home space with the warm, rich notes of Prestige "HAIBA" Incense. Crafted with slow-burning premium agarwood (Oud) soaked in fragrant amber, musk, and pure flower extracts.',
    details: [
      'Slow-burning compressed incense chips',
      'Deeply aromatic and purifying notes for an inviting spiritual environment',
      'Sealed in a majestic golden container to retain complete freshness',
      'Ideal for standard and electric burners (mabkhara)'
    ],
    rating: 4.9
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Sanaa L.',
    rating: 5,
    comment: 'Une pure merveille ! La montre Symbol of Elegance est encore plus éblouissante en vrai. L’emballage blush et or est très soigné, idéal pour offrir.',
    tag: 'Boutique Favorite'
  },
  {
    id: 'r2',
    name: 'Khadija B.',
    rating: 5,
    comment: 'Le bracelet Golden Floral Cuff est magnifique, léger et s’ajuste facilement. Je reçois des compliments à chaque fois que je le porte ! Service très réactif.',
    tag: 'Trusted Review'
  },
  {
    id: 'r3',
    name: 'Meriem O.',
    rating: 5,
    comment: 'Le Musk Al Tahara sent extrêmement bon et tient toute la journée. Une texture crémeuse de grande qualité. Je commanderai à nouveau sans hésiter.',
    tag: 'Five-Star Note'
  },
  {
    id: 'r4',
    name: 'Zineb K.',
    rating: 5,
    comment: 'La valise de toilette Louis Vuitton style est juste parfaite ! Elle est spacieuse, solide et le miroir intégré est tellement pratique en voyage.',
    tag: 'Highly Recommended'
  },
  {
    id: 'r5',
    name: 'Fatim-Zahra M.',
    rating: 4,
    comment: 'J’ai acheté la montre Daniel Wellington carrée en or rose. Très raffinée et agréable à porter. La livraison à Marrakech a pris 2 jours.',
    tag: 'Verified Purchase'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Do you offer nationwide delivery?',
    answer: 'Yes! We deliver to all cities across Morocco (including Casablanca, Rabat, Marrakech, Tangier, Agadir, Fez, and Oujda) directly to your home address.'
  },
  {
    question: 'How long does delivery take?',
    answer: 'Standard delivery takes between 24 to 48 hours for major cities, and up to 3 days for remote areas.'
  },
  {
    question: 'Can I order through WhatsApp?',
    answer: 'Absolutely! Click the floating WhatsApp button or the link in the contact section to chat with us, and we will process your order manually.'
  },
  {
    question: 'Do you restock sold-out items?',
    answer: 'As our items are curated boutique selections, many are limited editions. However, high-demand items are frequently restocked. Contact us on WhatsApp for alerts.'
  },
  {
    question: 'Are your pieces carefully selected?',
    answer: 'Yes. Every piece in our boutique undergoes strict selection criteria for quality, finish, and modesty alignment to ensure it fits our high-end modest standards.'
  },
  {
    question: 'Do you offer gift-ready packaging?',
    answer: 'Every order comes inside our gorgeous signature Belle Allure gift wrapping with soft blush ribbons and gold accents at no extra cost.'
  }
];

export const GALLERY_PHOTOS: string[] = [
  'https://belleallure.ma/wp-content/uploads/2026/04/1-1-scaled.jpeg',
  'https://belleallure.ma/wp-content/uploads/2026/04/1-3-scaled.jpeg',
  'https://belleallure.ma/wp-content/uploads/2026/04/1-5.jpeg',
  'https://belleallure.ma/wp-content/uploads/2026/04/1-4-scaled.jpeg',
  'https://belleallure.ma/wp-content/uploads/2026/04/1-2-scaled.jpeg'
];

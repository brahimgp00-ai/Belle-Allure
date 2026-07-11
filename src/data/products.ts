import { Product, Category, Review, FAQItem } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'watches',
    name: 'Luxury Watches',
    name_en: 'Luxury Watches',
    name_fr: 'Montres de Luxe',
    name_ar: 'ساعات فاخرة',
    slug: 'watches',
    image: 'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000dd2471f4a4e8b50e8791335e.png'
  },
  {
    id: 'jewelry',
    name: 'Jewelry & Accessories',
    name_en: 'Jewelry & Accessories',
    name_fr: 'Bijoux & Accessoires',
    name_ar: 'المجوهرات والإكسسوارات',
    slug: 'jewelry',
    image: 'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000004cc7243a72b988ec0aa20d3.png'
  },
  {
    id: 'bags',
    name: 'Bags & Vanity Cases',
    name_en: 'Bags & Vanity Cases',
    name_fr: 'Sacs & Coffrets',
    name_ar: 'الحقائب وعلب التجميل',
    slug: 'bags',
    image: 'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000800c72468c8653c7a3b90731.png'
  },
  {
    id: 'parfumerie',
    name: 'Parfumerie & Bukhoor',
    name_en: 'Parfumerie & Bukhoor',
    name_fr: 'Parfumerie & Bukhoor',
    name_ar: 'العطور والبخور',
    slug: 'parfumerie',
    image: 'https://belleallure.ma/wp-content/uploads/2026/04/image1.png'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'mk-timeless-elegance',
    slug: 'mk-timeless-elegance',
    name: 'MK Timeless Elegance',
    name_en: 'MK Timeless Elegance',
    name_fr: 'MK Timeless Elegance',
    name_ar: 'ساعة إم كي الأناقة الخالدة',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_000000004ee0724384d9b15e3ba87dfd.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000a3a07246813eb2ce090556da.png'
    ],
    description: 'A masterpiece of classic watchmaking, designed to represent timeless beauty, precision, and modest luxury. Perfectly sized to rest gracefully on any feminine wrist.',
    description_en: 'A masterpiece of classic watchmaking, designed to represent timeless beauty, precision, and modest luxury. Perfectly sized to rest gracefully on any feminine wrist with an adjustable links bracelet and a sparkling gold finish dial.',
    description_fr: 'Un chef-d\'œuvre de l\'horlogerie classique, conçu pour incarner la beauté intemporelle, la précision et le luxe modeste. Parfaitement dimensionné pour reposer gracieusement sur chaque poignet féminin.',
    description_ar: 'شاهكار من صناعة الساعات الكلاسيكية، صُممت لتمثل الجمال الخالد والدقة والرفاهية المحتشمة. حجم مثالي يستقر بنعومة على معصمكِ الأنثوي.',
    details: [
      'Luxurious polished links bracelet with deployment clasp',
      'High-grade quartz movement for precision timekeeping',
      'Splash-resistant brass casing in signature champagne gold'
    ],
    details_en: [
      'Luxurious polished links bracelet with deployment clasp',
      'High-grade quartz movement for precision timekeeping',
      'Splash-resistant brass casing in signature champagne gold',
      'Delivered in an elegant Belle Allure brand velvet pouch'
    ],
    details_fr: [
      'Bracelet à maillons polis luxueux avec fermoir déployant',
      'Mouvement à quartz haut de gamme pour une précision parfaite',
      'Boîtier en laiton résistant aux éclaboussures en or champagne',
      'Livré dans une élégante pochette en velours Belle Allure'
    ],
    details_ar: [
      'سوار حلقات مصقول فاخر مع قفل أمان متين',
      'حركة كوارتز عالية الدقة لضبط الوقت المثالي',
      'هيكل نحاسي مقاوم لرذاذ الماء بلون ذهبي شامباني',
      'تُسلم في حقيبة قطيفة فاخرة تحمل شعار بيل ألور'
    ],
    rating: 4.8
  },
  {
    id: 'dw-square-watch',
    slug: 'dw-square-watch',
    name: 'Daniel Wellington Square Watch',
    name_en: 'Daniel Wellington Square Watch',
    name_fr: 'Montre Carrée Daniel Wellington',
    name_ar: 'ساعة دانيال ويلينغتون المربعة',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_000000009a787243bc532bb0fdd0fc88.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000113472439fc7156b4076be8d.png'
    ],
    description: 'An elegant square face watch with minimalist design lines and a modern feminine vibe. The polished rose-gold mesh band is extremely smooth and lightweight.',
    description_en: 'An elegant square face watch with minimalist design lines and a modern feminine vibe. The polished rose-gold mesh band is extremely smooth and lightweight, combining current trends with a classic shape.',
    description_fr: 'Une montre élégante à cadran carré dotée de lignes minimalistes et d\'une vibration féminine moderne. Le bracelet en maille d\'or rose poli est extrêmement lisse et léger.',
    description_ar: 'ساعة مربعة أنيقة بتصميم بسيط ولمسة أنثوية معاصرة. سوار شبكي مصقول بلون ذهبي وردي ناعم للغاية وخفيف الوزن لتجربة مريحة وخالدة.',
    details_en: [
      'Sleek square bezel in classic champagne-gold plating',
      'Ultra-thin comfortable mesh strap with secure sliding buckle',
      'Clean minimalist white dial with gold baton markers',
      'Sustained Japanese quartz movement'
    ],
    details_fr: [
      'Lunette carrée élégante plaquée or champagne classique',
      'Bracelet en maille ultra-fin et confortable avec boucle coulissante',
      'Cadran blanc épuré minimaliste avec index bâtons dorés',
      'Mouvement à quartz japonais durable'
    ],
    details_ar: [
      'إطار مربع أنيق بطلاء ذهبي شامباني كلاسيكي',
      'سوار شبكي رقيق ومريح للغاية مع مشبك منزلق آمن',
      'ميناء أبيض بسيط وواضح مع مؤشرات ذهبية راقية',
      'حركة كوارتز يابانية متينة وعالية الدقة'
    ],
    rating: 4.9
  },
  {
    id: 'symbol-of-elegance-watch',
    slug: 'symbol-of-elegance-watch',
    name: 'Symbol of Elegance Women\'s Watch',
    name_en: 'Symbol of Elegance Women\'s Watch',
    name_fr: 'Montre Symbole d\'Élégance',
    name_ar: 'ساعة رمز الأناقة النسائية',
    price: 160,
    originalPrice: 180,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000dd2471f4a4e8b50e8791335e.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000ec48720aacc22a2e5f9881c7.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000bc2071f486527345caebfafa.png'
    ],
    description: 'A gorgeous symbol of elegance, femininity, and effortless luxury. This exquisitely detailed watch features a jewel-embellished bezel that radiates brilliance.',
    description_en: 'A gorgeous symbol of elegance, femininity, and effortless luxury. This exquisitely detailed watch features a jewel-embellished bezel that radiates brilliance and highlights your everyday style.',
    description_fr: 'Un magnifique symbole d\'élégance, de féminité et de luxe naturel. Cette montre délicatement détaillée présente une lunette sertie de cristaux qui rayonne d\'éclat.',
    description_ar: 'رمز خلاب للأناقة والأنوثة والرفاهية العفوية. تتميز هذه الساعة المزخرفة بدقة بإطار مرصع بالجواهر اللامعة لتضفي لمعاناً مشرقاً على حضوركِ.',
    details_en: [
      'Premium polished gold finish with stunning crystal details',
      'Jewelry clasp closure for a seamless luxurious look',
      'High accuracy micro-quartz movement',
      'Presented in a premium padded box, ready for gifting'
    ],
    details_fr: [
      'Finition dorée polie de qualité supérieure avec de superbes cristaux',
      'Fermoir bijou pour un look luxueux et sans couture',
      'Mouvement micro-quartz haute précision',
      'Présentée dans un coffret rembourré haut de gamme, prêt à offrir'
    ],
    details_ar: [
      'طلاء ذهبي مصقول عالي الجودة مع تفاصيل كريستالية مذهلة',
      'قفل مجوهرات مدمج لمظهر فاخر ومتصل بدون فواصل',
      'حركة مايكرو كوارتز بالغة الدقة',
      'تُقدم في علبة مبطنة فاخرة جاهزة للإهداء المباشر'
    ],
    rating: 5.0
  },
  {
    id: 'luxurious-feminine-watch',
    slug: 'luxurious-feminine-watch',
    name: 'Luxurious Feminine Gold Watch',
    name_en: 'Luxurious Feminine Gold Watch',
    name_fr: 'Montre Dorée Féminine de Luxe',
    name_ar: 'ساعة ذهبية أنثوية فاخرة',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000cab071f4b3ff1f8de4e4ede2.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000e53c71f4ab03c8e300c4bf8e.png'
    ],
    description: 'A luxurious feminine watch that balances sophisticated chic with a casual touch. Excellent details around the dial frame make it an absolute favorite of modern modest wear.',
    description_en: 'A luxurious feminine watch that balances sophisticated chic with a casual touch. Excellent details around the dial frame make it an absolute favorite of modern modest wear.',
    description_fr: 'Une montre féminine luxueuse qui équilibre le chic sophistiqué avec une touche décontractée. Ses excellents détails autour du cadran en font un coup de cœur absolu de la mode pudique moderne.',
    description_ar: 'ساعة أنثوية فاخرة تجمع بين الأناقة الراقية واللمسة العفوية. تفاصيل رائعة حول إطار الميناء تجعلها المفضلة بلا منازع للمرأة المحتشمة العصرية.',
    details_en: [
      'Fine polished details with textured dial',
      'Comfortable adjustment pin strap',
      'Long-lasting battery life (approx 2 years)',
      'Delivered in beautiful boutique gift envelope packaging'
    ],
    details_fr: [
      'Détails fins polis avec cadran texturé unique',
      'Bracelet confortable à boucle ardillon réglable',
      'Autonomie longue durée (environ 2 ans)',
      'Livré dans un magnifique emballage cadeau enveloppe de la boutique'
    ],
    details_ar: [
      'تفاصيل مصقولة بدقة مع ميناء محكم ومميز',
      'حزام مريح بمشبك تقليدي سهل التعديل',
      'بطارية طويلة الأمد تدوم لعامين تقريباً',
      'تُقدم في مظروف إهداء فاخر مخصص من البوتيك'
    ],
    rating: 4.7
  },
  {
    id: 'elegant-rose-gold-watch',
    slug: 'elegant-rose-gold-watch',
    name: 'Elegant Rose Gold Women\'s Watch',
    name_en: 'Elegant Rose Gold Women\'s Watch',
    name_fr: 'Montre Élégante en Or Rose',
    name_ar: 'ساعة ذهبية وردية أنيقة',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000f51071f4a62d59a7d2589c71.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000c24471f495cb909a075917e0.png'
    ],
    description: 'An elegant rose gold women\'s watch with a distinct blush undertone. Gives an incredible touch of luxury to both abayas and casual luxury looks.',
    description_en: 'An elegant rose gold women\'s watch with a distinct blush undertone. Gives an incredible touch of luxury to both abayas and casual luxury looks.',
    description_fr: 'Une montre élégante en or rose pour femme avec une nuance poudrée distincte. Apporte une touche incroyable de luxe aux abayas et aux looks chics.',
    description_ar: 'ساعة نسائية أنيقة باللون الذهبي الوردي مع نغمة وردية خفيفة مميزة. تضفي لمسة ترف باذخة على العبايات والإطلالات الكاجوال الراقية.',
    details_en: [
      'Rose gold-tone stainless steel mesh strap',
      'Beautiful minimalist dial with high-contrast hands',
      'Premium scratch-resistant mineral crystal glass face',
      'Perfect romantic gift choice'
    ],
    details_fr: [
      'Bracelet en maille d\'acier inoxydable or rose',
      'Magnifique cadran minimaliste avec aiguilles contrastées',
      'Verre en cristal minéral de qualité supérieure résistant aux rayures',
      'Le choix de cadeau romantique idéal'
    ],
    details_ar: [
      'حزام شبكي متين من الفولاذ المقاوم للصدأ باللون الذهبي الوردي',
      'ميناء بسيط وجميل مع عقارب واضحة وعالية التباين',
      'زجاج كريستالي معدني فاخر مقاوم للخدوش الصدمات',
      'الخيار الأمثل لهدية رومانسية راقية'
    ],
    rating: 4.8
  },
  {
    id: 'two-tone-square-watch',
    slug: 'two-tone-square-watch',
    name: 'Elegant Two-Tone Square Watch',
    name_en: 'Elegant Two-Tone Square Watch',
    name_fr: 'Montre Carrée Bicolore Élégante',
    name_ar: 'ساعة مربعة أنيقة بلونين',
    price: 80,
    originalPrice: 90,
    category: 'watches',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000087687243994b8ec0fa5eb44d.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_000000006f947243808a885d66444748.png'
    ],
    description: 'A gorgeous two-tone watch that transitions flawlessly from day to night. Featuring gold and silver accents on a high-shine square bezel.',
    description_en: 'A gorgeous two-tone watch that transitions flawlessly from day to night. Featuring gold and silver accents on a high-shine square bezel.',
    description_fr: 'Une magnifique montre bicolore qui s\'adapte sans effort du jour à la nuit. Dotée d\'accents dorés et argentés sur une lunette carrée brillante.',
    description_ar: 'ساعة ثنائية اللون خلابة تتكيف بشكل مثالي من النهار إلى الليل. تتميز بلمسات ذهبية وفضية متناسقة على إطار مربع مصقول.',
    details_en: [
      'Dual-tone metal links with secure deployment clasp',
      'Timeless rectangular casing with vintage dial numbering',
      'Water resistant structure for light daily splash protection',
      'Signature luxury styling'
    ],
    details_fr: [
      'Maillons bicolores avec boucle déployante sécurisée',
      'Boîtier rectangulaire intemporel avec chiffres rétro',
      'Structure résistante à l\'eau pour les éclaboussures quotidiennes',
      'Style luxueux signature'
    ],
    details_ar: [
      'حلقات معدنية بلونين متناسقين مع مشبك أمان متين',
      'هيكل مستطيل كلاسيكي مع أرقام كلاسيكية عتيقة على الميناء',
      'مقاومة ممتازة للرذاذ الخفيف للاستخدام اليومي المريح',
      'لمسة ولمعان من الترف الفاخر الحصري'
    ],
    rating: 4.9
  },
  {
    id: 'golden-floral-cuff',
    slug: 'golden-floral-cuff',
    name: 'Golden Floral Cuff Bracelet',
    name_en: 'Golden Floral Cuff Bracelet',
    name_fr: 'Bracelet Manchette Floral Doré',
    name_ar: 'سوار معصم ذهبي بنقوش زهرية',
    price: 50,
    originalPrice: 60,
    category: 'jewelry',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000004cc7243a72b988ec0aa20d3.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000003147243bff49b45b27aa125.png'
    ],
    description: 'An exquisitely carved golden floral cuff bracelet that wraps elegantly around the wrist. Adds a feminine, natural charm with intricate detailing inspired by royal Morrocan floral motifs.',
    description_en: 'An exquisitely carved golden floral cuff bracelet that wraps elegantly around the wrist. Adds a feminine, natural charm with intricate detailing inspired by royal Morrocan floral motifs.',
    description_fr: 'Un bracelet manchette doré finement sculpté qui enlace gracieusement le poignet. Ajoute un charme naturel et féminin avec des détails complexes inspirés des motifs royaux floraux marocains.',
    description_ar: 'سوار منقوش يدويًا بدقة متناهية يلتف بأناقة حول المعصم. يضيف سحراً طبيعياً مع تفاصيل دقيقة مستوحاة من النقوش والزخارف الوردية المغربية العريقة.',
    details_en: [
      'Premium brass alloy with double gold plating',
      'Flexible open-cuff structure fits all wrist sizes comfortably',
      'Delicate flower petal motifs with high polish finish',
      'Resistant to tarnishing under proper care'
    ],
    details_fr: [
      'Alliage de laiton de qualité supérieure avec double plaquage d\'or',
      'Structure ouverte flexible s\'adaptant confortablement à tous les poignets',
      'Motifs de pétales de fleurs délicats avec finition très polie',
      'Résistant au ternissement avec des soins appropriés'
    ],
    details_ar: [
      'سبائك النحاس الفاخرة مع طلاء ذهبي مزدوج فائق اللمعان',
      'هيكل مرن ومفتوح يناسب جميع مقاسات المعاصم براحة تامة',
      'نقوش بتلات زهور رقيقة مع إنهاء مصقول بدرجة عالية',
      'مقاوم لتغير اللون مع العناية والوقاية البسيطة'
    ],
    rating: 5.0
  },
  {
    id: 'gold-hammered-cuff',
    slug: 'gold-hammered-cuff',
    name: 'Gold Hammered Cuff Bracelet',
    name_en: 'Gold Hammered Cuff Bracelet',
    name_fr: 'Bracelet Manchette Doré Martelé',
    name_ar: 'سوار معصم ذهبي مطروق',
    price: 50,
    originalPrice: 60,
    category: 'jewelry',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_0000000056f07243a69b598de2723db4.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000e3cc7243a54817cbb4380772.png'
    ],
    description: 'A bold, hand-finished hammered cuff bracelet displaying beautiful organic textures that capture and reflect the light magnificently.',
    description_en: 'A bold, hand-finished hammered cuff bracelet displaying beautiful organic textures that capture and reflect the light magnificently.',
    description_fr: 'Un bracelet manchette martelé audacieux, fini à la main, affichant de belles textures organiques qui capturent et reflètent magnifiquement la lumière.',
    description_ar: 'سوار عريض وجريء، منقوش ومطروق يدوياً ليظهر نسيجاً عضوياً رائعاً يلتقط الضوء ويعكسه ببريق ساحر في كل حركة.',
    details_en: [
      'Textured hammered finish creating stunning multi-angle glow',
      'Elegant wide-band design to make a modern luxury statement',
      'Hypoallergenic gold electroplated brass',
      'Comes packaged in signature blush ribbon box'
    ],
    details_fr: [
      'Finition martelée texturée créant un éclat multidirectionnel superbe',
      'Design élégant à bande large pour une déclaration de luxe moderne',
      'Laiton hypoallergénique galvanisé à l\'or fin',
      'Livré emballé dans la boîte blush signature avec ruban'
    ],
    details_ar: [
      'إنهاء مطروق ومحكم يمنح توهجاً لافتاً من جميع الزوايا',
      'تصميم عريض أنيق يمثل تعبيراً عصرياً عن الرفاهية والأناقة',
      'نحاس فاخر مطلي بالذهب ومضاد تماماً للحساسية',
      'يأتي مغلفاً في صندوق بيل ألور الوردي ذو الشريط الذهبي الأيقوني'
    ],
    rating: 4.8
  },
  {
    id: 'lv-luxury-vanity-case',
    slug: 'lv-luxury-vanity-case',
    name: 'Luxury Vanity Case – Louis Vuitton style',
    name_en: 'Luxury Vanity Case – Louis Vuitton style',
    name_fr: 'Coffret de Toilette de Luxe – Style LV',
    name_ar: 'حقيبة تنظيم مستحضرات التجميل الفاخرة',
    price: 160,
    originalPrice: 180,
    category: 'bags',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/file_00000000800c72468c8653c7a3b90731.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/file_000000001c2c7246a8874bab4a0dd2c8.png'
    ],
    description: 'This gorgeous vanity case is the perfect home for all your high-end cosmetics and jewelry. Made with premium monogrammed vegan leather.',
    description_en: 'This gorgeous vanity case is the perfect home for all your high-end cosmetics and jewelry. Made with premium monogrammed vegan leather, featuring a large mirror and beautifully divided interior structures.',
    description_fr: 'Ce magnifique coffret est l\'écrin parfait pour vos cosmétiques et bijoux haut de gamme. Fabriqué en cuir vegan monogrammé de qualité supérieure.',
    description_ar: 'حقيبة تنظيم أدوات التجميل الرائعة هذه هي الملاذ المثالي لجميع مستحضراتكِ الفاخرة ومجوهراتكِ. مصنوعة من الجلد النباتي الفاخر بلمسة مونوغرام راقية مع مرآة داخلية.',
    details_en: [
      'Monogrammed high-grade water-resistant vegan leather',
      'Double gold zipper closures with brand logo hardware',
      'Built-in elastic makeup brush holders and large mirror',
      'Top sturdy carry handle for effortless travel styling'
    ],
    details_fr: [
      'Cuir vegan monogrammé haut de gamme résistant à l\'eau',
      'Double fermeture éclair dorée avec détails métalliques du logo',
      'Porte-pinceaux élastiques intégrés et grand miroir rectangulaire',
      'Poignée de transport supérieure robuste pour un voyage élégant'
    ],
    details_ar: [
      'جلد نباتي مونوغرام عالي الجودة ومقاوم تام للرطوبة والماء',
      'سحابات ذهبية مزدوجة متينة مع مقابض معدنية فاخرة',
      'أحزمة مرنة مدمجة لتثبيت فرش المكياج مع مرآة مستطيلة كبيرة',
      'مقبض علوي متين لحمل مريح وأنيق أثناء السفر والتنقل'
    ],
    rating: 4.9
  },
  {
    id: 'musk-al-tahara',
    slug: 'musk-al-tahara',
    name: 'Musk Al Tahara by Aqeeq — The Essence of Purity',
    name_en: 'Musk Al Tahara by Aqeeq — The Essence of Purity',
    name_fr: 'Musc Al Tahara par Aqeeq — Essence de Pureté',
    name_ar: 'مسك الطهارة من العقيق — جوهر النقاء',
    price: 50,
    originalPrice: 65,
    category: 'parfumerie',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/image1.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/image2.png'
    ],
    description: 'Experience pure sensory bliss with Musk Al Tahara. Famed for its thick, creamy texture and clean, powdery aroma, it represents ultimate physical and spiritual freshness.',
    description_en: 'Experience pure sensory bliss with Musk Al Tahara. Famed for its thick, creamy texture and clean, powdery aroma, it represents ultimate physical and spiritual freshness.',
    description_fr: 'Vivez un pur bonheur sensoriel avec le Musc Al Tahara. Célèbre pour sa texture riche et crémeuse et son arôme poudré propre, il incarne la fraîcheur ultime.',
    description_ar: 'عشي تجربة النقاء الحقيقي والنعومة الفائقة مع مسك الطهارة الأصلي. يشتهر بقوامه الكريمي الكثيف ورائحته البودرية النظيفة ليعبر عن الانتعاش الروحي المطلق.',
    details_en: [
      'Thick, long-lasting non-alcoholic oil formulation',
      'Delicate white musk scent with soft powdery floral notes',
      'Compact glass applicator bottle with gold filigree collar',
      'Highly valued in Moroccan spiritual routines'
    ],
    details_fr: [
      'Formule d\'huile concentrée sans alcool, épaisse et ultra durable',
      'Parfum délicat de musc blanc avec de douces notes florales poudrées',
      'Flacon applicateur en verre compact avec col en filigrane doré',
      'Hautement apprécié dans les rituels de beauté marocains'
    ],
    details_ar: [
      'تركيبة زيتية كثيفة وخالية تماماً من الكحول تدوم طويلاً جداً',
      'رائحة المسك الأبيض الناعمة مع نغمات زهرية بودرية دافئة',
      'زجاجة تطبيق أنيقة وصغيرة مع طوق ذهبي مزخرف',
      'قيمة أساسية وروحية رفيعة في روتين الجمال المغربي التقليدي'
    ],
    rating: 5.0
  },
  {
    id: 'haiba-incense',
    slug: 'haiba-incense',
    name: 'Prestige "HAIBA" Incense for a Sublime Spirituality',
    name_en: 'Prestige "HAIBA" Incense for a Sublime Spirituality',
    name_fr: 'Encens Prestige "HAIBA" pour une Spiritualité Sublime',
    name_ar: 'بخور الهيبة الفاخر لروحانية سامية',
    price: 30,
    originalPrice: 45,
    category: 'parfumerie',
    images: [
      'https://belleallure.ma/wp-content/uploads/2026/04/bukhoor_2.png',
      'https://belleallure.ma/wp-content/uploads/2026/04/bukhoor_1.png'
    ],
    description: 'Elevate your home space with the warm, rich notes of Prestige "HAIBA" Incense. Crafted with slow-burning premium agarwood (Oud) soaked in fragrant amber.',
    description_en: 'Elevate your home space with the warm, rich notes of Prestige "HAIBA" Incense. Crafted with slow-burning premium agarwood (Oud) soaked in fragrant amber, musk, and pure flower extracts.',
    description_fr: 'Sublimez l\'atmosphère de votre foyer avec les notes riches de l\'encens Prestige "HAIBA". Fabriqué à base de bois d\'agar (Oud) de qualité supérieure infusé d\'ambre et de musc.',
    description_ar: 'عطّري فضاء منزلكِ بالنفحات الدافئة والغنية لبخور الهيبة الفاخر. مصنوع من خشب العود الطبيعي الفاخر المنقوع في العنبر الدافئ والمسك ومستخلصات الزهور النقية.',
    details_en: [
      'Slow-burning compressed incense chips',
      'Deeply aromatic and purifying notes for an inviting spiritual environment',
      'Sealed in a majestic golden container to retain complete freshness',
      'Ideal for standard and electric burners (mabkhara)'
    ],
    details_fr: [
      'Copeaux d\'encens compressés à combustion lente et régulière',
      'Notes profondément aromatiques et purifiantes pour un foyer accueillant',
      'Scellé dans un majestueux récipient doré pour préserver la fraîcheur',
      'Idéal pour les brûleurs d\'encens traditionnels et électriques (mabkhara)'
    ],
    details_ar: [
      'رقائق بخور مضغوطة بطيئة الاحتراق ومستمرة الفعالية',
      'نغمات عطرية عميقة ومطهرة تمنح أجواء ترحيبية وروحية هادئة',
      'محفوظ في وعاء ذهبي مهيب للحفاظ على كامل الرائحة والجودة',
      'مثالي تماماً للمباخر التقليدية بالفحم والمباخر الكهربائية الحديثة'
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
    comment_en: 'A pure marvel! The Symbol of Elegance watch is even more dazzling in real life. The blush and gold packaging is extremely neat, ideal for gifting.',
    comment_fr: 'Une pure merveille ! La montre Symbol of Elegance est encore plus éblouissante en vrai. L’emballage blush et or est très soigné, idéal pour offrir.',
    comment_ar: 'روعة حقيقية! ساعة رمز الأناقة أكثر بريقاً وجمالاً على الواقع. التغليف الوردي والذهبي غاية في الرقي والإتقان، مثالية كهدية فاخرة.',
    tag: 'Boutique Favorite',
    tag_en: 'Boutique Favorite',
    tag_fr: 'Coup de Cœur',
    tag_ar: 'المفضل في البوتيك'
  },
  {
    id: 'r2',
    name: 'Khadija B.',
    rating: 5,
    comment: 'Le bracelet Golden Floral Cuff est magnifique, léger et s’ajuste facilement. Je reçois des compliments à chaque fois que je le porte ! Service très réactif.',
    comment_en: 'The Golden Floral Cuff bracelet is beautiful, lightweight, and easily adjustable. I get compliments every time I wear it! Very responsive customer service.',
    comment_fr: 'Le bracelet Golden Floral Cuff est magnifique, léger et s’ajuste facilement. Je reçois des compliments à chaque fois que je le porte ! Service très réactif.',
    comment_ar: 'سوار الوردة الذهبية رائع للغاية، خفيف على المعصم ومرن في المقاس. أحصل على الكثير من الإعجاب في كل مرة أرتديه! خدمة ممتازة وسريعة.',
    tag: 'Trusted Review',
    tag_en: 'Trusted Review',
    tag_fr: 'Avis Vérifié',
    tag_ar: 'تقييم موثوق'
  },
  {
    id: 'r3',
    name: 'Meriem O.',
    rating: 5,
    comment: 'Le Musk Al Tahara sent extrêmement bon et tient toute la journée. Une texture crémeuse de grande qualité. Je commanderai à nouveau sans hésiter.',
    comment_en: 'Musk Al Tahara smells extremely good and lasts all day long. A creamy texture of very high quality. I will order again without hesitation.',
    comment_fr: 'Le Musk Al Tahara sent extrêmement bon et tient toute la journée. Une texture crémeuse de grande qualité. Je commanderai à nouveau sans hésiter.',
    comment_ar: 'مسك الطهارة رائحته زكية وثابتة طوال اليوم. قوام كريمي رائع وجودة ممتازة، سأعيد الطلب بكل تأكيد دون تردد.',
    tag: 'Five-Star Note',
    tag_en: 'Five-Star Note',
    tag_fr: 'Note 5 Étoiles',
    tag_ar: 'علامة كاملة'
  },
  {
    id: 'r4',
    name: 'Zineb K.',
    rating: 5,
    comment: 'La valise de toilette Louis Vuitton style est juste parfaite ! Elle est spacieuse, solide et le miroir intégré est tellement pratique en voyage.',
    comment_en: 'The Louis Vuitton style vanity case is just perfect! It is spacious, sturdy, and the built-in mirror is so practical during travels.',
    comment_fr: 'La valise de toilette Louis Vuitton style est juste parfaite ! Elle est spacieuse, solide et le miroir intégré est tellement pratique en voyage.',
    comment_ar: 'حقيبة تنظيم المكياج مذهلة بكل المعايير! واسعة جداً، متينة، والمرآة المدمجة عملية ومريحة للغاية أثناء السفر والتنقل.',
    tag: 'Highly Recommended',
    tag_en: 'Highly Recommended',
    tag_fr: 'Recommandé',
    tag_ar: 'نوصي به بشدة'
  },
  {
    id: 'r5',
    name: 'Fatim-Zahra M.',
    rating: 4,
    comment: 'J’ai acheté la montre Daniel Wellington carrée en or rose. Très raffinée et agréable à porter. La livraison à Marrakech a pris 2 jours.',
    comment_en: 'I purchased the square Daniel Wellington rose gold watch. Very refined and comfortable to wear. Delivery to Marrakech took 2 days.',
    comment_fr: 'J’ai acheté la montre Daniel Wellington carrée en or rose. Très raffinée et agréable à porter. La livraison à Marrakech a pris 2 jours.',
    comment_ar: 'لقد اقتنيت ساعة دانيال ويلينغتون المربعة باللون الذهبي الوردي. راقية جداً في اللبس والتوصيل لمراكش استغرق يومين فقط.',
    tag: 'Verified Purchase',
    tag_en: 'Verified Purchase',
    tag_fr: 'Achat Vérifié',
    tag_ar: 'شراء مؤكد'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Do you offer nationwide delivery?',
    question_en: 'Do you offer nationwide delivery?',
    question_fr: 'Proposez-vous la livraison dans tout le Maroc ?',
    question_ar: 'هل توفرون التوصيل لجميع المدن المغربية ؟',
    answer: 'Yes! We deliver to all cities across Morocco (including Casablanca, Rabat, Marrakech, Tangier, Agadir, Fez, and Oujda) directly to your home address.',
    answer_en: 'Yes! We deliver to all cities across Morocco (including Casablanca, Rabat, Marrakech, Tangier, Agadir, Fez, and Oujda) directly to your home address.',
    answer_fr: 'Oui ! Nous livrons dans toutes les villes du Maroc (notamment Casablanca, Rabat, Marrakech, Tanger, Agadir, Fès, et Oujda) directement à votre adresse résidentielle.',
    answer_ar: 'نعم بكل تأكيد! نحن نوصل لجميع مدن وقرى المملكة المغربية (بما فيها الدار البيضاء، الرباط، مراكش، طنجة، أكادير، فاس، ووجدة) مباشرة حتى باب منزلكِ.'
  },
  {
    question: 'How long does delivery take?',
    question_en: 'How long does delivery take?',
    question_fr: 'Combien de temps prend la livraison ?',
    question_ar: 'كم يستغرق التوصيل عادةً ؟',
    answer: 'Standard delivery takes between 24 to 48 hours for major cities, and up to 3 days for remote areas.',
    answer_en: 'Standard delivery takes between 24 to 48 hours for major cities, and up to 3 days for remote areas.',
    answer_fr: 'La livraison standard prend entre 24 et 48 heures pour les grandes villes, et jusqu\'à 3 jours pour les zones plus éloignées.',
    answer_ar: 'يستغرق التوصيل القياسي بين 24 إلى 48 ساعة للمدن الرئيسية الكبرى، ويصل إلى 3 أيام كحد أقصى للمناطق البعيدة.'
  },
  {
    question: 'Can I order through WhatsApp?',
    question_en: 'Can I order through WhatsApp?',
    question_fr: 'Puis-je commander par WhatsApp ?',
    question_ar: 'هل يمكنني الطلب مباشرةً عبر الواتساب ؟',
    answer: 'Absolutely! Click the floating WhatsApp button or the link in the contact section to chat with us, and we will process your order manually.',
    answer_en: 'Absolutely! Click the floating WhatsApp button or the link in the contact section to chat with us, and we will process your order manually.',
    answer_fr: 'Absolument ! Cliquez sur le bouton WhatsApp flottant ou sur le lien dans la section contact pour discuter avec nous, et nous traiterons votre commande manuellement.',
    answer_ar: 'بكل سرور! يمكنكِ الضغط على زر الواتساب العائم في أسفل الشاشة أو الرابط في صفحة الاتصال للتحدث معنا مباشرةً، وسنسجل طلبكِ يدوياً بكل سهولة.'
  },
  {
    question: 'Do you restock sold-out items?',
    question_en: 'Do you restock sold-out items?',
    question_fr: 'Réapprovisionnez-vous les articles en rupture de stock ?',
    question_ar: 'هل تعيدون توفير المنتجات التي نفدت ؟',
    answer: 'As our items are curated boutique selections, many are limited editions. However, high-demand items are frequently restocked. Contact us on WhatsApp for alerts.',
    answer_en: 'As our items are curated boutique selections, many are limited editions. However, high-demand items are frequently restocked. Contact us on WhatsApp for alerts.',
    answer_fr: 'Comme nos pièces sont des sélections exclusives de la boutique, beaucoup sont en édition limitée. Cependant, les articles très demandés sont fréquemment réapprovisionnés. Contactez-nous sur WhatsApp pour être alerté.',
    answer_ar: 'بما أن معروضاتنا هي قطع منسقة ومختارة بعناية من البوتيك، فإن الكثير منها يأتي في إصدارات محدودة. ومع ذلك، نعيد توفير القطع ذات الطلب المرتفع باستمرار. تواصلوا معنا على الواتساب لمعرفة حالة التوفر.'
  },
  {
    question: 'Are your pieces carefully selected?',
    question_en: 'Are your pieces carefully selected?',
    question_fr: 'Vos pièces sont-elles soigneusement sélectionnées ?',
    question_ar: 'هل تختارون المعروضات بمعايير خاصة ؟',
    answer: 'Yes. Every piece in our boutique undergoes strict selection criteria for quality, finish, and modesty alignment to ensure it fits our high-end modest standards.',
    answer_en: 'Yes. Every piece in our boutique undergoes strict selection criteria for quality, finish, and modesty alignment to ensure it fits our high-end modest standards.',
    answer_fr: 'Oui. Chaque pièce de notre boutique est soumise à des critères de sélection stricts pour sa qualité, ses finitions et son alignement avec nos valeurs d\'élégance pudique.',
    answer_ar: 'نعم. تخضع كل قطعة في البوتيك لمعايير اختيار دقيقة وصارمة تخص الجودة، دقة الإنهاء والجمال المحتشم، لنضمن تماشيها التام مع قيم الرقي والأناقة الوقورة.'
  },
  {
    question: 'Do you offer gift-ready packaging?',
    question_en: 'Do you offer gift-ready packaging?',
    question_fr: 'Proposez-vous un emballage prêt à offrir ?',
    question_ar: 'هل توفرون تغليفاً جاهزاً للإهداء ؟',
    answer: 'Every order comes inside our gorgeous signature Belle Allure gift wrapping with soft blush ribbons and gold accents at no extra cost.',
    answer_en: 'Every order comes inside our gorgeous signature Belle Allure gift wrapping with soft blush ribbons and gold accents at no extra cost.',
    answer_fr: 'Chaque commande est présentée dans notre magnifique emballage signature Belle Allure avec de doux rubans poudrés et des touches dorées, sans frais supplémentaires.',
    answer_ar: 'بالتأكيد. كل طلبية نرسلها تأتي مغلفة بالكامل داخل صناديق الإهداء الفاخرة والأيقونية الخاصة بـ بيل ألور، مع أشرطة وردية ناعمة ولمسات ذهبية أنيقة دون أي تكاليف إضافية.'
  }
];

export const GALLERY_PHOTOS: string[] = [
  'https://belleallure.ma/wp-content/uploads/2026/04/1-1-scaled.jpeg',
  'https://belleallure.ma/wp-content/uploads/2026/04/1-3-scaled.jpeg',
  'https://belleallure.ma/wp-content/uploads/2026/04/1-5.jpeg',
  'https://belleallure.ma/wp-content/uploads/2026/04/1-4-scaled.jpeg',
  'https://belleallure.ma/wp-content/uploads/2026/04/1-2-scaled.jpeg'
];

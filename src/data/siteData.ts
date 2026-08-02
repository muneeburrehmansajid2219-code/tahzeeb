import { SpecialOffer, Review, GalleryItem } from '../types';

export const HERO_BG_IMAGE = '/src/assets/images/tahzeeb_hero_bg_1784715211519.jpg';
export const SIGNATURE_CAKE_IMAGE = '/src/assets/images/tahzeeb_signature_cake_1784715229618.jpg';

export const STATS = [
  { value: '15+', label: 'Years Experience', sub: 'Est. 2008 in Pakistan' },
  { value: '120+', label: 'Menu Items', sub: 'Freshly Baked Daily' },
  { value: '50000+', label: 'Happy Customers', sub: 'Across Islamabad & Lahore' },
  { value: '4.9★', label: 'Average Rating', sub: 'From 12,000+ Reviews' },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-01',
    title: '20% OFF All Signature Cakes',
    badge: 'LIMITED TIME COUPON',
    code: 'TAHZEEB20',
    description: 'Enjoy a 20% flat discount on all Belgian Fudge, Lotus Biscoff & Red Velvet cakes when ordering online.',
    originalPrice: 2450,
    offerPrice: 1960,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    category: 'cakes'
  },
  {
    id: 'offer-02',
    title: 'Tahzeeb Grand Family Feast Deal',
    badge: 'BEST VALUE SAVINGS',
    code: 'FAMILYFEAST',
    description: '1 Large Gourmet Crown Pizza + 2 Double Angus Smash Burgers + 1 Loaded Chili Fries + 1.5L Beverage.',
    originalPrice: 5150,
    offerPrice: 3990,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    category: 'pizza'
  },
  {
    id: 'offer-03',
    title: 'Gourmet Double Burger Combo',
    badge: 'LUNCH & DINNER DEAL',
    code: 'BURGERCOMBO',
    description: '1 Smoked Double Angus Burger + 1 Crispy Jalapeño Zinger + Gourmet Crinkle Fries + 2 Chilled Soft Drinks.',
    originalPrice: 2980,
    offerPrice: 2350,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    category: 'burgers'
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'Sparkles',
    title: '100% Fresh Ingredients',
    description: 'We source pure Grade-A French butter, Belgian dark chocolate, and organic local dairy every morning.'
  },
  {
    icon: 'Truck',
    title: 'Express 30-Min Delivery',
    description: 'Temperature-controlled insulated delivery boxes ensure your cakes and meals arrive piping hot & fresh.'
  },
  {
    icon: 'Award',
    title: 'Master Bakers & Chefs',
    description: 'Our culinary team brings over 15 years of international pastry & Italian stone-oven pizza heritage.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Hygiene & Quality Certified',
    description: 'Strict ISO 22000 hygiene standards, state-of-the-art sterile baking facilities, and 100% Halal certification.'
  },
  {
    icon: 'Tag',
    title: 'Affordable Luxury Prices',
    description: 'World-class gourmet baking and fine dining pricing that gives every customer unrivaled premium value.'
  },
  {
    icon: 'Cake',
    title: 'Custom Artisan Design',
    description: 'Custom cake artistry team to turn your wedding, birthday, and corporate dreams into edible masterpieces.'
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-01',
    customerName: 'Ayesha Chaudhry',
    location: 'F-7, Islamabad',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review: 'Tahzeeb is synonymous with perfection in Pakistan. Their Belgium Fudge cake has been our family birthday staple for over 10 years! The online order arrived impeccably packed with gold leaf intact.',
    date: '2 days ago',
    verifiedBuyer: true,
    dishName: 'Royal Belgium Fudge Cake'
  },
  {
    id: 'rev-02',
    customerName: 'Hamza Malik',
    location: 'Gulberg III, Lahore',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review: 'The Crown Crust Mughlai Chicken Pizza is out of this world! Melted cheese stuffed right in the crown crust with authentic charcoal aroma. Fast delivery and piping hot. 10/10 recommendation!',
    date: '5 days ago',
    verifiedBuyer: true,
    dishName: 'Crown Crust Mughlai Pizza'
  },
  {
    id: 'rev-03',
    customerName: 'Dr. Sarah Khan',
    location: 'Blue Area, Islamabad',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review: 'We ordered our 3-tier custom wedding cake from Tahzeeb last month. Not only was it breathtakingly beautiful with hand-crafted flowers, but every single guest complimented the flavor!',
    date: '1 week ago',
    verifiedBuyer: true,
    dishName: 'Monarch 3-Tier Wedding Cake'
  },
  {
    id: 'rev-04',
    customerName: 'Zain Ul Abideen',
    location: 'DHA Phase 5, Lahore',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review: 'The Smoked Double Angus Smash burger paired with Zafrani Karak Chai is my favorite late-night luxury treat. Tahzeeb never fails to maintain top-tier consistency!',
    date: '2 weeks ago',
    verifiedBuyer: true,
    dishName: 'Smoked Double Smash Burger'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Handcrafted Chocolate Truffle Glaze',
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'gal-02',
    title: 'Wood-Fired Pizza Kitchen Live',
    category: 'Savories',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'gal-03',
    title: 'Tahzeeb Flagship Islamabad Lounge',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'gal-04',
    title: 'Royal Wedding Cake Display',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'gal-05',
    title: 'Artisan Espresso Bar & Roastery',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'gal-06',
    title: 'Fresh French Croissants Counter',
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80'
  },
];

export const CONTACT_INFO = {
  brandName: 'Tahzeeb Bakery & Restaurant',
  tagline: 'Fresh Cakes, Gourmet Food & Royal Taste Since 2008',
  phonePrimary: '+92 (51) 111 111 824',
  phoneSecondary: '+92 (300) 8521978',
  whatsapp: '+923008521978',
  email: 'info@tahzeebbakery.com',
  ordersEmail: 'orders@tahzeeb.com',
  locations: [
    {
      city: 'Islamabad (Flagship)',
      address: 'Plot 12-A, F-7 Markaz, Main Jinnah Super, Islamabad, Pakistan',
      hours: '8:00 AM - 12:00 Midnight (Open All 7 Days)'
    },
    {
      city: 'Lahore Branch',
      address: '92-B, Main Boulevard, Gulberg III, Lahore, Pakistan',
      hours: '8:00 AM - 1:00 AM (Open All 7 Days)'
    }
  ]
};

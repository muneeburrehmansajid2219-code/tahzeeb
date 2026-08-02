import { MenuItem, CategoryId, Category } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Menu' },
  { id: 'cakes', name: 'Artisan Cakes' },
  { id: 'birthday-cakes', name: 'Birthday Cakes' },
  { id: 'wedding-cakes', name: 'Wedding Cakes' },
  { id: 'custom-cakes', name: 'Custom Cakes' },
  { id: 'pizza', name: 'Gourmet Pizza' },
  { id: 'burgers', name: 'Handcrafted Burgers' },
  { id: 'sandwiches', name: 'Club & Panini Sandwiches' },
  { id: 'fries', name: 'Loaded Fries' },
  { id: 'pasta', name: 'Italian Pasta' },
  { id: 'coffee', name: 'Specialty Coffee' },
  { id: 'tea', name: 'Artisan Tea & Chai' },
  { id: 'cold-drinks', name: 'Mocktails & Cold Drinks' },
  { id: 'desserts', name: 'Fine Desserts & Pastries' },
  { id: 'ice-cream', name: 'Gelato & Ice Cream' },
];

/**
 * INITIAL MENU SEED DATA FOR FIRESTORE "menu" COLLECTION
 * Each item contains: name, category, description, price, image, available, featured
 */
export const INITIAL_MENU_SEED: MenuItem[] = [
  // CAKES
  {
    id: 'cake-01',
    name: 'Tahzeeb Royal Belgium Fudge Cake',
    category: 'cakes',
    categoryLabel: 'Artisan Cakes',
    description: 'Our signature dark Belgian chocolate fudge cake layered with rich ganache, gold dust finish, and cocoa nibs.',
    price: 2450,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 342,
    prepTime: '20 mins',
    weightOrSize: '2 Lbs',
    options: [
      { label: 'Standard 2 Lbs', priceModifier: 0 },
      { label: 'Large 4 Lbs', priceModifier: 2200 },
      { label: 'Grand 6 Lbs', priceModifier: 4200 }
    ],
    tags: ['Signature', 'Best Seller', 'Dark Chocolate']
  },
  {
    id: 'cake-02',
    name: 'Red Velvet Royale',
    category: 'cakes',
    categoryLabel: 'Artisan Cakes',
    description: 'Velvety crimson layers with authentic Philadelphia cream cheese frosting and white chocolate curls.',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    isPopular: true,
    rating: 4.8,
    reviewCount: 215,
    prepTime: '15 mins',
    weightOrSize: '2 Lbs',
    options: [
      { label: '2 Lbs', priceModifier: 0 },
      { label: '4 Lbs', priceModifier: 2000 }
    ],
    tags: ['Cream Cheese', 'Classic']
  },
  {
    id: 'cake-03',
    name: 'Nutella Ferrero Mousse Cake',
    category: 'cakes',
    categoryLabel: 'Artisan Cakes',
    description: 'Decadent Nutella hazelnut mousse infused with crushed Ferrero Rocher pralines and roasted almonds.',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    isBestseller: true,
    rating: 5.0,
    reviewCount: 410,
    prepTime: '25 mins',
    weightOrSize: '2.5 Lbs',
    options: [
      { label: '2.5 Lbs', priceModifier: 0 },
      { label: '4 Lbs', priceModifier: 2400 }
    ],
    tags: ['Nutella', 'Ferrero', 'Chef Special']
  },
  {
    id: 'cake-04',
    name: 'Fresh Mango Cream Cake (Seasonal)',
    category: 'cakes',
    categoryLabel: 'Artisan Cakes',
    description: 'Light sponge layered with fresh Chaunsa mango chunks and chantilly whipped cream.',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    rating: 4.7,
    reviewCount: 180,
    prepTime: '15 mins',
    weightOrSize: '2 Lbs',
    tags: ['Fresh Fruit', 'Seasonal']
  },
  {
    id: 'cake-05',
    name: 'Lotus Biscoff Crunch Cake',
    category: 'cakes',
    categoryLabel: 'Artisan Cakes',
    description: 'Spiced caramel biscuit base, biscoff spread cream cheese swirl, topped with caramelized Lotus biscuits.',
    price: 2650,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isNew: true,
    rating: 4.9,
    reviewCount: 195,
    prepTime: '20 mins',
    weightOrSize: '2 Lbs',
    tags: ['Lotus Biscoff', 'Trending']
  },

  // BIRTHDAY CAKES
  {
    id: 'bday-01',
    name: 'Gold Leaf Celebration Birthday Cake',
    category: 'birthday-cakes',
    categoryLabel: 'Birthday Cakes',
    description: 'Customizable birthday cake decorated with 24K edible gold leaf, French macaroons, and personal acrylic cake topper.',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 156,
    prepTime: '4 hours',
    weightOrSize: '3 Lbs',
    options: [
      { label: '3 Lbs Standard', priceModifier: 0 },
      { label: '5 Lbs Double Tier', priceModifier: 3000 }
    ],
    tags: ['Custom Name Topper', 'Birthday Special']
  },
  {
    id: 'bday-02',
    name: 'Confetti Rainbow Fun Birthday Cake',
    category: 'birthday-cakes',
    categoryLabel: 'Birthday Cakes',
    description: 'Six colorful sponge layers with vanilla buttercream and rainbow sprinkles. Loved by kids and adults alike.',
    price: 2700,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    rating: 4.8,
    reviewCount: 98,
    prepTime: '3 hours',
    weightOrSize: '3 Lbs',
    tags: ['Kids Favorite', 'Celebration']
  },

  // WEDDING CAKES
  {
    id: 'wedding-01',
    name: 'Tahzeeb Monarch 3-Tier Wedding Cake',
    category: 'wedding-cakes',
    categoryLabel: 'Wedding Cakes',
    description: 'Hand-sculpted fondant floral cascade with champagne sponge, white truffles, and delicate pearl detailing.',
    price: 14500,
    image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    rating: 5.0,
    reviewCount: 64,
    prepTime: '24 hours',
    weightOrSize: '10 Lbs (3 Tiers)',
    tags: ['Luxury Wedding', 'Handmade Flowers']
  },
  {
    id: 'wedding-02',
    name: 'Nude Floral Botanical Wedding Cake',
    category: 'wedding-cakes',
    categoryLabel: 'Wedding Cakes',
    description: 'Semi-naked 2-tier rustic cake adorned with fresh organic roses, berries, and salted caramel drip.',
    price: 9800,
    image: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    rating: 4.9,
    reviewCount: 42,
    prepTime: '12 hours',
    weightOrSize: '6 Lbs (2 Tiers)',
    tags: ['Botanical', 'Rustic Elegance']
  },

  // CUSTOM CAKES
  {
    id: 'custom-01',
    name: 'Bespoke Theme & Character Custom Cake',
    category: 'custom-cakes',
    categoryLabel: 'Custom Cakes',
    description: 'Crafted to your exact vision: corporate logos, character 3D sculpting, or luxury brand themes.',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    rating: 4.9,
    reviewCount: 88,
    prepTime: '1 day notice',
    weightOrSize: 'Starts from 3 Lbs',
    tags: ['Bespoke', '3D Sculpted']
  },

  // PIZZA
  {
    id: 'pizza-01',
    name: 'Tahzeeb Supreme Gourmet Pizza',
    category: 'pizza',
    categoryLabel: 'Gourmet Pizza',
    description: 'Signature sourdough crust, smoked chicken fajita, beef pepperoni, mushrooms, bell peppers, extra mozzarella & secret herb garlic oil.',
    price: 1850,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 512,
    prepTime: '20 mins',
    options: [
      { label: 'Medium 10"', priceModifier: 0 },
      { label: 'Large 13"', priceModifier: 550 },
      { label: 'Family Stuffed Crust 16"', priceModifier: 1100 }
    ],
    tags: ['Signature Crust', 'Loaded']
  },
  {
    id: 'pizza-02',
    name: 'Crown Crust Mughlai Chicken Tikka',
    category: 'pizza',
    categoryLabel: 'Gourmet Pizza',
    description: 'Charcoal grilled chicken tikka cubes, pickled red onions, green chilies, creamy garlic crown pockets stuffed with molten cheese.',
    price: 1950,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    isBestseller: true,
    rating: 4.8,
    reviewCount: 389,
    prepTime: '25 mins',
    options: [
      { label: 'Medium 10"', priceModifier: 0 },
      { label: 'Large 13"', priceModifier: 600 }
    ],
    tags: ['Pakistani Flavor', 'Crown Crust']
  },
  {
    id: 'pizza-03',
    name: 'Truffle Mushroom & Four Cheese Pizza',
    category: 'pizza',
    categoryLabel: 'Gourmet Pizza',
    description: 'Wild forest mushrooms, black truffle oil drip, ricotta, gorgonzola, parmesan, and aged mozzarella on wood-fired thin crust.',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    rating: 4.7,
    reviewCount: 140,
    prepTime: '18 mins',
    tags: ['Vegetarian', 'Truffle Oil']
  },

  // BURGERS
  {
    id: 'burger-01',
    name: 'Tahzeeb Smoked Double Smash Burger',
    category: 'burgers',
    categoryLabel: 'Handcrafted Burgers',
    description: 'Two smash Angus beef patties, double melted cheddar, crispy smoked turkey bacon, caramelized onions, secret house sauce on artisan brioche.',
    price: 1250,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 430,
    prepTime: '15 mins',
    options: [
      { label: 'Single Patty Burger', priceModifier: -300 },
      { label: 'Double Patty (Original)', priceModifier: 0 },
      { label: 'Make it a Meal (+Fries & Drink)', priceModifier: 350 }
    ],
    tags: ['Angus Beef', 'Brioche Bun']
  },
  {
    id: 'burger-02',
    name: 'Fiery Jalapeño Crispy Zinger',
    category: 'burgers',
    categoryLabel: 'Handcrafted Burgers',
    description: 'Golden fried chicken breast fillet dredged in spiced buttermilk batter, pickled jalapeños, siracha mayo, crispy iceberg.',
    price: 980,
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    rating: 4.8,
    reviewCount: 310,
    prepTime: '15 mins',
    tags: ['Crispy Chicken', 'Spicy']
  },

  // SANDWICHES
  {
    id: 'sandwich-01',
    name: 'Tahzeeb Special Grilled Club Sandwich',
    category: 'sandwiches',
    categoryLabel: 'Club & Panini Sandwiches',
    description: 'Triple decker sandwich packed with roasted chicken breast, fried egg, cheddar slice, tomatoes, cucumber, honey mustard, served with steak fries.',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 275,
    prepTime: '15 mins',
    tags: ['Classic Club', 'Includes Fries']
  },

  // FRIES
  {
    id: 'fries-01',
    name: 'Loaded Chili Cheese & Bacon Fries',
    category: 'fries',
    categoryLabel: 'Loaded Fries',
    description: 'Golden thick-cut crinkle fries smothered in spicy minced beef chili, molten cheddar sauce, jalapeño slices, and green onions.',
    price: 750,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    isBestseller: true,
    rating: 4.8,
    reviewCount: 195,
    prepTime: '10 mins',
    tags: ['Loaded', 'Cheesy']
  },

  // PASTA
  {
    id: 'pasta-01',
    name: 'Creamy Tuscan Grilled Chicken Fettuccine',
    category: 'pasta',
    categoryLabel: 'Italian Pasta',
    description: 'Al dente fettuccine tossed in rich garlic parmesan cream, sun-dried tomatoes, spinach, topped with grilled cajun chicken breast.',
    price: 1450,
    image: 'https://images.unsplash.com/photo-1621996346565-e3def6166739?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 220,
    prepTime: '20 mins',
    tags: ['Parmesan Cream', 'Italian']
  },

  // COFFEE
  {
    id: 'coffee-01',
    name: 'Gold Dust Hazelnut Cappuccino',
    category: 'coffee',
    categoryLabel: 'Specialty Coffee',
    description: 'Freshly pulled 100% Arabica espresso beans, steamed velvet microfoam, roasted hazelnut syrup, dusted with edible gold powder.',
    price: 580,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 310,
    prepTime: '5 mins',
    options: [
      { label: 'Hot Cappuccino', priceModifier: 0 },
      { label: 'Iced Hazelnut Latte', priceModifier: 50 },
      { label: 'Extra Espresso Shot', priceModifier: 120 }
    ],
    tags: ['100% Arabica', 'Signature Coffee']
  },

  // TEA
  {
    id: 'tea-01',
    name: 'Karak Zafrani Elaichi Chai',
    category: 'tea',
    categoryLabel: 'Artisan Tea & Chai',
    description: 'Slow-simmered whole milk chai with crushed green cardamom, Kashmiri saffron strands, and jaggery sweetness.',
    price: 320,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    isBestseller: true,
    rating: 5.0,
    reviewCount: 480,
    prepTime: '5 mins',
    tags: ['Authentic Saffron', 'Karak Chai']
  },

  // COLD DRINKS
  {
    id: 'cold-drinks-01',
    name: 'Electric Blue Mint Mojito',
    category: 'cold-drinks',
    categoryLabel: 'Mocktails & Cold Drinks',
    description: 'Refreshing sparkling mocktail infused with blue curacao, freshly bruised mint leaves, key lime juice, and crushed ice.',
    price: 490,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    rating: 4.7,
    reviewCount: 160,
    prepTime: '5 mins',
    tags: ['Refreshing', 'Chilled']
  },

  // DESSERTS
  {
    id: 'dessert-01',
    name: 'Warm Belgian Chocolate Fondant Lava',
    category: 'desserts',
    categoryLabel: 'Fine Desserts & Pastries',
    description: 'Freshly baked chocolate molten lava cake with liquid gold chocolate center, served with Madagascan vanilla gelato.',
    price: 890,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 290,
    prepTime: '12 mins',
    tags: ['Molten Chocolate', 'Served Warm']
  },
  {
    id: 'dessert-02',
    name: 'French Butter Croissant & Pain au Chocolat',
    category: 'desserts',
    categoryLabel: 'Fine Desserts & Pastries',
    description: 'Flaky 81-layer Normandy butter puff pastries baked fresh every morning at 7 AM.',
    price: 420,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: false,
    rating: 4.8,
    reviewCount: 175,
    prepTime: 'Ready',
    tags: ['Fresh Bakery', 'French Butter']
  },

  // ICE CREAM
  {
    id: 'icecream-01',
    name: 'Artisan Pistachio Saffron Gelato',
    category: 'ice-cream',
    categoryLabel: 'Gelato & Ice Cream',
    description: 'Handcrafted Italian gelato with Iranian roasted pistachios, saffron infusion, and gold leaf flake on handmade waffle cone.',
    price: 650,
    image: 'https://images.unsplash.com/photo-1560008511-11c63416e52d?auto=format&fit=crop&w=800&q=80',
    available: true,
    featured: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 230,
    prepTime: '5 mins',
    tags: ['Pistachio', 'Gelato']
  }
];

// Fallback alias
export const MENU_ITEMS = INITIAL_MENU_SEED;

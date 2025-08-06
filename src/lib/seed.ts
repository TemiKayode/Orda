// IMPORTANT: This script is intended to be run from the command line, not from the browser.
// It uses the Supabase Admin client to bypass RLS policies.
// To run this script, you need to have the SUPABASE_SERVICE_ROLE_KEY environment variable set.
// You can run this script using the command: `npx tsx src/lib/seed.ts`

import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('Supabase URL or Service Role Key is not defined in the environment variables.');
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// The admin client can bypass RLS.
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const restaurants = [
    {
        id: 'mama-kitchen',
        name: 'Mama\'s Kitchen',
        image_url: 'https://placehold.co/600x400.png',
        cuisine: 'Nigerian Cuisine',
        rating: 4.7,
        delivery_time_minutes: 30,
        price_range: '$$',
        is_featured: true,
        type: 'restaurant',
    },
    {
        id: 'the-chop-house',
        name: 'The Chop House',
        image_url: 'https://placehold.co/600x400.png',
        cuisine: 'Grill & Steaks',
        rating: 4.5,
        delivery_time_minutes: 45,
        price_range: '$$$',
        is_featured: true,
        type: 'restaurant',
    },
    {
        id: 'shopeasy-supermarket',
        name: 'ShopEasy Supermarket',
        image_url: 'https://placehold.co/600x400.png',
        cuisine: 'Groceries & Household',
        rating: 4.8,
        delivery_time_minutes: 25,
        price_range: '$',
        is_featured: false,
        type: 'supermarket',
    },
    {
        id: 'healthfirst-pharmacy',
        name: 'HealthFirst Pharmacy',
        image_url: 'https://placehold.co/600x400.png',
        cuisine: 'Medicine & Health',
        rating: 4.9,
        delivery_time_minutes: 20,
        price_range: '$$',
        is_featured: false,
        type: 'pharmacy',
    },
    {
        id: 'fast-parcel',
        name: 'Fast Parcel Couriers',
        image_url: 'https://placehold.co/600x400.png',
        cuisine: 'Local delivery service',
        rating: 4.6,
        delivery_time_minutes: 60,
        price_range: '$$',
        is_featured: false,
        type: 'courier',
    }
];

const menuItems = [
    // Mama's Kitchen
    { restaurant_id: 'mama-kitchen', name: 'Jollof Rice', description: 'Smoky party jollof rice served with your choice of protein.', price: 1500, category: 'Main Dishes', image_url: 'https://placehold.co/150x150.png' },
    { restaurant_id: 'mama-kitchen', name: 'Suya', description: 'Spicy grilled beef skewers.', price: 2500, category: 'Sides', image_url: 'https://placehold.co/150x150.png' },
    { restaurant_id: 'mama-kitchen', name: 'Egusi Soup', description: 'Melon seed soup with assorted meat.', price: 2000, category: 'Soups', image_url: 'https://placehold.co/150x150.png' },

    // The Chop House
    { restaurant_id: 'the-chop-house', name: 'Ribeye Steak', description: '300g Ribeye steak served with a side of mashed potatoes.', price: 8500, category: 'Steaks', image_url: 'https://placehold.co/150x150.png' },
    { restaurant_id: 'the-chop-house', name: 'Grilled Chicken Wings', description: 'A dozen spicy grilled chicken wings.', price: 4500, category: 'Appetizers', image_url: 'https://placehold.co/150x150.png' },

    // ShopEasy Supermarket
    { restaurant_id: 'shopeasy-supermarket', name: 'Fresh Tomatoes (1kg)', description: 'Locally sourced fresh tomatoes.', price: 800, category: 'Produce', image_url: 'https://placehold.co/150x150.png' },
    { restaurant_id: 'shopeasy-supermarket', name: 'Indomie Noodles (Carton)', description: 'A carton of instant noodles.', price: 3500, category: 'Pantry', image_url: 'https://placehold.co/150x150.png' },

    // HealthFirst Pharmacy
    { restaurant_id: 'healthfirst-pharmacy', name: 'Painkillers (500mg)', description: 'Pack of 20 paracetamol tablets.', price: 500, category: 'Over-the-counter', image_url: 'https://placehold.co/150x150.png' },
    { restaurant_id: 'healthfirst-pharmacy', name: 'Vitamin C (1000mg)', description: 'Bottle of 100 Vitamin C tablets.', price: 1200, category: 'Vitamins', image_url: 'https://placehold.co/150x150.png' },
];

async function seedDatabase() {
  console.log('Seeding database...');
  
  // Clear existing data
  console.log('Deleting existing menu items...');
  const { error: deleteMenuError } = await supabase.from('menu_items').delete().neq('id', 0);
  if (deleteMenuError) {
      console.error('Error deleting menu items:', deleteMenuError);
      return;
  }
  
  console.log('Deleting existing restaurants...');
  const { error: deleteRestaurantError } = await supabase.from('restaurants').delete().neq('id', 0);
   if (deleteRestaurantError) {
      console.error('Error deleting restaurants:', deleteRestaurantError);
      return;
  }

  // Insert new data
  console.log('Inserting restaurants...');
  const { data: restaurantData, error: restaurantError } = await supabase.from('restaurants').insert(restaurants).select();
  if (restaurantError) {
    console.error('Error inserting restaurants:', restaurantError);
    return;
  }
  console.log(`${restaurantData.length} restaurants inserted.`);
  
  console.log('Inserting menu items...');
  const { data: menuData, error: menuError } = await supabase.from('menu_items').insert(menuItems).select();
   if (menuError) {
    console.error('Error inserting menu items:', menuError);
    return;
  }
  console.log(`${menuData.length} menu items inserted.`);

  console.log('Database seeding complete!');
}

seedDatabase();


// In a real application, this would fetch data from Supabase
// and perform location-based queries.
import { supabase } from "@/lib/supabase";

export async function getVendors() {
  try {
    const { data, error } = await supabase
      .from('restaurants')
      .select('*');
      
    if (error) {
      throw error;
    }

    if (!data) {
       return [];
    }

    // Map Supabase data to the structure the app expects
    return data.map(vendor => ({
      id: vendor.id,
      name: vendor.name,
      image: vendor.image_url ?? 'https://placehold.co/600x400.png',
      'data-ai-hint': 'restaurant delicious food',
      cuisine: vendor.cuisine ?? 'Variety',
      rating: vendor.rating ?? 4.5,
      deliveryTime: vendor.delivery_time_minutes ?? 25,
      price: vendor.price_range ?? '$$',
      type: 'restaurant', // Assuming all are restaurants for now
      featured: vendor.is_featured ?? false
    }));
  } catch (error) {
    console.error("Error fetching vendors:", error);
    return [];
  }
}

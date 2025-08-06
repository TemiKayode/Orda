
// In a real application, this would fetch data from Supabase.
import { supabase } from "@/lib/supabase";

export async function getMenuItems() {
  try {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*');

    if (error) throw error;
    
    return data?.map(item => ({
      ...item,
      vendorId: item.restaurant_id,
      image: item.image_url ?? `https://placehold.co/150x150.png`,
      'data-ai-hint': 'food plate'
    })) || [];
  } catch (error) {
    console.error("Error fetching menu items:", error);
    return [];
  }
}

export async function getMenuItemsByVendor(vendorId: string | number) {
  try {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .eq('restaurant_id', vendorId)
      
    if (error) throw error;
    
    return data?.map(item => ({
      ...item,
      vendorId: item.restaurant_id,
      image: item.image_url ?? `https://placehold.co/150x150.png`,
      'data-ai-hint': 'delicious food'
    })) || [];
  } catch (error) {
    console.error(`Error fetching menu items for vendor ${vendorId}:`, error);
    return [];
  }
}

// In a real application, this would fetch data from Firestore
// and perform location-based queries.

const vendors = [
  { id: 1, name: 'Mama\'s Kitchen', type: 'restaurant', cuisine: 'Nigerian', price: '$$', deliveryTime: 30, rating: 4.5, image: 'https://placehold.co/600x400.png', featured: true, 'data-ai-hint': 'nigerian food', location: { lat: 7.7828, lng: 4.5418 }, deliveryZones: [{ type: 'radius', center: { lat: 7.7828, lng: 4.5418 }, radiusKm: 5 }] },
  { id: 2, name: 'ShopEasy Supermarket', type: 'supermarket', cuisine: 'Groceries', price: '$$', deliveryTime: 45, rating: 4.2, image: 'https://placehold.co/600x400.png', 'data-ai-hint': 'supermarket aisle', location: { lat: 7.7792, lng: 4.5611 }, deliveryZones: [{ type: 'radius', center: { lat: 7.7792, lng: 4.5611 }, radiusKm: 8 }] },
  { id: 3, name: 'HealthFirst Pharmacy', type: 'pharmacy', cuisine: 'Meds', price: '$$$', deliveryTime: 20, rating: 4.8, image: 'https://placehold.co/600x400.png', 'data-ai-hint': 'pharmacy counter', location: { lat: 7.7699, lng: 4.5501 }, deliveryZones: [{ type: 'radius', center: { lat: 7.7699, lng: 4.5501 }, radiusKm: 10 }] },
  { id: 4, name: 'The Chop House', type: 'restaurant', cuisine: 'Grill', price: '$$$', deliveryTime: 50, rating: 4.6, image: 'https://placehold.co/600x400.png', featured: true, 'data-ai-hint': 'grilled meat', location: { lat: 7.7850, lng: 4.5700 }, deliveryZones: [{ type: 'radius', center: { lat: 7.7850, lng: 4.5700 }, radiusKm: 7 }] },
  { id: 5, name: 'Daily Needs Grocers', type: 'supermarket', cuisine: 'Groceries', price: '$', deliveryTime: 35, rating: 4.0, image: 'https://placehold.co/600x400.png', 'data-ai-hint': 'fresh produce', location: { lat: 7.7654, lng: 4.5432 }, deliveryZones: [{ type: 'radius', center: { lat: 7.7654, lng: 4.5432 }, radiusKm: 5 }] },
  { id: 6, name: 'Wellness Pharmacy', type: 'pharmacy', cuisine: 'Meds', price: '$$', deliveryTime: 25, rating: 4.7, image: 'https://placehold.co/600x400.png', 'data-ai-hint': 'vitamins supplements', location: { lat: 7.7810, lng: 4.5650 }, deliveryZones: [{ type: 'radius', center: { lat: 7.7810, lng: 4.5650 }, radiusKm: 9 }] },
];

export function getVendors() {
    // Here you would implement logic to filter vendors based on location,
    // cuisine, price, etc. using data from Firestore.
    // For now, we return the whole list.
    return vendors;
}

// In a real application, this would fetch data from Firestore.

const menuItems = [
  {
    "id": 1,
    "vendorId": "mama-kitchen",
    "name": "Jollof Rice",
    "description": "A flavorful rice dish cooked with tomatoes, onions, and spices.",
    "price": 1500,
    "category": "Main Course",
    "image": "https://placehold.co/600x400.png",
    "data-ai-hint": "jollof rice",
    "variants": [
      {
        "name": "Size",
        "type": "single", 
        "options": [
          { "name": "Regular", "priceModifier": 0 },
          { "name": "Large", "priceModifier": 500 }
        ]
      },
      {
        "name": "Add-ons",
        "type": "multiple",
        "options": [
          { "name": "Extra Chicken", "priceModifier": 700 },
          { "name": "Fried Plantain", "priceModifier": 400 },
          { "name": "Coleslaw", "priceModifier": 300 }
        ]
      }
    ]
  },
  {
    "id": 2,
    "vendorId": "mama-kitchen",
    "name": "Egusi Soup",
    "description": "A rich soup made with melon seeds, vegetables, and meat.",
    "price": 2000,
    "category": "Soup",
    "image": "https://placehold.co/600x400.png",
    "data-ai-hint": "egusi soup"
  },
  {
    "id": 3,
    "vendorId": "mama-kitchen",
    "name": "Suya",
    "description": "Spicy grilled meat skewers.",
    "price": 2500,
    "category": "Appetizer",
    "image": "https://placehold.co/600x400.png",
    "data-ai-hint": "suya skewers",
     "variants": [
      {
        "name": "Spice Level",
        "type": "single",
        "options": [
          { "name": "Mild", "priceModifier": 0 },
          { "name": "Spicy", "priceModifier": 0 },
          { "name": "Extra Spicy", "priceModifier": 100 }
        ]
      }
    ]
  },
   {
    "id": 4,
    "vendorId": "healthfirst-pharmacy",
    "name": "Painkillers (500mg)",
    "description": "Effective relief for headaches and body pain.",
    "price": 500,
    "category": "Medication",
    "image": "https://placehold.co/600x400.png",
    "data-ai-hint": "medicine pills"
  },
  {
    "id": 5,
    "vendorId": "healthfirst-pharmacy",
    "name": "Vitamin C (1000mg)",
    "description": "Boosts immune system.",
    "price": 1200,
    "category": "Vitamins",
    "image": "https://placehold.co/600x400.png",
    "data-ai-hint": "vitamins"
  },
    {
    "id": 6,
    "vendorId": "shopeasy-supermarket",
    "name": "Fresh Tomatoes (1kg)",
    "description": "Locally sourced, ripe tomatoes.",
    "price": 800,
    "category": "Produce",
    "image": "https://placehold.co/600x400.png",
    "data-ai-hint": "fresh tomatoes"
  },
  {
    "id": 7,
    "vendorId": "shopeasy-supermarket",
    "name": "Indomie Noodles (Carton)",
    "description": "A carton of instant noodles.",
    "price": 4500,
    "category": "Pantry",
    "image": "https://placehold.co/600x400.png",
    "data-ai-hint": "instant noodles"
  },
  {
    "id": 8,
    "vendorId": "the-chop-house",
    "name": "BBQ Ribs",
    "description": "Slow-cooked ribs with a smoky BBQ sauce.",
    "price": 4500,
    "category": "Grill",
    "image": "https://placehold.co/600x400.png",
    "data-ai-hint": "bbq ribs"
  },
    {
    "id": 9,
    "vendorId": "the-chop-house",
    "name": "Steak",
    "description": "Perfectly grilled steak.",
    "price": 5500,
    "category": "Grill",
    "image": "https://placehold.co/600x400.png",
    "data-ai-hint": "steak"
  }
]

export function getMenuItems() {
    // This function would ideally fetch from Firestore.
    // The component using this service should handle the async nature
    // of fetching data from a real database.
    return menuItems;
}

export function getMenuItemsByVendor(vendorId: string) {
    // This function would ideally fetch from Firestore.
    // The component using this service should handle the async nature
    // of fetching data from a real database.
    return menuItems.filter(item => item.vendorId === vendorId);
}

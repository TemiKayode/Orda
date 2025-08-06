// In a real application, this would fetch data from Firestore.

const menuItems = [
  {
    "id": 1,
    "restaurantId": "embassy-restaurant",
    "name": "Jollof Rice",
    "description": "A flavorful rice dish cooked with tomatoes, onions, and spices.",
    "price": 1500,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?jollof-rice",
    "data-ai-hint": "jollof rice",
    "variants": [
      {
        "name": "Size",
        "type": "single", // "single" or "multiple"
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
    "restaurantId": "embassy-restaurant",
    "name": "Egusi Soup",
    "description": "A rich soup made with melon seeds, vegetables, and meat.",
    "price": 2000,
    "category": "Soup",
    "image": "https://source.unsplash.com/600x400/?egusi-soup",
    "data-ai-hint": "egusi soup"
  },
  {
    "id": 3,
    "restaurantId": "embassy-restaurant",
    "name": "Suya",
    "description": "Spicy grilled meat skewers.",
    "price": 2500,
    "category": "Appetizer",
    "image": "https://source.unsplash.com/600x400/?suya,skewers",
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
    "restaurantId": "alhaja-food-canteen",
    "name": "Amala",
    "description": "A Nigerian staple made from yam flour.",
    "price": 800,
    "category": "Staple",
    "image": "https://source.unsplash.com/600x400/?amala,swallow",
    "data-ai-hint": "amala swallow"
  },
  {
    "id": 5,
    "restaurantId": "alhaja-food-canteen",
    "name": "Fried Rice",
    "description": "Rice fried with vegetables and sometimes meat.",
    "price": 1200,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?fried-rice",
    "data-ai-hint": "fried rice"
  },
  {
    "id": 6,
    "restaurantId": "alhaja-food-canteen",
    "name": "Coconut Rice",
    "description": "Rice cooked with coconut milk.",
    "price": 1300,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?coconut-rice",
    "data-ai-hint": "coconut rice"
  },
  {
    "id": 7,
    "restaurantId": "stomach-care",
    "name": "Vegetable Soup",
    "description": "A soup made with various vegetables and possibly fish or meat.",
    "price": 1800,
    "category": "Soup",
    "image": "https://source.unsplash.com/600x400/?vegetable-soup",
    "data-ai-hint": "vegetable soup"
  },
  {
    "id": 8,
    "restaurantId": "stomach-care",
    "name": "Grilled Fish",
    "description": "Fresh fish grilled with spices.",
    "price": 2500,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?grilled-fish",
    "data-ai-hint": "grilled fish"
  },
  {
    "id": 9,
    "restaurantId": "stomach-care",
    "name": "Fruit Salad",
    "description": "A mix of fresh fruits.",
    "price": 1000,
    "category": "Dessert",
    "image": "https://source.unsplash.com/600x400/?fruit-salad",
    "data-ai-hint": "fruit salad"
  },
  {
    "id": 10,
    "restaurantId": "amazing-taste-delicaicies",
    "name": "Seafood Platter",
    "description": "A selection of grilled seafood.",
    "price": 5000,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?seafood-platter",
    "data-ai-hint": "seafood platter"
  },
  {
    "id": 11,
    "restaurantId": "amazing-taste-delicaicies",
    "name": "Gourmet Burger",
    "description": "A high-quality burger with special toppings.",
    "price": 3000,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?gourmet-burger",
    "data-ai-hint": "gourmet burger"
  },
  {
    "id": 12,
    "restaurantId": "amazing-taste-delicaicies",
    "name": "Chocolate Lava Cake",
    "description": "A dessert with a molten chocolate center.",
    "price": 1500,
    "category": "Dessert",
    "image": "https://source.unsplash.com/600x400/?lava-cake",
    "data-ai-hint": "lava cake"
  },
  {
    "id": 13,
    "restaurantId": "bt-barbecue",
    "name": "Grilled Chicken",
    "description": "Chicken marinated and grilled.",
    "price": 2000,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?grilled-chicken",
    "data-ai-hint": "grilled chicken"
  },
  {
    "id": 14,
    "restaurantId": "bt-barbecue",
    "name": "Beef Ribs",
    "description": "Slow-cooked beef ribs with barbecue sauce.",
    "price": 3500,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?beef-ribs",
    "data-ai-hint": "beef ribs"
  },
  {
    "id": 15,
    "restaurantId": "bt-barbecue",
    "name": "Vegetable Skewers",
    "description": "Grilled vegetables on skewers.",
    "price": 1500,
    "category": "Appetizer",
    "image": "https://source.unsplash.com/600x400/?vegetable-skewers",
    "data-ai-hint": "vegetable skewers"
  },
  {
    "id": 16,
    "restaurantId": "shawarma-co",
    "name": "Chicken Shawarma",
    "description": "Grilled chicken wrapped in pita bread with vegetables and sauce.",
    "price": 1800,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?chicken-shawarma",
    "data-ai-hint": "chicken shawarma"
  },
  {
    "id": 17,
    "restaurantId": "shawarma-co",
    "name": "Beef Shawarma",
    "description": "Grilled beef wrapped in pita bread with vegetables and sauce.",
    "price": 2000,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?beef-shawarma",
    "data-ai-hint": "beef shawarma"
  },
  {
    "id": 18,
    "restaurantId": "shawarma-co",
    "name": "Falafel Wrap",
    "description": "Fried chickpea balls in pita with vegetables.",
    "price": 1500,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?falafel-wrap",
    "data-ai-hint": "falafel wrap"
  },
  {
    "id": 19,
    "restaurantId": "bet-ofada-more",
    "name": "Ofada Rice with Sauce",
    "description": "Local rice served with a spicy sauce.",
    "price": 2000,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?ofada-rice",
    "data-ai-hint": "ofada rice"
  },
  {
    "id": 20,
    "restaurantId": "bet-ofada-more",
    "name": "Moi Moi",
    "description": "Steamed bean pudding.",
    "price": 800,
    "category": "Side Dish",
    "image": "https://source.unsplash.com/600x400/?moi-moi",
    "data-ai-hint": "moi moi"
  },
  {
    "id": 21,
    "restaurantId": "bet-ofada-more",
    "name": "Akara",
    "description": "Fried bean cakes.",
    "price": 500,
    "category": "Appetizer",
    "image": "https://source.unsplash.com/600x400/?akara-balls",
    "data-ai-hint": "akara balls"
  },
  {
    "id": 22,
    "restaurantId": "elysium-restaurant",
    "name": "Steak with Pepper Sauce",
    "description": "Grilled steak with a spicy pepper sauce.",
    "price": 5000,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?steak-dinner",
    "data-ai-hint": "steak dinner"
  },
  {
    "id": 23,
    "restaurantId": "elysium-restaurant",
    "name": "Lobster Thermidor",
    "description": "Lobster cooked in a creamy sauce.",
    "price": 7000,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?lobster-thermidor",
    "data-ai-hint": "lobster thermidor"
  },
  {
    "id": 24,
    "restaurantId": "elysium-restaurant",
    "name": "Pasta Alfredo",
    "description": "Pasta with a creamy cheese sauce.",
    "price": 3000,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?pasta-alfredo",
    "data-ai-hint": "pasta alfredo"
  },
  {
    "id": 25,
    "restaurantId": "crispy-treat-cafe",
    "name": "Fried Plantains",
    "description": "Sliced plantains fried until crispy.",
    "price": 1000,
    "category": "Side Dish",
    "image": "https://source.unsplash.com/600x400/?fried-plantains",
    "data-ai-hint": "fried plantains"
  },
  {
    "id": 26,
    "restaurantId": "crispy-treat-cafe",
    "name": "Chin Chin",
    "description": "Crunchy fried dough snacks.",
    "price": 500,
    "category": "Snack",
    "image": "https://source.unsplash.com/600x400/?chin-chin-snack",
    "data-ai-hint": "chin chin snack"
  },
  {
    "id": 27,
    "restaurantId": "crispy-treat-cafe",
    "name": "Puff Puff",
    "description": "Deep-fried dough balls.",
    "price": 600,
    "category": "Snack",
    "image": "https://source.unsplash.com/600x400/?puff-puff",
    "data-ai-hint": "puff puff"
  },
  {
    "id": 28,
    "restaurantId": "chicken-republic",
    "name": "Fried Chicken",
    "description": "Crispy fried chicken pieces.",
    "price": 1500,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?fried-chicken",
    "data-ai-hint": "fried chicken"
  },
  {
    "id": 29,
    "restaurantId": "chicken-republic",
    "name": "Chicken Burger",
    "description": "Burger with a chicken patty.",
    "price": 1200,
    "category": "Main Course",
    "image": "https://source.unsplash.com/600x400/?chicken-burger",
    "data-ai-hint": "chicken burger"
  },
  {
    "id": 30,
    "restaurantId": "chicken-republic",
    "name": "Fries",
    "description": "French fries.",
    "price": 800,
    "category": "Side Dish",
    "image": "https://source.unsplash.com/600x400/?french-fries",
    "data-ai-hint": "french fries"
  }
]

export function getMenuItems() {
    return menuItems;
}

export function getMenuItemsByVendor(vendorId: string) {
    return menuItems.filter(item => item.restaurantId === vendorId);
}

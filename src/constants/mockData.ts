export interface Ingredient {
  id: string;
  name: string;
  category: 'vegetable' | 'meat' | 'dairy' | 'pantry' | 'other';
}

export interface Recipe {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prepTime: string;
  calories: number;
  ingredients: string[];
  missingIngredients: string[];
  steps: string[];
  imageUrl: string;
  tags: string[];
}

export const mockIngredients: Ingredient[] = [
  { id: '1', name: 'Tomato', category: 'vegetable' },
  { id: '2', name: 'Onion', category: 'vegetable' },
  { id: '3', name: 'Chicken Breast', category: 'meat' },
  { id: '4', name: 'Cheese', category: 'dairy' },
];

export const mockRecipes: Recipe[] = [
  {
    id: 'r1',
    title: 'Sleek Tomato Pasta',
    difficulty: 'Easy',
    prepTime: '20 min',
    calories: 450,
    ingredients: ['Tomato', 'Pasta', 'Onion', 'Garlic'],
    missingIngredients: ['Pasta', 'Garlic'],
    steps: [
      'Boil water in a large pot and add salt.',
      'Finely chop the onions and garlic.',
      'Sauté the onions until translucent, then add garlic and tomatoes.',
      'Mix the cooked pasta with the sauce and serve with cheese.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
    tags: ['Vegetarian', 'Quick'],
  },
  {
    id: 'r2',
    title: 'Emerald Chicken Salad',
    difficulty: 'Medium',
    prepTime: '15 min',
    calories: 320,
    ingredients: ['Chicken Breast', 'Lettuce', 'Avocado', 'Olive Oil'],
    missingIngredients: ['Avocado'],
    steps: [
      'Grill the chicken breast until fully cooked.',
      'Wash and chop the lettuce and avocado.',
      'Toss everything together with olive oil and a pinch of salt.',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd',
    tags: ['Keto', 'Healthy'],
  },
  {
    id: 'r3',
    title: 'Vibrant Orange Salmon',
    difficulty: 'Hard',
    prepTime: '25 min',
    calories: 520,
    ingredients: ['Salmon', 'Orange', 'Honey', 'Asparagus'],
    missingIngredients: ['Salmon', 'Asparagus'],
    steps: [
      'Marinate the salmon in orange juice and honey for 10 minutes.',
      'Sear the salmon in a hot pan until crispy.',
      'Steam the asparagus and serve with the glazed salmon.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288',
    tags: ['Healthy', 'Gourmet'],
  },
  {
    id: 'r4',
    title: 'Rustic Mushroom Risotto',
    difficulty: 'Medium',
    prepTime: '30 min',
    calories: 580,
    ingredients: ['Mushroom', 'Rice', 'Parmesan', 'Butter'],
    missingIngredients: ['Mushroom', 'Parmesan'],
    steps: [
      'Sauté the mushrooms in butter until golden brown.',
      'Slowly add broth to the rice, stirring constantly.',
      'Stir in cheese and mushrooms before serving.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371',
    tags: ['Vegetarian', 'Comfort'],
  },
  {
    id: 'r5',
    title: 'Spicy Kimchi Fried Rice',
    difficulty: 'Easy',
    prepTime: '15 min',
    calories: 400,
    ingredients: ['Kimchi', 'Rice', 'Egg', 'Green Onion', 'Sesame Oil'],
    missingIngredients: ['Kimchi', 'Egg'],
    steps: [
      'Chop kimchi and green onions.',
      'Stir fry kimchi in sesame oil until fragrant.',
      'Add rice and mix well.',
      'Serve with a fried egg on top.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733', // Kimchi Fried Rice (Unsplash)
    tags: ['Korean', 'Spicy', 'Quick'],
  },
  {
    id: 'r6',
    title: 'Fluffy Rolled Omelet (Gyeran-mari)',
    difficulty: 'Medium',
    prepTime: '10 min',
    calories: 150,
    ingredients: ['Egg', 'Green Onion', 'Carrot', 'Salt'],
    missingIngredients: [],
    steps: [
      'Whisk eggs with chopped vegetables and salt.',
      'Pour thin layer in pan, roll, pour more, roll again.',
      'Slice into bite-sized pieces.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f', // Rolled Omelet (Unsplash)
    tags: ['Korean', 'Side Dish', 'Easy'],
  },
  {
    id: 'r7',
    title: 'Fresh Strawberry Smoothie',
    difficulty: 'Easy',
    prepTime: '5 min',
    calories: 180,
    ingredients: ['Strawberry', 'Milk', 'Honey', 'Ice'],
    missingIngredients: [],
    steps: [
      'Wash and hull the strawberries.',
      'Blend strawberries, milk, honey, and ice until smooth.',
      'Pour into a glass and serve immediately.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888',
    tags: ['Dessert', 'Quick', 'Healthy'],
  },
  {
    id: 'r8',
    title: 'Savory Beef Stir-Fry Noodles',
    difficulty: 'Medium',
    prepTime: '20 min',
    calories: 550,
    ingredients: ['Beef', 'Noodles', 'Soy Sauce', 'Vegetables', 'Sesame Oil'],
    missingIngredients: [],
    steps: [
      'Cook noodles according to package instructions.',
      'Slice beef thinly and stir-fry until browned.',
      'Add vegetables and soy sauce, cook 2 minutes.',
      'Toss with noodles and sesame oil.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246',
    tags: ['Asian', 'Quick', 'Comfort'],
  },
  {
    id: 'r9',
    title: 'Crispy Orange Chicken',
    difficulty: 'Medium',
    prepTime: '30 min',
    calories: 480,
    ingredients: ['Chicken', 'Orange', 'Soy Sauce', 'Garlic', 'Ginger'],
    missingIngredients: [],
    steps: [
      'Cut chicken into bite-sized pieces and coat with flour.',
      'Deep fry until golden and crispy.',
      'Make orange sauce with juice, soy sauce, garlic, ginger.',
      'Toss chicken in sauce and serve.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1525755662778-989d0524087e',
    tags: ['Asian', 'Comfort', 'Popular'],
  },
  {
    id: 'r10',
    title: 'Strawberry Orange Fruit Salad',
    difficulty: 'Easy',
    prepTime: '10 min',
    calories: 120,
    ingredients: ['Strawberry', 'Orange', 'Honey', 'Mint'],
    missingIngredients: [],
    steps: [
      'Slice strawberries and segment oranges.',
      'Combine in a bowl.',
      'Drizzle with honey and garnish with mint.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea',
    tags: ['Healthy', 'Dessert', 'Quick'],
  },
  {
    id: 'r11',
    title: 'Korean Beef Bulgogi',
    difficulty: 'Medium',
    prepTime: '25 min',
    calories: 420,
    ingredients: ['Beef', 'Soy Sauce', 'Pear', 'Garlic', 'Sesame'],
    missingIngredients: [],
    steps: [
      'Marinate sliced beef in soy sauce, pear juice, garlic.',
      'Grill or pan-fry until caramelized.',
      'Serve with rice and vegetables.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba',
    tags: ['Korean', 'Grill', 'Popular'],
  },
  {
    id: 'r12',
    title: 'Kimchi Egg Drop Soup',
    difficulty: 'Easy',
    prepTime: '15 min',
    calories: 200,
    ingredients: ['Kimchi', 'Egg', 'Tofu', 'Green Onion', 'Broth'],
    missingIngredients: [],
    steps: [
      'Boil broth and add chopped kimchi.',
      'Add cubed tofu and simmer 5 minutes.',
      'Drizzle beaten egg into soup while stirring.',
      'Garnish with green onion.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd',
    tags: ['Korean', 'Soup', 'Quick'],
  },
  {
    id: 'r13',
    title: 'Classic Avocado Toast',
    difficulty: 'Easy',
    prepTime: '10 min',
    calories: 320,
    ingredients: ['Bread', 'Avocado', 'Egg', 'Salt', 'Black Pepper'],
    missingIngredients: ['Avocado'],
    steps: [
      'Toast the bread until golden brown.',
      'Mash the avocado with salt and pepper.',
      'Spread avocado on toast and top with a fried or poached egg.',
      'Sprinkle with extra black pepper before serving.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414395d8',
    tags: ['Breakfast', 'Healthy', 'Quick'],
  },
  {
    id: 'r14',
    title: 'Beef & Broccoli Stir Fry',
    difficulty: 'Medium',
    prepTime: '25 min',
    calories: 450,
    ingredients: ['Beef', 'Broccoli', 'Soy Sauce', 'Garlic', 'Rice'],
    missingIngredients: ['Beef', 'Broccoli'],
    steps: [
      'Slice beef thinly against the grain.',
      'Stir fry beef in a hot pan until browned, then remove.',
      'Stir fry broccoli with garlic and soy sauce.',
      'Return beef to pan, toss together, and serve over rice.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534939561126-855f8621818e',
    tags: ['Asian', 'Dinner', 'High Protein'],
  }
];

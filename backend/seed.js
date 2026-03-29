const mongoose = require('mongoose');
const User = require('./models/User');
const Recipe = require('./models/Recipe');
const Comment = require('./models/Comment');
const dotenv = require('dotenv');

dotenv.config();

const recipes = [
  {
    title: 'Gourmet Avocado Toast',
    description: 'A classic breakfast with a gourmet twist. Sourdough toast topped with creamy avocado, poached eggs, and chili flakes.',
    ingredients: ['2 slices sourdough bread', '1 ripe avocado', '2 eggs', '1 tsp chili flakes', 'Extra virgin olive oil'],
    steps: ['Toast the bread until golden brown.', 'Mash avocado with salt and pepper.', 'Poach eggs in simmering water for 3-4 minutes.', 'Spread avocado on toast, top with eggs and chili flakes.'],
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=2000&auto=format&fit=crop',
    category: 'Breakfast',
    cookingTime: 15,
    difficulty: 'Easy',
    cuisine: 'American',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Spiced Chickpea Curry',
    description: 'Hearty and flavorful vegan chickpea curry with coconut milk and aromatic spices.',
    ingredients: ['2 cans chickpeas', '1 onion', '3 cloves garlic', '1 can coconut milk', '2 tbsp curry powder', 'Fresh cilantro'],
    steps: ['Sauté onion and garlic until soft.', 'Stir in curry powder and chickpeas.', 'Add coconut milk and simmer for 15 minutes.', 'Garnish with fresh cilantro and serve with rice.'],
    image: 'https://images.unsplash.com/photo-1545203106-cfd49fb04ca0?q=80&w=2000&auto=format&fit=crop',
    category: 'Lunch',
    cookingTime: 30,
    difficulty: 'Medium',
    cuisine: 'Indian',
    dietaryPreference: 'Vegan'
  },
  {
    title: 'Authentic Chicken Tikka Masala',
    description: 'A popular Indian dish featuring marinated chicken chunks cooked in a spiced, creamy tomato sauce.',
    ingredients: ['1 lb chicken breast', 'Yogurt', 'Garam masala', 'Tomato puree', 'Heavy cream', 'Garlic and ginger'],
    steps: ['Marinate chicken in yogurt and spices.', 'Grill or pan-fry chicken pieces.', 'Simmer in tomato and cream sauce.', 'Serve hot with garlic naan or basmati rice.'],
    image: 'https://images.unsplash.com/photo-1565557613262-c8bfd7e97d19?q=80&w=2000&auto=format&fit=crop',
    category: 'Dinner',
    cookingTime: 45,
    difficulty: 'Medium',
    cuisine: 'Indian',
    dietaryPreference: 'Non-Veg'
  },
  {
    title: 'Herb-Roasted Salmon',
    description: 'Fresh salmon fillets roasted with lemon, dill, and a touch of garlic butter.',
    ingredients: ['2 salmon fillets', '1 lemon', 'Fresh dill', '3 tbsp butter', 'Garlic', 'Salt and pepper'],
    steps: ['Preheat oven to 400°F.', 'Place salmon on baking sheet.', 'Top with butter, garlic, lemon slices, and dill.', 'Roast for 12-15 minutes until flaky.'],
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1974&auto=format&fit=crop',
    category: 'Dinner',
    cookingTime: 20,
    difficulty: 'Easy',
    cuisine: 'Mediterranean',
    dietaryPreference: 'Non-Veg'
  },
  {
    title: 'Dark Chocolate Lava Cake',
    description: 'Decadent chocolate cake with a molten center, perfect for dessert lovers.',
    ingredients: ['1/2 cup dark chocolate', '1/2 cup butter', '2 eggs', '1/4 cup sugar', '2 tbsp flour'],
    steps: ['Melt chocolate and butter together.', 'Whisk eggs and sugar until pale.', 'Fold in chocolate mixture followed by flour.', 'Bake in ramekins at 425°F for 10-12 minutes.'],
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62adda51?q=80&w=2070&auto=format&fit=crop',
    category: 'Dessert',
    cookingTime: 25,
    difficulty: 'Medium',
    cuisine: 'Global',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Quinoa Buddha Bowl',
    description: 'A balanced and colorful power bowl with roasted veggies and lemon tahini dressing.',
    ingredients: ['1 cup quinoa', 'Sweet potato', 'Chickpeas', 'Tahini', 'Lemon juice', 'Kale'],
    steps: ['Cook quinoa.', 'Roast sweet potato and chickpeas.', 'Massage kale with oil.', 'Combine in a bowl and drizzle with tahini dressing.'],
    image: 'https://images.unsplash.com/photo-1543332164-6e82f3555182?q=80&w=2070&auto=format&fit=crop',
    category: 'Lunch',
    cookingTime: 40,
    difficulty: 'Medium',
    cuisine: 'Global',
    dietaryPreference: 'Vegan'
  },
  {
    title: 'Classic Beef Burger',
    description: 'Juicy, flame-grilled beef burger with special sauce, cheddar cheese, and fresh toppings.',
    ingredients: ['1 lb ground beef', 'Burger buns', 'Cheddar cheese', 'Lettuce', 'Tomato', 'Onion'],
    steps: ['Form beef into patties and season.', 'Grill or pan-fry until desired doneness.', 'Toast buns and assemble with toppings.'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000&auto=format&fit=crop',
    category: 'Dinner',
    cookingTime: 25,
    difficulty: 'Medium',
    cuisine: 'American',
    dietaryPreference: 'Non-Veg'
  },
  {
    title: 'Traditional Spanish Paella',
    description: 'A beautiful Spanish seafood and chicken rice dish infused with saffron.',
    ingredients: ['Bomba rice', 'Shrimp', 'Chicken thighs', 'Saffron threads', 'Bell peppers', 'Peas'],
    steps: ['Sauté chicken and peppers in a large pan.', 'Add rice and saffron infused broth.', 'Simmer without stirring.', 'Add shrimp and peas at the end, let rest before serving.'],
    image: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=2070&auto=format&fit=crop',
    category: 'Dinner',
    cookingTime: 60,
    difficulty: 'Hard',
    cuisine: 'Spanish',
    dietaryPreference: 'Non-Veg'
  },
  {
    title: 'Crispy Falafel Wrap',
    description: 'Traditional Middle Eastern falafel balls wrapped in pita with hummus and salad.',
    ingredients: ['Falafel mix', 'Pita bread', 'Hummus', 'Tahini', 'Cucumber', 'Tomato'],
    steps: ['Form and fry falafel balls.', 'Spread hummus on pita.', 'Add falafel and salad, drizzle with tahini.'],
    image: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?q=80&w=2070&auto=format&fit=crop',
    category: 'Lunch',
    cookingTime: 35,
    difficulty: 'Medium',
    cuisine: 'Middle Eastern',
    dietaryPreference: 'Vegan'
  },
  {
    title: 'Mushroom Risotto',
    description: 'Creamy and comforting arborio rice slow-cooked with white wine and earthy mushrooms.',
    ingredients: ['1.5 cups arborio rice', 'Mushrooms', 'Vegetable broth', 'Parmesan cheese', 'Onion', 'Garlic'],
    steps: ['Sauté onion, garlic, and mushrooms.', 'Add rice and toast slightly.', 'Add broth gradually, stirring constantly until absorbed.'],
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=2070&auto=format&fit=crop',
    category: 'Dinner',
    cookingTime: 45,
    difficulty: 'Hard',
    cuisine: 'Italian',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Classic Caprese Salad',
    description: 'Elegant and simple Italian salad with ripe tomatoes, fresh mozzarella, and aromatic basil.',
    ingredients: ['Fresh mozzarella', 'Heirloom tomatoes', 'Fresh basil', 'Balsamic glaze', 'Olive oil'],
    steps: ['Slice mozzarella and tomatoes into thick rounds.', 'Layer them alternately on a plate.', 'Top with basil, drizzle with oil and balsamic.'],
    image: 'https://images.unsplash.com/photo-1608897013039-887f3c0cac56?q=80&w=2000&auto=format&fit=crop',
    category: 'Lunch',
    cookingTime: 10,
    difficulty: 'Easy',
    cuisine: 'Italian',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Vegetarian Spanish Tortilla',
    description: 'A thick, comforting potato and onion omelet, a staple of Spanish cuisine.',
    ingredients: ['4 large potatoes', '1 onion', '6 eggs', 'Olive oil', 'Salt'],
    steps: ['Thinly slice potatoes and onions and fry slowly in olive oil until tender.', 'Drain oil, mix veggies with beaten eggs.', 'Cook the mixture in a pan, flipping carefully halfway.'],
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2070&auto=format&fit=crop',
    category: 'Breakfast',
    cookingTime: 40,
    difficulty: 'Medium',
    cuisine: 'Spanish',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Matcha Zen Latte',
    description: 'A smooth and vibrant green tea latte with a touch of honey and frothy almond milk.',
    ingredients: ['Ceremonial matcha powder', 'Almond milk', 'Honey', 'Hot water'],
    steps: ['Whisk matcha with hot water until frothy.', 'Heat almond milk until steaming.', 'Combine and sweeten with honey.'],
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=2071&auto=format&fit=crop',
    category: 'Breakfast',
    cookingTime: 5,
    difficulty: 'Easy',
    cuisine: 'Global',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Apple Cinnamon Bliss Muffins',
    description: 'Soft and moist muffins filled with chunks of fresh apple and a crunchy cinnamon streusel.',
    ingredients: ['2 cups flour', '2 crisp apples', 'Cinnamon', 'Brown sugar', 'Greek yogurt'],
    steps: ['Mix wet and dry ingredients separately.', 'Fold in chopped apples.', 'Top with streusel and bake at 375°F for 20 mins.'],
    image: 'https://images.unsplash.com/photo-1558401391-7899b4bd5bbf?q=80&w=1974&auto=format&fit=crop',
    category: 'Dessert',
    cookingTime: 35,
    difficulty: 'Medium',
    cuisine: 'American',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Mediterranean Mezze Platter',
    description: 'A shared feast of olives, stuffed grape leaves, feta cheese, and warm flatbread.',
    ingredients: ['Kalamata olives', 'Dolmas', 'Feta cheese', 'Tzatziki', 'Pita bread'],
    steps: ['Arrange all components on a large tray.', 'Garnish with fresh herbs and olive oil.', 'Serve with warm sliced pita.'],
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2070&auto=format&fit=crop',
    category: 'Lunch',
    cookingTime: 15,
    difficulty: 'Easy',
    cuisine: 'Mediterranean',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Royal Thai Green Curry',
    description: 'Aromatic and spicy Thai green curry with bamboo shoots, basil, and tender chicken.',
    ingredients: ['Green curry paste', 'Coconut cream', 'Chicken breast', 'Bamboo shoots', 'Thai basil'],
    steps: ['Fry curry paste in coconut cream.', 'Add chicken and cook until opaque.', 'Add vegetables and simmer with fish sauce.', 'Finish with fresh basil.'],
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=2070&auto=format&fit=crop',
    category: 'Dinner',
    cookingTime: 40,
    difficulty: 'Hard',
    cuisine: 'Thai',
    dietaryPreference: 'Non-Veg'
  },
  {
    title: 'Mexican Street Corn (Elote)',
    description: 'Grilled corn slathered in a creamy, cheesy, and spicy lime sauce.',
    ingredients: ['Corn on the cob', 'Mayonnaise', 'Cotija cheese', 'Chili powder', 'Cilantro', 'Lime'],
    steps: ['Grill corn until charred.', 'Mix mayo, cheese, and chili powder.', 'Brush sauce over hot corn and garnish with cilantro and lime.'],
    image: 'https://images.unsplash.com/photo-1582283995811-1da3de1eb0a8?q=80&w=2000&auto=format&fit=crop',
    category: 'Lunch',
    cookingTime: 20,
    difficulty: 'Easy',
    cuisine: 'Mexican',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Palak Paneer',
    description: 'Classic Indian vegetarian dish with soft paneer cubes cooked in a smooth, spiced spinach gravy.',
    ingredients: ['Spinach', 'Paneer cubes', 'Onion', 'Tomato', 'Garam masala', 'Heavy cream'],
    steps: ['Blanch spinach and blend to a puree.', 'Sauté onion and tomatoes with spices.', 'Add spinach puree and simmer.', 'Stir in paneer cubes and a splash of cream.'],
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=2070&auto=format&fit=crop',
    category: 'Dinner',
    cookingTime: 35,
    difficulty: 'Medium',
    cuisine: 'Indian',
    dietaryPreference: 'Veg'
  },
  {
    title: 'Spicy Beef Tacos',
    description: 'Authentic Mexican street-style tacos packed with perfectly seasoned ground beef.',
    ingredients: ['Ground beef', 'Corn tortillas', 'Taco seasoning', 'Onion', 'Cilantro', 'Lime'],
    steps: ['Brown ground beef with Mexican spices.', 'Warm corn tortillas.', 'Assemble tacos with beef, raw onion, and fresh cilantro.', 'Serve with lime wedges.'],
    image: 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?q=80&w=2070&auto=format&fit=crop',
    category: 'Dinner',
    cookingTime: 20,
    difficulty: 'Easy',
    cuisine: 'Mexican',
    dietaryPreference: 'Non-Veg'
  },
  {
    title: 'Gourmet Cheese Platter',
    description: 'Hand-selected artisanal cheeses with honeycomb, dried fruits, and crispy crackers.',
    ingredients: ['Brie', 'Aged Cheddar', 'Honeycomb', 'Dried apricots', 'Crackers'],
    steps: ['Allow cheese to come to room temperature.', 'Arrange on a wooden board with accompaniments.', 'Top with fresh grapes and rosemary.'],
    image: 'https://images.unsplash.com/photo-1631379544355-82463767534d?q=80&w=1951&auto=format&fit=crop',
    category: 'Dinner',
    cookingTime: 15,
    difficulty: 'Easy',
    cuisine: 'Global',
    dietaryPreference: 'Veg'
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/recipe-sharing-app');
    console.log('DB Connected for Seeding');

    // Clear and re-seed 20 items
    await Recipe.deleteMany({});
    
    // We already have a demo user from previous run, let's find him
    let demoUser = await User.findOne({ email: 'chef@recipe.com' });
    if (!demoUser) {
        demoUser = await User.create({
            name: 'Chef Gordon',
            email: 'chef@recipe.com',
            password: 'password123',
            bio: 'Professional chef and recipe enthusiast.',
            avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1954&auto=format&fit=crop',
        });
    }

    // Add author to recipes
    const recipesWithAuthor = recipes.map(recipe => ({
      ...recipe,
      author: demoUser._id,
    }));

    await Recipe.insertMany(recipesWithAuthor);
    console.log('Seed Successful! 20 gourmet recipes with cuisine and dietary info added to the database.');
    process.exit();
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedDB();

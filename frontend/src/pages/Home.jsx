import { useState, useEffect } from 'react';
import api from '../api/api';
import RecipeCard from '../components/RecipeCard';
import { Search, Filter, Loader2, ChefHat, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [dietaryPreference, setDietaryPreference] = useState('');

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      let url = `/recipes?search=${searchTerm}`;
      if (category) url += `&category=${category}`;
      if (difficulty) url += `&difficulty=${difficulty}`;
      if (cuisine) url += `&cuisine=${cuisine}`;
      if (dietaryPreference) url += `&dietaryPreference=${dietaryPreference}`;
      const { data } = await api.get(url);
      setRecipes(data);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchRecipes();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, category, difficulty, cuisine, dietaryPreference]);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-[25rem] rounded-3xl overflow-hidden shadow-2xl group">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
          alt="Hero"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col items-center justify-center -mb-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center px-4"
          >
            <div className="flex items-center justify-center space-x-2 text-primary-400 mb-4 bg-white/10 backdrop-blur-md px-4 py-1 rounded-full border border-white/20 w-fit mx-auto">
              <ChefHat size={20} />
              <span className="text-sm font-semibold tracking-wider uppercase">Welcome to RecipeShare</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-lg leading-tight">
              Share Your Passion <br /> for <span className="text-primary-400">Great Food</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Explore thousands of curated recipes from home cooks and professional chefs worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-orange-50 sticky top-20 z-40">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by recipe name..."
              className="form-input pl-12 h-14 bg-gray-50 border-transparent focus:bg-white text-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-4 min-w-[300px]">
            <div className="flex-1 relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                className="w-full h-14 pl-10 pr-4 rounded-xl border-orange-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary-400 outline-none text-gray-600 appearance-none transition-all"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Dessert">Dessert</option>
              </select>
            </div>

            <div className="flex-1 relative">
               <select
                className="w-full h-14 px-4 rounded-xl border-orange-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary-400 outline-none text-gray-600 appearance-none transition-all"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="">Any Difficulty</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="flex-1 relative hidden lg:block">
               <select
                className="w-full h-14 px-4 rounded-xl border-orange-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary-400 outline-none text-gray-600 appearance-none transition-all"
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
              >
                <option value="">Any Cuisine</option>
                <option value="Indian">Indian</option>
                <option value="Spanish">Spanish</option>
                <option value="Mexican">Mexican</option>
                <option value="Italian">Italian</option>
                <option value="American">American</option>
                <option value="Thai">Thai</option>
                <option value="Mediterranean">Mediterranean</option>
                <option value="Middle Eastern">Middle East</option>
                <option value="Global">Global</option>
              </select>
            </div>

            <div className="flex-1 relative hidden md:block">
               <select
                className="w-full h-14 px-4 rounded-xl border-orange-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary-400 outline-none text-gray-600 appearance-none transition-all"
                value={dietaryPreference}
                onChange={(e) => setDietaryPreference(e.target.value)}
              >
                <option value="">Diet Type</option>
                <option value="Veg">Vegetarian</option>
                <option value="Non-Veg">Non-Veg</option>
                <option value="Vegan">Vegan</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Feed */}
      <section>
        <div className="flex items-center space-x-2 mb-8">
           <Sparkles className="text-primary-500 w-6 h-6" />
           <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Discover Latest Recipes</h2>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-primary-600 animate-spin mb-4" />
            <p className="text-gray-500 animate-pulse font-medium">Brewing something delicious...</p>
          </div>
        ) : recipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-3xl border-2 border-dashed border-orange-100 dark:border-gray-800 italic text-gray-400">
            <p className="text-xl">No recipes found. Be the first to share one!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;

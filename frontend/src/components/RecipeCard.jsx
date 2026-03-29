import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Clock, User, BarChart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import { toast } from 'react-toastify';

const RecipeCard = ({ recipe }) => {
  const { user, setUser } = useAuth();
  const [isFavorited, setIsFavorited] = useState(false);
  const fallbackImage = 'https://images.unsplash.com/photo-1495195129352-aec329a7c7a?q=80&w=2070&auto=format&fit=crop';

  useEffect(() => {
    if (user && user.favorites) {
      setIsFavorited(user.favorites.some(fav => (fav._id || fav) === recipe._id));
    }
  }, [user, recipe._id]);

  const toggleFavorite = async (e) => {
    e.preventDefault(); // Prevent navigating to recipe details
    if (!user) return toast.info('Please login to save recipes!');

    try {
      const { data } = await api.post('/auth/favorite', { recipeId: recipe._id });
      // Update global user state with new favorite list
      setUser({ ...user, favorites: data });
      setIsFavorited(data.includes(recipe._id));
      toast.success(data.includes(recipe._id) ? 'Saved to favorites!' : 'Removed from favorites.');
    } catch (error) {
      console.error('Favorite Toggle Error:', error);
      const message = error.response?.data?.message || 'Failed to update favorites.';
      toast.error(message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="recipe-card group relative"
    >
      <Link to={`/recipe/${recipe._id}`} className="block">
        <div className="relative h-48 overflow-hidden bg-gray-100">
          <img
            src={recipe.image || fallbackImage}
            alt={recipe.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => { e.target.src = fallbackImage; }}
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white shadow-md ${
              recipe.category === 'Breakfast' ? 'bg-yellow-400' :
              recipe.category === 'Lunch' ? 'bg-green-500' :
              recipe.category === 'Dinner' ? 'bg-blue-500' : 'bg-pink-500'
            }`}>
              {recipe.category}
            </span>
          </div>
          <button 
            type="button"
            onClick={toggleFavorite}
            className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-all z-20 ${
              isFavorited ? 'bg-primary-600' : 'bg-black/30 hover:bg-black/50'
            }`}
          >
            <Heart size={20} className={isFavorited ? "fill-white text-white" : "text-white"} />
          </button>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold mb-2 line-clamp-1 text-gray-800 group-hover:text-primary-600 transition-colors">
            {recipe.title}
          </h3>
          
          <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
            <span className="flex items-center">
              <Clock size={16} className="mr-1 text-primary-400" />
              {recipe.cookingTime} min
            </span>
            <span className="flex items-center">
              <BarChart size={16} className="mr-1 text-orange-400" />
              {recipe.difficulty}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {recipe.cuisine && (
               <span className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 font-bold text-xs uppercase tracking-wider">
                  🌍 {recipe.cuisine}
               </span>
            )}
            {recipe.dietaryPreference && (
               <span className={`px-2 py-0.5 rounded-md font-bold text-xs uppercase tracking-wider ${
                 recipe.dietaryPreference === 'Veg' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-500' :
                 recipe.dietaryPreference === 'Vegan' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500' :
                 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-500'
               }`}>
                  {recipe.dietaryPreference === 'Veg' ? '🌱' : recipe.dietaryPreference === 'Vegan' ? '🌿' : '🥩'} {recipe.dietaryPreference}
               </span>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-orange-50 pt-4">
            <div className="flex items-center space-x-2">
              <img
                src={recipe.author?.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop'}
                alt={recipe.author?.name}
                className="w-8 h-8 rounded-full border border-gray-100 object-cover"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop'; }}
              />
              <p className="text-sm font-medium text-gray-600 truncate max-w-[120px]">
                {recipe.author?.name}
              </p>
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <Heart size={16} className="mr-1" />
              <span>{recipe.likes?.length || 0}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RecipeCard;

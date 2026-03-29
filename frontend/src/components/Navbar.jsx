import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogOut, PlusCircle, User, ChefHat, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="nav-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <ChefHat className="text-primary-600 w-9 h-9 transform group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-2xl font-black bg-gradient-to-r from-primary-600 to-orange-400 bg-clip-text text-transparent tracking-tighter">
            RecipeShare
          </span>
        </Link>

        <div className="flex items-center space-x-6">
          <Link to="/" className="hidden md:block text-gray-500 hover:text-primary-600 font-bold transition-colors">Feed</Link>
          
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-2xl bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-400 hover:bg-orange-100 dark:hover:bg-gray-800 transition-all border border-orange-50 dark:border-gray-800 shadow-sm"
          >
            <AnimatePresence mode="wait">
                {theme === 'light' ? (
                    <motion.div key="sun" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
                        <Sun size={20} />
                    </motion.div>
                ) : (
                    <motion.div key="moon" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
                        <Moon size={20} />
                    </motion.div>
                )}
            </AnimatePresence>
          </button>

          {user ? (
            <>
              <Link to="/create" className="hidden sm:flex items-center space-x-2 btn-primary py-2.5 px-6">
                <PlusCircle size={20} />
                <span className="text-sm">Share Recipe</span>
              </Link>
              
              <div className="group relative">
                <button className="flex items-center space-x-1 p-1 rounded-2xl hover:bg-orange-50 dark:hover:bg-gray-900 transition-colors border border-transparent hover:border-orange-100 dark:hover:border-gray-800">
                  <img 
                    src={user.avatar} 
                    alt="avatar" 
                    className="w-10 h-10 rounded-xl object-cover border-2 border-primary-200" 
                  />
                </button>
                
                <div className="absolute right-0 top-14 w-56 bg-white dark:bg-gray-950 rounded-2xl shadow-2xl border border-orange-50 dark:border-gray-800 hidden group-hover:block transition-all overflow-hidden">
                  <div className="p-3 space-y-1">
                    <Link to={`/profile/${user._id}`} className="flex items-center space-x-3 p-3 hover:bg-orange-50 dark:hover:bg-gray-900 rounded-xl text-gray-700 dark:text-gray-300 font-bold transition-all">
                      <User size={18} className="text-primary-500" />
                      <span>Profile Dashboard</span>
                    </Link>
                    <div className="h-px bg-orange-50 dark:bg-gray-900 my-2" />
                    <button 
                      onClick={logout} 
                      className="w-full flex items-center space-x-3 p-3 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 rounded-xl font-bold transition-all"
                    >
                      <LogOut size={18} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-6">
              <Link to="/login" className="text-gray-500 hover:text-primary-600 font-bold transition-colors">Login</Link>
              <Link to="/register" className="btn-primary py-2.5 px-8 text-sm">Join Now</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import RecipeCard from '../components/RecipeCard';
import { Heart, ChefHat, User, Mail, Calendar, Settings, Grid, Bookmark, Loader2, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';

const UserProfile = () => {
    const { id } = useParams();
    const { user: currentUser } = useAuth();
    const [profile, setProfile] = useState(null);
    const [recipes, setRecipes] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [activeTab, setActiveTab] = useState('recipes');
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ name: '', bio: '', avatar: '' });

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const { data } = await api.get(`/users/${id}`);
            setProfile(data.user);
            setRecipes(data.recipes);
            setFormData({ name: data.user.name, bio: data.user.bio, avatar: data.user.avatar });

            if (currentUser && currentUser._id === id) {
                const { data: favData } = await api.get('/auth/favorites/me');
                setFavorites(favData);
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        }
        setLoading(false);
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.put('/auth/profile', formData);
            setProfile(data);
            setIsEditing(false);
            toast.success('Profile updated successfully!');
            // Also update global auth context
            currentUser && id === currentUser._id && setTimeout(() => window.location.reload(), 1500);
        } catch (error) {
            console.error('Failed to update profile:', error);
            const message = error.response?.data?.message || 'Failed to update profile.';
            toast.error(message);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, [id, currentUser]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-40">
           <Loader2 className="w-16 h-16 text-primary-600 animate-spin" />
           <p className="mt-4 text-primary-600 font-bold animate-pulse uppercase tracking-widest">Loading Chef Profile...</p>
        </div>
    );

    if (!profile) return <div>User not found.</div>;

    return (
        <div className="max-w-7xl mx-auto py-10 space-y-12">
            {/* Profile Header */}
            <section className="bg-white dark:bg-gray-900 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden border border-orange-50 dark:border-gray-800 group">
                <div className="absolute top-0 right-0 p-10 text-primary-50 dark:text-gray-800 group-hover:rotate-12 transition-transform duration-700">
                    <ChefHat size={150} />
                </div>
                
                {isEditing ? (
                    <form onSubmit={handleUpdateProfile} className="relative z-10 space-y-6 max-w-2xl">
                        <h2 className="text-3xl font-black text-gray-800 dark:text-white">Customize Your Chef Profile</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-gray-400">Public Name</label>
                                <input 
                                    type="text" 
                                    className="form-input" 
                                    value={formData.name} 
                                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-gray-400">Avatar URL</label>
                                <input 
                                    type="text" 
                                    className="form-input" 
                                    value={formData.avatar} 
                                    onChange={(e) => setFormData({...formData, avatar: e.target.value})} 
                                />
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-xs font-bold uppercase text-gray-400">Biography</label>
                                <textarea 
                                    className="form-input min-h-[100px]" 
                                    value={formData.bio} 
                                    onChange={(e) => setFormData({...formData, bio: e.target.value})} 
                                />
                            </div>
                        </div>
                        <div className="flex space-x-4">
                            <button type="submit" className="btn-primary">Save Changes</button>
                            <button type="button" onClick={() => setIsEditing(false)} className="px-8 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-bold hover:bg-gray-200 transition-all">Cancel</button>
                        </div>
                    </form>
                ) : (
                    <div className="flex flex-col md:flex-row items-center md:items-start space-y-8 md:space-y-0 md:space-x-12 relative z-10">
                        <div className="relative group">
                            <img 
                                src={profile.avatar} 
                                alt={profile.name} 
                                className="w-48 h-48 rounded-[2rem] object-cover border-8 border-orange-50 dark:border-gray-800 shadow-xl group-hover:scale-105 transition-all duration-500" 
                            />
                            {currentUser?._id === profile._id && (
                                <button 
                                    onClick={() => setIsEditing(true)}
                                    className="absolute -bottom-4 -right-4 p-3 bg-primary-600 text-white rounded-2xl shadow-lg border-4 border-white dark:border-gray-900 hover:bg-primary-700 transition-all"
                                >
                                    <Edit3 size={18} />
                                </button>
                            )}
                        </div>
                        
                        <div className="flex-grow text-center md:text-left space-y-4">
                            <div className="flex flex-col md:flex-row items-center md:justify-between space-y-4 md:space-y-0">
                                <div>
                                    <h1 className="text-4xl md:text-5xl font-black text-gray-800 dark:text-white tracking-tight">{profile.name}</h1>
                                    <p className="text-primary-600 font-bold mt-1 text-lg italic">{profile.bio}</p>
                                </div>
                                {currentUser?._id === profile._id && (
                                    <button 
                                        onClick={() => setIsEditing(true)}
                                        className="flex items-center space-x-2 px-8 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-primary-600 hover:text-white border border-gray-200 dark:border-gray-700 hover:border-transparent transition-all"
                                    >
                                        <Settings size={20} />
                                        <span>Edit Profile</span>
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4 border-t border-orange-50 dark:border-gray-800">
                                <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 font-medium bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-xl">
                                    <Mail size={16} />
                                    <span>{profile.email}</span>
                                </div>
                                <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 font-medium bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-xl">
                                    <Grid size={16} />
                                    <span>{recipes.length} Recipes Posted</span>
                                </div>
                                <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 font-medium bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-xl">
                                    <Calendar size={16} />
                                    <span>Joined {new Date(profile.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Dashboard Navigation */}
            <div className="flex items-center space-x-2 p-2 bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-orange-50 dark:border-gray-800 w-fit mx-auto md:mx-0">
                <button 
                    onClick={() => setActiveTab('recipes')}
                    className={`flex items-center space-x-2 px-8 py-4 rounded-2xl font-bold transition-all ${
                        activeTab === 'recipes' 
                        ? 'bg-primary-600 text-white shadow-xl shadow-primary-200' 
                        : 'text-gray-400 hover:bg-orange-50'
                    }`}
                >
                    <Grid size={20} />
                    <span>My Recipes</span>
                </button>
                {currentUser?._id === id && (
                    <button 
                        onClick={() => setActiveTab('favorites')}
                        className={`flex items-center space-x-2 px-8 py-4 rounded-2xl font-bold transition-all ${
                            activeTab === 'favorites' 
                            ? 'bg-primary-600 text-white shadow-xl shadow-primary-200' 
                            : 'text-gray-400 hover:bg-orange-50'
                        }`}
                    >
                        <Bookmark size={20} />
                        <span>Saved Recipes</span>
                    </button>
                )}
            </div>

            {/* Content Feed */}
            <section>
                 <AnimatePresence mode="wait">
                    {activeTab === 'recipes' ? (
                        <motion.div 
                            key="my-recipes"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                        >
                            {recipes.length > 0 ? recipes.map((recipe) => (
                                <RecipeCard key={recipe._id} recipe={recipe} />
                            )) : (
                                <div className="col-span-full py-20 bg-white dark:bg-gray-900 rounded-[2rem] border-2 border-dashed border-orange-100 dark:border-gray-800 flex flex-col items-center justify-center text-gray-400">
                                    <ChefHat className="w-16 h-16 mb-4 opacity-50" />
                                    <p className="text-xl font-bold tracking-tight uppercase text-center px-4">You haven't shared any recipes yet!</p>
                                    <Link to="/create" className="mt-4 text-primary-600 hover:underline font-bold">Start Cooking Now!</Link>
                                </div>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="favorites"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                        >
                            {favorites.length > 0 ? favorites.map((recipe) => (
                                <RecipeCard key={recipe._id} recipe={recipe} />
                            )) : (
                                <div className="col-span-full py-20 bg-white dark:bg-gray-900 rounded-[2rem] border-2 border-dashed border-orange-100 dark:border-gray-800 flex flex-col items-center justify-center text-gray-400">
                                    <Bookmark className="w-16 h-16 mb-4 opacity-50" />
                                    <p className="text-xl font-bold tracking-tight uppercase text-center px-4">No saved recipes found.</p>
                                    <Link to="/" className="mt-4 text-primary-600 hover:underline font-bold">Explore Content Feed</Link>
                                </div>
                            )}
                        </motion.div>
                    )}
                 </AnimatePresence>
            </section>
        </div>
    );
};

export default UserProfile;

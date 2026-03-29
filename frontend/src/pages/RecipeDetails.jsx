import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import { Heart, Clock, BarChart, Send, Trash2, Edit, User, MessageCircle, ArrowLeft, Share2, Printer, Bookmark, BookmarkCheck } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';

const RecipeDetails = () => {
  const { id } = useParams();
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);

  const fetchRecipe = async () => {
    try {
      const { data } = await api.get(`/recipes/${id}`);
      setRecipe(data);
      // Check if favorited from user state
      if (user && user.favorites) {
        setIsFavorited(user.favorites.some(fav => (fav._id || fav) === id));
      }
      const { data: commentData } = await api.get(`/comments/${id}`);
      setComments(commentData);
    } catch (error) {
      console.error(error);
      toast.error('Recipe not found!');
      navigate('/');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRecipe();
  }, [id, user]);

  const handleLike = async () => {
    if (!user) return toast.info('Please login to like recipes!');
    try {
      const { data } = await api.post(`/recipes/${id}/like`);
      setRecipe(prev => ({ ...prev, likes: data.likes }));
      toast.success(data.likes.includes(user._id) ? 'Added to liked recipes!' : 'Removed from likes.');
    } catch (error) {
      toast.error('Failed to like/unlike.');
    }
  };

  const handleFavorite = async () => {
    if (!user) return toast.info('Please login to save recipes!');
    try {
      const { data } = await api.post('/auth/favorite', { recipeId: id });
      setIsFavorited(data.includes(id));
      // Link the global user state with new favorite list
      setUser({ ...user, favorites: data });
      toast.success(data.includes(id) ? 'Added to favorites!' : 'Removed from favorites.');
    } catch (error) {
      console.error('Favorite Toggle Error:', error);
      const message = error.response?.data?.message || 'Failed to update favorites.';
      toast.error(message);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard! 📋');
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!user) return toast.info('Please login to comment!');
    if (!newComment.trim()) return;

    try {
      const { data } = await api.post('/comments', { recipeId: id, text: newComment });
      setComments([ { ...data, user: { name: user.name, avatar: user.avatar } }, ...comments]);
      setNewComment('');
      toast.success('Comment added!');
    } catch (error) {
      toast.error('Failed to add comment.');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await api.delete(`/recipes/${id}`);
        toast.success('Recipe deleted!');
        navigate('/');
      } catch (error) {
        toast.error('Failed to delete recipe.');
      }
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-40">
       <div className="w-16 h-16 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin"></div>
       <p className="mt-4 text-primary-600 font-bold animate-pulse">Loading recipe...</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto py-8">
      <Link to="/" className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-bold mb-8 group transition-all">
        <div className="p-2 rounded-full border border-primary-100 group-hover:bg-primary-50">
            <ArrowLeft size={18} />
        </div>
        <span>Back to Feed</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-12">
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="relative h-[30rem] w-full rounded-[2.5rem] overflow-hidden shadow-2xl">
                 <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
                 <div className="absolute inset-x-0 bottom-0 p-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
                    <div className="flex items-center space-x-2 mb-4">
                        <span className="px-4 py-1.5 rounded-full bg-primary-600 text-white text-sm font-bold shadow-lg shadow-black/20">
                            {recipe.category}
                        </span>
                        <div className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-medium border border-white/20">
                           <Clock size={16} />
                           <span>{recipe.cookingTime} mins</span>
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white leading-tight drop-shadow-md">{recipe.title}</h1>
                 </div>
              </div>

              <div className="flex items-center justify-between py-6 border-b border-orange-100">
                  <div className="flex items-center space-x-4">
                      <Link to={`/profile/${recipe.author._id}`} className="flex items-center space-x-3 group">
                          <img src={recipe.author.avatar} alt={recipe.author.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary-200 group-hover:border-primary-400 transition-all" />
                          <div>
                            <p className="font-bold text-gray-800 leading-tight">{recipe.author.name}</p>
                            <p className="text-xs font-semibold text-gray-400">Published on {new Date(recipe.createdAt).toLocaleDateString()}</p>
                          </div>
                      </Link>
                  </div>

                  <div className="flex items-center space-x-3">
                      <button onClick={handleLike} className="flex items-center space-x-2 px-5 py-2.5 rounded-full bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-red-500 transition-all border border-orange-50 font-bold group">
                         <Heart size={20} className={recipe.likes?.includes(user?._id) ? "fill-red-500 text-red-500" : "group-hover:scale-110 transition-transform"} />
                         <span>{recipe.likes?.length || 0} Likes</span>
                      </button>
                      <button onClick={handleFavorite} className="p-3 rounded-full bg-gray-50 hover:bg-yellow-50 text-gray-600 hover:text-yellow-600 transition-all border border-orange-50 group">
                         {isFavorited ? <BookmarkCheck size={20} className="fill-yellow-600 text-yellow-600" /> : <Bookmark size={20} className="group-hover:scale-110 transition-transform" /> }
                      </button>
                      <button onClick={handleShare} className="p-3 rounded-full bg-gray-50 hover:bg-primary-50 text-gray-600 hover:text-primary-600 transition-all border border-orange-50 group">
                         <Share2 size={20} className="group-hover:scale-110 transition-transform" />
                      </button>
                  </div>
              </div>

              <div className="prose prose-orange max-w-none text-gray-600 text-lg leading-relaxed italic border-l-4 border-primary-500 pl-6 py-2">
                 {recipe.description}
              </div>
           </motion.div>

           {/* Preparation Steps */}
           <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-10 shadow-sm border border-orange-50 dark:border-gray-800">
               <h2 className="text-3xl font-black text-gray-800 dark:text-white mb-10 flex items-center space-x-3 border-b-4 border-orange-50 dark:border-gray-800 pb-4 w-fit">
                  <span className="text-primary-600">Preparation</span>
                  <span className="text-gray-300 dark:text-gray-600">Steps</span>
               </h2>
               <div className="space-y-10">
                  {recipe.steps.map((step, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-start space-x-6 group"
                    >
                       <div className="h-12 w-12 flex-shrink-0 bg-primary-600 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-primary-200 group-hover:scale-110 transition-transform">
                          {index + 1}
                       </div>
                       <div className="flex-grow pt-2">
                          <p className="text-gray-700 text-lg leading-relaxed font-medium">
                            {step}
                          </p>
                       </div>
                    </motion.div>
                  ))}
               </div>
           </div>

           {/* Comments Section */}
           <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-10 shadow-sm border border-orange-50 dark:border-gray-800 space-y-10">
               <div className="flex items-center justify-between border-b-2 border-orange-50 dark:border-gray-800 pb-4">
                  <h2 className="text-2xl font-black text-gray-800 dark:text-white flex items-center space-x-2">
                     <MessageCircle className="text-primary-600" />
                     <span>Chef's Discussion ({comments.length})</span>
                  </h2>
               </div>

               <form onSubmit={handleCommentSubmit} className="space-y-4">
                   <textarea
                    className="form-input bg-gray-50 p-6 rounded-2xl border-orange-100 min-h-[120px] focus:bg-white text-lg transition-all"
                    placeholder="Share your experience or ask a question about this recipe..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                   />
                   <div className="flex justify-end">
                      <button type="submit" className="btn-primary py-3 px-8 text-lg font-bold flex items-center space-x-2">
                         <span>Post Comment</span>
                         <Send size={18} />
                      </button>
                   </div>
               </form>

               <div className="space-y-8 divide-y divide-orange-50">
                  <AnimatePresence>
                  {comments.length > 0 ? comments.map((comment) => (
                    <motion.div 
                      key={comment._id || Math.random()} 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }}
                      className="pt-8 space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <img src={comment.user.avatar} className="w-10 h-10 rounded-full object-cover shadow-sm" alt={comment.user.name} />
                                <div>
                                    <h4 className="font-bold text-gray-800">{comment.user.name}</h4>
                                    <p className="text-xs font-semibold text-gray-400">
                                       {new Date(comment.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-600 pl-14 text-md leading-relaxed">
                           {comment.text}
                        </p>
                    </motion.div>
                  )) : (
                    <p className="text-center py-10 text-gray-400 italic">No comments yet. Start the conversation!</p>
                  )}
                  </AnimatePresence>
               </div>
           </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
           {/* Author Tools */}
           {user?._id === recipe.author._id && (
             <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-xl border-l-[6px] border-primary-500 space-y-4 shadow-primary-200/10">
                <h3 className="font-black text-gray-800 dark:text-white uppercase tracking-wider text-sm">Chef's Toolkit</h3>
                <div className="grid grid-cols-2 gap-3">
                   <button className="flex items-center justify-center space-x-2 p-3 rounded-xl bg-orange-50 dark:bg-gray-800 text-primary-600 font-bold hover:bg-primary-600 hover:text-white transition-all">
                      <Edit size={18} />
                      <span>Edit</span>
                   </button>
                   <button onClick={handleDelete} className="flex items-center justify-center space-x-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/20 text-red-600 font-bold hover:bg-red-600 hover:text-white transition-all">
                      <Trash2 size={18} />
                      <span>Delete</span>
                   </button>
                </div>
             </div>
           )}

           {/* Ingredients Box */}
           <div className="bg-primary-600 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-white/5 group-hover:scale-125 transition-transform duration-500">
                  <Utensils size={150} />
              </div>
              <h3 className="text-3xl font-black mb-8 relative z-10 flex items-center space-x-3">
                 <span>Ingredients</span>
                 <Printer size={20} className="hover:text-orange-200 cursor-pointer transition-colors" />
              </h3>
              <ul className="space-y-6 relative z-10">
                 {recipe.ingredients.map((ing, idx) => (
                   <li key={idx} className="flex items-start space-x-4 border-b border-white/10 pb-4 last:border-0">
                      <div className="h-4 w-4 rounded-full bg-orange-400 mt-1 border-4 border-primary-700" />
                      <span className="font-semibold text-lg">{ing}</span>
                   </li>
                 ))}
              </ul>
              <div className="mt-10 pt-6 border-t border-white/10 text-center">
                  <p className="text-sm font-medium text-orange-200 tracking-wide uppercase italic">Double check your pantry!</p>
              </div>
           </div>

           {/* Stats Card */}
           <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-sm border border-orange-50 dark:border-gray-800 grid grid-cols-2 gap-6">
               <div className="text-center p-4 rounded-2xl bg-orange-50 dark:bg-gray-800">
                  <BarChart className="mx-auto text-primary-600 mb-2" />
                  <p className="text-xs font-bold text-gray-400 uppercase">Difficulty</p>
                  <p className="text-xl font-black text-gray-800 dark:text-white">{recipe.difficulty}</p>
               </div>
               <div className="text-center p-4 rounded-2xl bg-orange-50 dark:bg-gray-800">
                  <User className="mx-auto text-primary-600 mb-2" />
                  <p className="text-xs font-bold text-gray-400 uppercase">Servings</p>
                  <p className="text-xl font-black text-gray-800 dark:text-white">4 People</p>
               </div>
               <div className="col-span-2 p-6 rounded-2xl bg-gradient-to-br from-primary-600 to-orange-400 text-white text-center">
                  <p className="font-bold mb-1">Estimated Calories</p>
                  <p className="text-3xl font-black">450 kcal</p>
                  <p className="text-xs opacity-80 mt-2">Calculated per serving</p>
               </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// Simple Utensils icon for fallback if not exported by lucide
const Utensils = ({ size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
)

export default RecipeDetails;

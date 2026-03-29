import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import { Plus, Minus, Send, ChefHat, Image, Clock, BarChart, Type, Utensils, ListOrdered } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';

const CreateRecipe = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Lunch',
    cuisine: 'Global',
    dietaryPreference: 'Veg',
    cookingTime: 30,
    difficulty: 'Medium',
    image: '',
    ingredients: [''],
    steps: [''],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleListItemChange = (index, value, field) => {
    const list = [...formData[field]];
    list[index] = value;
    setFormData({ ...formData, [field]: list });
  };

  const addListItem = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const removeListItem = (index, field) => {
    const list = [...formData[field]];
    if (list.length > 1) {
      list.splice(index, 1);
      setFormData({ ...formData, [field]: list });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.ingredients.length === 0 || formData.steps.length === 0) {
      return toast.error("Please add at least one ingredient and step!");
    }

    setIsSubmitting(true);
    try {
      await api.post('/recipes', formData);
      toast.success('Recipe shared successfully!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create recipe.');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2rem] shadow-2xl p-10 border border-orange-100"
      >
        <div className="flex items-center space-x-3 mb-10 pb-6 border-b border-orange-50">
          <div className="bg-primary-50 p-2 rounded-xl border border-primary-200 shadow-sm">
            <ChefHat className="text-primary-600 w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-800">Share Your Masterpiece</h1>
            <p className="text-gray-400 font-medium italic">Your secret ingredients are safe with us... mostly!</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Title & Description */}
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center space-x-2">
                   <Type size={16} className="text-primary-500" />
                   <span>Recipe Title</span>
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="e.g., Spicy Thai Green Curry"
                  className="form-input bg-gray-50 h-14"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </div>

               <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center space-x-2">
                  <Utensils size={16} className="text-primary-500" />
                  <span>Brief Description</span>
                </label>
                <textarea
                  name="description"
                  required
                  rows="4"
                  placeholder="Share a short story about this dish..."
                  className="form-input bg-gray-50 p-4 resize-none"
                  value={formData.description}
                  onChange={handleInputChange}
                ></textarea>
              </div>
            </div>

            {/* Image & Stats */}
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center space-x-2">
                  <Image size={16} className="text-primary-500" />
                  <span>Image URL</span>
                </label>
                <input
                  type="text"
                  name="image"
                  required
                  placeholder="Paste a direct image link..."
                  className="form-input bg-gray-50 h-14"
                  value={formData.image}
                  onChange={handleInputChange}
                />
                 {formData.image && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 h-40 rounded-xl overflow-hidden shadow-inner border border-gray-100">
                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    </motion.div>
                 )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center space-x-2">
                       <Clock size={16} className="text-primary-500" />
                       <span>Time (min)</span>
                    </label>
                    <input
                      type="number"
                      name="cookingTime"
                      required
                      className="form-input bg-gray-50 h-12"
                      value={formData.cookingTime}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center space-x-2">
                       <BarChart size={16} className="text-primary-500" />
                       <span>Difficulty</span>
                    </label>
                    <select
                      name="difficulty"
                      className="form-input bg-gray-50 h-12"
                      value={formData.difficulty}
                      onChange={handleInputChange}
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>
              </div>

              <div className="space-y-4">
                  <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 block">Category</label>
                      <div className="flex flex-wrap gap-2 pt-1 text-xs">
                          {['Breakfast', 'Lunch', 'Dinner', 'Dessert'].map((cat) => (
                            <button
                               key={cat}
                               type="button"
                               onClick={() => setFormData({ ...formData, category: cat })}
                               className={`px-4 py-2 rounded-full border-2 transition-all font-bold ${
                                 formData.category === cat ? 'bg-primary-600 border-primary-600 text-white shadow-md scale-105' : 'bg-white border-orange-100 text-gray-400 hover:border-primary-200'
                               }`}
                            >
                               {cat}
                            </button>
                          ))}
                        </div>
                  </div>

                  <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 block">Cuisine</label>
                      <select
                        name="cuisine"
                        className="form-input bg-gray-50 h-10 w-full"
                        value={formData.cuisine}
                        onChange={handleInputChange}
                      >
                        <option value="Global">Global</option>
                        <option value="Indian">Indian</option>
                        <option value="Spanish">Spanish</option>
                        <option value="Mexican">Mexican</option>
                        <option value="Italian">Italian</option>
                        <option value="American">American</option>
                        <option value="Thai">Thai</option>
                        <option value="Mediterranean">Mediterranean</option>
                        <option value="Middle Eastern">Middle East</option>
                      </select>
                  </div>

                  <div className="space-y-2">
                       <label className="text-sm font-bold text-gray-700 block">Dietary Preference</label>
                       <div className="flex flex-wrap gap-2 pt-1 text-xs">
                          {['Veg', 'Non-Veg', 'Vegan'].map((diet) => (
                            <button
                               key={diet}
                               type="button"
                               onClick={() => setFormData({ ...formData, dietaryPreference: diet })}
                               className={`px-4 py-2 rounded-full border-2 transition-all font-bold ${
                                 formData.dietaryPreference === diet ? 'bg-green-600 border-green-600 text-white shadow-md scale-105' : 'bg-white border-orange-100 text-gray-400 hover:border-green-200'
                               }`}
                            >
                               {diet}
                            </button>
                          ))}
                        </div>
                  </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
            {/* Ingredients */}
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                    <ListOrdered size={20} className="text-primary-500" />
                    <span>Ingredients</span>
                 </h3>
                 <button 
                  type="button" 
                  onClick={() => addListItem('ingredients')}
                  className="p-2 bg-primary-100 text-primary-600 rounded-lg hover:bg-primary-600 hover:text-white transition-all shadow-sm"
                 >
                   <Plus size={18} />
                 </button>
              </div>
              
              <div className="space-y-3">
                 <AnimatePresence>
                  {formData.ingredients.map((ing, idx) => (
                    <motion.div 
                        key={`ing-${idx}`} 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }} 
                        className="flex items-center space-x-2"
                    >
                        <input
                           type="text"
                           placeholder="Add an ingredient..."
                           className="form-input bg-gray-50 h-12 text-sm"
                           value={ing}
                           onChange={(e) => handleListItemChange(idx, e.target.value, 'ingredients')}
                        />
                        <button 
                            type="button" 
                            onClick={() => removeListItem(idx, 'ingredients')} 
                            className="p-3 text-red-100 hover:text-red-500 transition-colors"
                        >
                           <Minus size={18} />
                        </button>
                    </motion.div>
                  ))}
                 </AnimatePresence>
              </div>
            </div>

            {/* Preparation Steps */}
            <div className="space-y-4">
               <div className="flex items-center justify-between mb-4">
                 <h3 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                    <Send size={20} className="text-primary-500" />
                    <span>Instructions</span>
                 </h3>
                 <button 
                    type="button" 
                    onClick={() => addListItem('steps')}
                    className="p-2 bg-primary-100 text-primary-600 rounded-lg hover:bg-primary-600 hover:text-white transition-all shadow-sm"
                 >
                   <Plus size={18} />
                 </button>
              </div>

               <div className="space-y-4">
                  <AnimatePresence>
                    {formData.steps.map((step, idx) => (
                      <motion.div 
                        key={`step-${idx}`} 
                        initial={{ opacity: 0, x: 10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: -10 }} 
                        className="flex items-start space-x-2"
                      >
                          <div className="h-12 w-12 flex-shrink-0 bg-orange-50 border border-orange-100 rounded-xl flex items-center justify-center font-black text-primary-600">
                             {idx + 1}
                          </div>
                          <textarea
                             placeholder="What should the chef do in this step?"
                             className="form-input bg-gray-50 p-3 h-12 min-h-12 max-h-32 text-sm"
                             value={step}
                             onChange={(e) => handleListItemChange(idx, e.target.value, 'steps')}
                          />
                          <button 
                            type="button" 
                            onClick={() => removeListItem(idx, 'steps')} 
                            className="p-3 text-red-100 hover:text-red-500 transition-colors pt-3"
                          >
                             <Minus size={18} />
                          </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
               </div>
            </div>
          </div>

          <div className="pt-10 flex justify-center">
             <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary px-12 py-5 text-xl font-black bg-gradient-to-r from-primary-600 to-orange-500 shadow-2xl flex items-center space-x-3 disabled:grayscale"
             >
                {isSubmitting ? <Loader2 className="animate-spin" /> : (
                  <>
                    <span>Publish Recipe</span>
                    <Send size={24} />
                  </>
                )}
             </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default CreateRecipe;

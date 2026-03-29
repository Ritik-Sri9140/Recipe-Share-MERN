import { ChefHat, Globe, Mail, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-orange-100 py-16 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center space-x-2 transition-transform hover:scale-105 duration-300 w-fit">
            <ChefHat className="text-primary-600 w-10 h-10" />
            <span className="text-2xl font-black bg-gradient-to-r from-primary-600 to-orange-400 bg-clip-text text-transparent tracking-tighter">
              RecipeShare
            </span>
          </Link>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs font-medium">
            "Cooking is an art, but all art requires a community." We believe in sharing the joy of gourmet cooking with every home.
          </p>
          <div className="flex space-x-5">
            <a href="#" className="p-2 rounded-xl bg-gray-50 text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300">
              <Globe className="w-5 h-5 focus:outline-none" />
            </a>
            <a href="mailto:hello@RecipeShare.com" className="p-2 rounded-xl bg-gray-50 text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300">
              <Mail className="w-5 h-5 focus:outline-none" />
            </a>
            <a href="#" className="p-2 rounded-xl bg-gray-50 text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300">
              <MessageSquare className="w-5 h-5 focus:outline-none" />
            </a>
          </div>
        </div>

        {/* Explore Section */}
        <div>
          <h4 className="font-black mb-6 text-gray-800 uppercase text-xs tracking-[0.2em]">Explore Feed</h4>
          <ul className="space-y-4">
            <li><Link to="/?category=Breakfast" className="text-sm text-gray-500 hover:text-primary-600 font-bold transition-colors">Morning Breakfast</Link></li>
            <li><Link to="/?category=Lunch" className="text-sm text-gray-500 hover:text-primary-600 font-bold transition-colors">Healthy Lunch</Link></li>
            <li><Link to="/?category=Dinner" className="text-sm text-gray-500 hover:text-primary-600 font-bold transition-colors">Gourmet Dinner</Link></li>
            <li><Link to="/?category=Dessert" className="text-sm text-gray-500 hover:text-primary-600 font-bold transition-colors">Sweet Desserts</Link></li>
          </ul>
        </div>

        {/* Support Section */}
        <div>
          <h4 className="font-black mb-6 text-gray-800 uppercase text-xs tracking-[0.2em]">Community</h4>
          <ul className="space-y-4">
            <li><Link to="/about" className="text-sm text-gray-500 hover:text-primary-600 font-bold transition-colors">About Our Vision</Link></li>
            <li><Link to="/privacy" className="text-sm text-gray-500 hover:text-primary-600 font-bold transition-colors">Privacy Principles</Link></li>
            <li><Link to="/terms" className="text-sm text-gray-500 hover:text-primary-600 font-bold transition-colors">Platform Terms</Link></li>
            <li><Link to="/support" className="text-sm text-gray-500 hover:text-primary-600 font-bold transition-colors">Help & Support</Link></li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div className="space-y-6">
          <h4 className="font-black mb-6 text-gray-800 uppercase text-xs tracking-[0.2em]">The Weekly Plate</h4>
          <p className="text-sm text-gray-500 font-medium italic">Join 50,000+ foodies getting our weekly best.</p>
          <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); alert("Delicious news is coming your way!"); }}>
            <div className="relative">
              <input
                type="email"
                placeholder="chef@example.com"
                required
                className="w-full pl-4 pr-12 py-3.5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-primary-500 text-sm font-semibold text-gray-700 transition-all placeholder:text-gray-300"
              />
              <button 
                 type="submit"
                 className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary-600 text-white rounded-xl hover:scale-105 transition-all shadow-lg shadow-primary-200"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="mt-20 pt-10 border-t border-orange-50 text-center">
        <p className="text-gray-400 text-xs font-bold tracking-widest uppercase">
          © {currentYear} RecipeShare Platform • Crafted with ✨ by Chefs for Chefs
        </p>
      </div>
    </footer>
  );
};

// Internal icon for the Newsletter button
const ArrowRight = ({ size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
)

export default Footer;

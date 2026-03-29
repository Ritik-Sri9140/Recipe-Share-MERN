import { motion } from 'framer-motion';
import { ChefHat, Shield, FileText, Users, Heart, Camera, Zap } from 'lucide-react';

const PageContainer = ({ children, title, icon: Icon }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-4xl mx-auto py-20 px-6 space-y-12"
  >
    <header className="text-center space-y-4">
      <div className="mx-auto w-20 h-20 bg-primary-100 rounded-3xl flex items-center justify-center text-primary-600 shadow-xl shadow-primary-50">
        <Icon size={40} />
      </div>
      <h1 className="text-5xl font-black text-gray-800 tracking-tight">{title}</h1>
      <div className="h-1.5 w-24 bg-primary-500 mx-auto rounded-full" />
    </header>
    <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-sm border border-orange-50 prose prose-orange max-w-none text-gray-600 leading-relaxed text-lg">
      {children}
    </div>
  </motion.div>
);

export const About = () => (
  <PageContainer title="About RecipeShare" icon={ChefHat}>
    <section className="space-y-8">
      <p className="text-2xl font-bold text-gray-800 leading-snug">
        RecipeShare was born in a small kitchen with a big dream: to connect the world through the universal language of food.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 not-prose py-8">
         <div className="p-6 rounded-2xl bg-orange-50 border border-orange-100 space-y-3">
            <Heart className="text-primary-600" />
            <h3 className="font-bold text-gray-800">Our Passion</h3>
            <p className="text-sm">We believe every recipe has a story worth sharing, from family heirlooms to modern experiments.</p>
         </div>
         <div className="p-6 rounded-2xl bg-orange-50 border border-orange-100 space-y-3">
            <Zap className="text-primary-600" />
            <h3 className="font-bold text-gray-800">Our Mission</h3>
            <p className="text-sm">To empower home cooks and professional chefs with tools to inspire creativity globally.</p>
         </div>
      </div>
      <h2>Our Story</h2>
      <p>
        Founded in 2026, we noticed that while there are many recipe sites, very few captured the essence of "Sharing". 
        RecipeShare isn't just a database; it is a living, breathing community where gourmet flavors meet digital elegance.
      </p>
      <h2>Why Join Us?</h2>
      <ul>
        <li><strong>Discovery:</strong> Find unique flavors you won't find on generic search engines.</li>
        <li><strong>Community:</strong> Get real-time feedback and tips from other food enthusiasts.</li>
        <li><strong>Showcase:</strong> A premium, portfolio-like profile for all your culinary creations.</li>
      </ul>
    </section>
  </PageContainer>
);

export const Privacy = () => (
  <PageContainer title="Privacy Policy" icon={Shield}>
    <section>
      <p>Last updated: March 2026</p>
      <h2>Your Data, Your Kitchen</h2>
      <p>At RecipeShare, we value your privacy as much as we value a perfectly seasoned steak. We are committed to protecting your personal information and being transparent about how we use it.</p>
      
      <h2>1. Information We Collect</h2>
      <p>We collect information to provide better services to our users. This includes:</p>
      <ul>
        <li>Account Information: Name, Email, and Bio.</li>
        <li>Culinary Content: Recipes, images, and comments you share.</li>
        <li>Usage Data: How you interact with our recipe feed.</li>
      </ul>

      <h2>2. How We Use It</h2>
      <p>We use your data to personalize your "Weekly Plate" recommendations and to improve the overall performance of the platform. We **never** sell your data to 3rd party advertising agencies.</p>

      <h2>3. Security</h2>
      <p>Your culinary secrets are safe with us. We use industry-standard encryption for all platform interactions and password storage.</p>
    </section>
  </PageContainer>
);

export const Terms = () => (
  <PageContainer title="Terms of Service" icon={FileText}>
    <section>
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing and using RecipeShare, you agree to follow the recipes for success outlined in these terms. Please read them carefully.</p>
      
      <h2>2. Content Ownership</h2>
      <p>You own all the original recipes and photos you upload. However, by posting them on RecipeShare, you grant us a license to show them to other hungry users in our feed.</p>

      <h2>3. Community Standards</h2>
      <p>RecipeShare is a place for positivity. We have zero tolerance for hate speech or unprofessional behavior. Let's keep the heat in the kitchen, not in the comments.</p>

      <h2>4. Prohibited Actions</h2>
      <p>Users are strictly prohibited from scraping data or attempting to bypass security protocols. Our developers work hard; please respect their craftsmanship.</p>
    </section>
  </PageContainer>
);

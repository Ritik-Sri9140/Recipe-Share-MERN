import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateRecipe from './pages/CreateRecipe';
import RecipeDetails from './pages/RecipeDetails';
import UserProfile from './pages/UserProfile';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { About, Privacy, Terms } from './pages/StaticPages';

function App() {
  const { user, loading } = useAuth();

  if (loading) return (
      <div className="flex h-screen items-center justify-center bg-orange-50">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
          <Route path="/create" element={user ? <CreateRecipe /> : <Navigate to="/login" />} />
          <Route path="/profile/:id" element={<UserProfile />} />
          
          {/* Static Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          
          {/* Support alias */}
          <Route path="/support" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, UserCheck, Loader2, ArrowRight, Phone } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { GoogleLogin } from '@react-oauth/google';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [method, setMethod] = useState('email');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, googleLogin, sendOtp, verifyOtp } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error("Passwords don't match!");
    }

    setIsSubmitting(true);
    try {
      await register(formData.name, formData.email, formData.password);
      toast.success('Account created successfully! Let\'s cook.');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed.');
    }
    setIsSubmitting(false);
  };

  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (!showOtp) {
        await sendOtp(phoneNumber);
        toast.success(`OTP sent to ${phoneNumber}`);
        setShowOtp(true);
      } else {
        await verifyOtp(phoneNumber, otp);
        toast.success('Account created successfully!');
        navigate('/');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Phone authentication failed.');
    }
    setIsSubmitting(false);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      await googleLogin(credentialResponse.credential);
      toast.success('Registration successful with Google!');
      navigate('/');
    } catch (error) {
      const msg = error?.response?.data?.message || error?.message || 'Google registration failed.';
      toast.error(msg);
    }
  };

  return (
    <div className="max-w-md mx-auto py-16 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full bg-white rounded-3xl shadow-xl shadow-orange-100 p-8 border border-orange-50"
      >
        <div className="flex flex-col items-center mb-10 overflow-hidden">
          <div className="bg-primary-50 p-3 rounded-2xl mb-4 border border-primary-100 shadow-inner">
             <UserCheck className="text-primary-600 w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-gray-800 tracking-tight">Create Account</h2>
          <p className="text-gray-500 font-medium italic mt-2 text-center max-w-[250px]">
             Begin your culinary journey with RecipeShare!
          </p>
        </div>

        <div className="flex space-x-4 mb-6">
          <button 
            onClick={() => setMethod('email')}
            className={`flex-1 py-2 font-bold rounded-xl ${method === 'email' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Email
          </button>
          <button 
            onClick={() => setMethod('phone')}
            className={`flex-1 py-2 font-bold rounded-xl ${method === 'phone' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Phone
          </button>
        </div>

        {method === 'email' ? (
          <form onSubmit={handleEmailSubmit} className="space-y-6">
            <div className="space-y-1 relative">
              <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400 w-5 h-5" />
                <input
                  type="text"
                  name="name"
                  required
                  className="form-input pl-12 h-14 bg-gray-50 border-orange-100 w-full rounded-xl border focus:border-primary-500 focus:ring-primary-500"
                  placeholder="Gordon Ramsay"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-1 relative">
              <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  required
                  className="form-input pl-12 h-14 bg-gray-50 border-orange-100 w-full rounded-xl border focus:border-primary-500 focus:ring-primary-500"
                  placeholder="chef@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-1 relative">
              <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400 w-5 h-5" />
                <input
                  type="password"
                  name="password"
                  required
                  className="form-input pl-12 h-14 bg-gray-50 border-orange-100 w-full rounded-xl border focus:border-primary-500 focus:ring-primary-500"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-1 relative">
              <label className="text-sm font-semibold text-gray-700 ml-1">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400 w-5 h-5 opacity-50" />
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  className="form-input pl-12 h-14 bg-gray-50 border-orange-100 w-full rounded-xl border focus:border-primary-500 focus:ring-primary-500"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-100 transition-all flex items-center justify-center space-x-2 text-lg active:scale-95 disabled:grayscale"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin w-6 h-6" />
              ) : (
                <>
                  <span>Sign Up Now</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handlePhoneSubmit} className="space-y-6">
            <div className="space-y-1 relative">
              <label className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400 w-5 h-5" />
                <input
                  type="tel"
                  required
                  disabled={showOtp}
                  className="form-input pl-12 h-14 bg-gray-50 border-orange-100 w-full rounded-xl border focus:border-primary-500 focus:ring-primary-500"
                  placeholder="+1234567890"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>
            </div>

            {showOtp && (
              <div className="space-y-1 relative">
                <label className="text-sm font-semibold text-gray-700 ml-1">OTP</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400 w-5 h-5" />
                  <input
                    type="text"
                    required
                    className="form-input pl-12 h-14 bg-gray-50 border-orange-100 w-full rounded-xl border focus:border-primary-500 focus:ring-primary-500"
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-100 transition-all flex items-center justify-center space-x-2 text-lg active:scale-95 disabled:grayscale"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin w-6 h-6" />
              ) : (
                <>
                  <span>{showOtp ? 'Verify OTP' : 'Send OTP'}</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>
        )}

        <div className="mt-6 flex flex-col items-center">
          <div className="flex items-center w-full my-2">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="px-3 text-xs text-gray-400 font-semibold uppercase">Or sign up with</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="w-full flex justify-center mt-3">
            {GOOGLE_CLIENT_ID ? (
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => toast.error('Google sign-up was cancelled or failed. Make sure popups are allowed.')}
                theme="outline"
                size="large"
                shape="pill"
                useOneTap={false}
              />
            ) : (
              <div className="w-full bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                <p className="text-amber-700 text-xs font-semibold">⚙️ Google Sign-In not configured</p>
                <p className="text-amber-600 text-xs mt-1">Add <code className="bg-amber-100 px-1 rounded">VITE_GOOGLE_CLIENT_ID</code> to <code className="bg-amber-100 px-1 rounded">frontend/.env</code></p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 text-center bg-gray-50/50 p-4 rounded-2xl border border-gray-100 italic font-medium">
          <p className="text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:underline font-bold transition-all inline-flex items-center space-x-1">
              <span>Login</span>
              <ArrowRight size={14} className="mt-1" />
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;

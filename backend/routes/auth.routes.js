const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  loginUser, 
  googleLogin,
  sendOtp,
  verifyOtp,
  getMe, 
  updateProfile, 
  toggleFavorite, 
  getFavorites 
} = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/google', googleLogin);
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile); // New PUT endpoint
router.post('/favorite', protect, toggleFavorite);
router.get('/favorites/me', protect, getFavorites);

module.exports = router;

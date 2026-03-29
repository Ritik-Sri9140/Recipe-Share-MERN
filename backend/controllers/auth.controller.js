const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);


// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
    expiresIn: '30d',
  });
};

// Register User
exports.registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    console.log('Registering user:', email);

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name, email, password });
    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (err) {
    console.error('Register Error:', err.message);
    if (!res.headersSent) res.status(500).json({ message: err.message });
    if (typeof next === 'function') next(err);
  }
};

// Login User
exports.loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    console.log('Logging in user:', email);

    const user = await User.findOne({ email }).select('+password');
    if (user && user.password && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (err) {
    console.error('Login Error:', err.message);
    if (!res.headersSent) res.status(500).json({ message: err.message });
    if (typeof next === 'function') next(err);
  }
};

// Google Login
exports.googleLogin = async (req, res, next) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ message: 'Google token is required' });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const { sub: googleId, email, name, picture } = payload;
    
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name,
        email,
        googleId,
        avatar: picture,
      });
    } else {
      // Link Google account to existing user if not already linked
      let changed = false;
      if (!user.googleId) {
        user.googleId = googleId;
        changed = true;
      }
      if (picture && (!user.avatar || user.avatar.includes('unsplash'))) {
        user.avatar = picture;
        changed = true;
      }
      if (changed) {
        await user.save({ validateBeforeSave: false });
      }
    }
    
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      token: generateToken(user._id),
    });
  } catch (err) {
    console.error('Google Login Error:', err);
    if (!res.headersSent) {
      const message = err.message?.includes('Invalid token') || err.message?.includes('Token used too late')
        ? 'Invalid or expired Google token. Please try signing in again.'
        : 'Failed to authenticate with Google: ' + err.message;
      res.status(500).json({ message });
    }
  }
};

// Send OTP
exports.sendOtp = async (req, res, next) => {
  try {
    const { phoneNumber } = req.body;
    if (!phoneNumber) return res.status(400).json({ message: 'Phone number is required' });

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    // Use upsert so a phone-only user doc is created without triggering password/name validators
    await User.findOneAndUpdate(
      { phoneNumber },
      { $set: { otp, otpExpires }, $setOnInsert: { name: 'User' } },
      { upsert: true, new: true, runValidators: false }
    );

    // Mock sending OTP - in production use Twilio
    console.log(`\n======================================`);
    console.log(`[MOCK SMS] OTP for ${phoneNumber}: ${otp}`);
    console.log(`======================================\n`);

    res.json({ message: 'OTP sent successfully', mockOtp: otp });
  } catch (err) {
    console.error('Send OTP Error:', err);
    if (!res.headersSent) res.status(500).json({ message: 'Failed to send OTP' });
  }
};

// Verify OTP
exports.verifyOtp = async (req, res, next) => {
  try {
    const { phoneNumber, otp } = req.body;
    const user = await User.findOne({ phoneNumber });

    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.otp !== otp) return res.status(400).json({ message: 'Invalid OTP' });
    if (user.otpExpires < new Date()) return res.status(400).json({ message: 'OTP expired' });

    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      phoneNumber: user.phoneNumber,
      token: generateToken(user._id),
    });
  } catch (err) {
    console.error('Verify OTP Error:', err);
    if (!res.headersSent) res.status(500).json({ message: 'Failed to verify OTP' });
  }
};

// Get Current User Profile
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (err) {
    console.error('GetMe Error:', err.message);
    if (!res.headersSent) res.status(500).json({ message: err.message });
    if (typeof next === 'function') next(err);
  }
};

// Update User Profile
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, bio, avatar } = req.body;
    console.log('Updating profile for user:', req.user.id, 'Data:', req.body);
    
    const user = await User.findById(req.user.id);

    if (user) {
      user.name = name || user.name;
      user.bio = bio || user.bio;
      user.avatar = avatar || user.avatar;

      const updatedUser = await user.save();
      console.log('Profile updated successfully');
      res.json(updatedUser);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (err) {
    console.error('UpdateProfile CRITICAL Error:', err);
    if (!res.headersSent) res.status(500).json({ message: err.message });
    if (typeof next === 'function') next(err);
  }
};

// Toggle Favorite Recipe
exports.toggleFavorite = async (req, res, next) => {
  try {
    const { recipeId } = req.body;
    console.log('Toggling favorite for recipe:', recipeId, 'User:', req.user.id);

    if (!recipeId) {
       return res.status(400).json({ message: 'Recipe ID is required' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!user.favorites) {
      user.favorites = [];
    }

    const isFavorite = user.favorites.some(fav => fav.toString() === recipeId);
    
    if (isFavorite) {
      user.favorites = user.favorites.filter(id => id.toString() !== recipeId);
      console.log('Removed from favorites');
    } else {
      user.favorites.push(recipeId);
      console.log('Added to favorites');
    }

    await user.save();
    console.log('User saved successfully');
    return res.status(200).json(user.favorites);
  } catch (err) {
    console.error('ToggleFavorite Final Error:', err.message);
    if (!res.headersSent) res.status(500).json({ message: err.message });
    if (typeof next === 'function') next(err);
  }
};

// Get User Favorites
exports.getFavorites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user.favorites);
  } catch (err) {
    console.error('GetFavorites Error:', err.message);
    if (!res.headersSent) res.status(500).json({ message: err.message });
    if (typeof next === 'function') next(err);
  }
};

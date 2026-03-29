const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Recipe = require('../models/Recipe');
const { protect } = require('../middleware/auth.middleware');

// Generic route to get any user's profile
router.get('/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const recipes = await Recipe.find({ author: req.params.id });

    res.json({ user, recipes });
  } catch (err) {
    next(err);
  }
});

// Update Profile
router.put('/profile', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { name, bio, avatar } = req.body;
    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (avatar) user.avatar = avatar;

    await user.save();
    res.json(user);
  } catch (err) {
    next(err);
  }
});

// Add/Remove Favorite
router.post('/favorite/:recipeId', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const recipeId = req.params.recipeId;

    if (user.favorites.includes(recipeId)) {
      user.favorites = user.favorites.filter(id => id.toString() !== recipeId);
    } else {
      user.favorites.push(recipeId);
    }

    await user.save();
    res.json(user);
  } catch (err) {
    next(err);
  }
});

// Get Favorite Recipes
router.get('/favorites/me', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'favorites',
      populate: { path: 'author', select: 'name avatar' }
    });
    res.json(user.favorites);
  } catch (err) {
    next(err);
  }
});

module.exports = router;

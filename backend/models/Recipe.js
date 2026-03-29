const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  ingredients: [{
    type: String,
    required: true,
  }],
  steps: [{
    type: String,
    required: true,
  }],
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Breakfast', 'Lunch', 'Dinner', 'Dessert'],
  },
  cookingTime: {
    type: Number,
    required: true,
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Easy', 'Medium', 'Hard'],
  },
  cuisine: {
    type: String,
    required: true,
    enum: ['Indian', 'Spanish', 'Italian', 'Mexican', 'American', 'Thai', 'Middle Eastern', 'Mediterranean', 'Global'],
    default: 'Global'
  },
  dietaryPreference: {
    type: String,
    required: true,
    enum: ['Veg', 'Non-Veg', 'Vegan'],
    default: 'Veg'
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Recipe', recipeSchema);

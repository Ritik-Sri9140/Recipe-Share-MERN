const express = require('express');
const router = express.Router();
const {
  createRecipe,
  getRecipes,
  getRecipe,
  updateRecipe,
  deleteRecipe,
  toggleLike
} = require('../controllers/recipe.controller');
const { protect } = require('../middleware/auth.middleware');

router.route('/')
  .get(getRecipes)
  .post(protect, createRecipe);

router.route('/:id')
  .get(getRecipe)
  .put(protect, updateRecipe)
  .delete(protect, deleteRecipe);

router.post('/:id/like', protect, toggleLike);

module.exports = router;

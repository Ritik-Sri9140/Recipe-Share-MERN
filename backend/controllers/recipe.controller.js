const Recipe = require('../models/Recipe');
const User = require('../models/User');

// Create Recipe
exports.createRecipe = async (req, res, next) => {
  try {
    const { title, description, ingredients, steps, category, cookingTime, difficulty, image } = req.body;

    const recipe = await Recipe.create({
      title,
      description,
      ingredients,
      steps,
      category,
      cookingTime,
      difficulty,
      image,
      author: req.user.id,
    });

    res.status(201).json(recipe);
  } catch (err) {
    next(err);
  }
};

// Get All Recipes with filters
exports.getRecipes = async (req, res, next) => {
  try {
    const { category, difficulty, cookingTime, search, cuisine, dietaryPreference } = req.query;
    let query = {};

    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;
    if (cuisine) query.cuisine = cuisine;
    if (dietaryPreference) query.dietaryPreference = dietaryPreference;
    if (cookingTime) query.cookingTime = { $lte: cookingTime };
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    const recipes = await Recipe.find(query)
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 });

    res.json(recipes);
  } catch (err) {
    next(err);
  }
};

// Get Single Recipe
exports.getRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('author', 'name avatar');
    if (recipe) {
      res.json(recipe);
    } else {
      res.status(404).json({ message: 'Recipe not found' });
    }
  } catch (err) {
    next(err);
  }
};

// Update Recipe
exports.updateRecipe = async (req, res, next) => {
  try {
    let recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    if (recipe.author.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to update this recipe' });
    }

    recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json(recipe);
  } catch (err) {
    next(err);
  }
};

// Delete Recipe
exports.deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    if (recipe.author.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to delete this recipe' });
    }

    await recipe.deleteOne();
    res.json({ message: 'Recipe removed' });
  } catch (err) {
    next(err);
  }
};

// Like/Unlike Recipe
exports.toggleLike = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    if (recipe.likes.includes(req.user.id)) {
      recipe.likes = recipe.likes.filter(id => id.toString() !== req.user.id);
    } else {
      recipe.likes.push(req.user.id);
    }

    await recipe.save();
    res.json(recipe);
  } catch (err) {
    next(err);
  }
};

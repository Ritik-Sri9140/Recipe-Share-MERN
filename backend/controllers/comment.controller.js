const Comment = require('../models/Comment');
const Recipe = require('../models/Recipe');

// Add Comment
exports.addComment = async (req, res, next) => {
  try {
    const { recipeId, text } = req.body;

    const recipe = await Recipe.findById(recipeId);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    const comment = await Comment.create({
      user: req.user.id,
      recipe: recipeId,
      text,
    });

    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

// Get Recipe Comments
exports.getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ recipe: req.params.recipeId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (err) {
    next(err);
  }
};

// Delete Comment
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to delete this comment' });
    }

    await comment.deleteOne();
    res.json({ message: 'Comment removed' });
  } catch (err) {
    next(err);
  }
};

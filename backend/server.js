const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// DB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/recipe-sharing-app')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Routes placeholders
app.get('/', (req, res) => {
  res.send('Recipe Sharing App API is running...');
});

// Import Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/recipes', require('./routes/recipe.routes'));
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/comments', require('./routes/comment.routes'));

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

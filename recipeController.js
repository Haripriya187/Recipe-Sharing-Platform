const mongoose = require('mongoose');
const Recipe = require('../models/Recipe');
const cloudinary = require('../utils/cloudinary');

exports.createRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, steps, category } = req.body;
    if (!title) return res.status(400).json({ message: 'Title required' });

    const images = [];
    if (req.files && req.files.length) {
      for (const file of req.files) {
        const b64 = file.buffer.toString('base64');
        const dataURI = `data:${file.mimetype};base64,${b64}`;
        const result = await cloudinary.uploader.upload(dataURI, { folder: 'recipes' });
        images.push({ url: result.secure_url, public_id: result.public_id });
      }
    }

    const recipe = await Recipe.create({
      title,
      description,
      ingredients: typeof ingredients === 'string' ? JSON.parse(ingredients || '[]') : ingredients || [],
      steps: typeof steps === 'string' ? JSON.parse(steps || '[]') : steps || [],
      category,
      images,
      author: req.userId
    });

    res.status(201).json(recipe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getRecipes = async (req, res) => {
  try {
    const { category, q } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (q) filter.title = { $regex: q, $options: 'i' };

    const recipes = await Recipe.find(filter).populate('author', 'name email').sort({ createdAt: -1 });
    res.json(recipes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getRecipeById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid recipe ID' });
    }

    const recipe = await Recipe.findById(req.params.id).populate('author', 'name email');
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    res.json(recipe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateRecipe = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid recipe ID' });
    }

    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Not found' });
    if (recipe.author.toString() !== req.userId) return res.status(403).json({ message: 'Forbidden' });

    const { title, description, ingredients, steps, category } = req.body;
    if (title) recipe.title = title;
    if (description) recipe.description = description;
    if (ingredients) recipe.ingredients = typeof ingredients === 'string' ? JSON.parse(ingredients) : ingredients;
    if (steps) recipe.steps = typeof steps === 'string' ? JSON.parse(steps) : steps;
    if (category) recipe.category = category;

    if (req.files && req.files.length) {
      for (const file of req.files) {
        const b64 = file.buffer.toString('base64');
        const dataURI = `data:${file.mimetype};base64,${b64}`;
        const result = await cloudinary.uploader.upload(dataURI, { folder: 'recipes' });
        recipe.images.push({ url: result.secure_url, public_id: result.public_id });
      }
    }

    await recipe.save();
    res.json(recipe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid recipe ID' });

    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    if (recipe.author.toString() !== req.userId) return res.status(403).json({ message: 'Forbidden' });

    await Promise.all(
      recipe.images.map(img => img.public_id ? cloudinary.uploader.destroy(img.public_id) : null)
    );

    await recipe.deleteOne();
    res.json({ message: 'Recipe deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const router = require('express').Router();
const recipeController = require('../controllers/recipeController');
const auth = require('../middleware/authMiddleware');
const multer = require('multer');

const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } }); 

router.get('/', recipeController.getRecipes);
router.get('/:id', recipeController.getRecipeById);
router.post('/', auth, upload.array('images', 5), recipeController.createRecipe);
router.put('/:id', auth, upload.array('images', 5), recipeController.updateRecipe);
router.delete('/:id', auth, recipeController.deleteRecipe);

module.exports = router;

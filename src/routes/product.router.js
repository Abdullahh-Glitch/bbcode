const express = require('express');
const router = express.Router();
const productSchema = require('../validators/product.validator');
const validateSchema = require('../middlewares/validateSchema');
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/product.controller');

// Routes
router.post('/', validateSchema(productSchema), createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);
router.put('/:id', validateSchema(productSchema), updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;

const Product = require('../models/product.model');
const ApiError = require('../utils/ApiError');

// Create product
exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Product creation failed",
      error: err.message
    });
  }
};

// Get all products
exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ deleted: false });
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (err) {
    next(err);
  }
};

// Get single product
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product || product.deleted) {
      return next(new ApiError(404, 'Product not found'));
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// Update product
exports.updateProduct = async (req, res, next) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) {
      return next(new ApiError(404, 'Product not found'));
    }
    res.json({ success: true, message: 'Product updated', data: updated });
  } catch (err) {
    next(err);
  }
};

// Soft delete product
exports.deleteProduct = async (req, res, next) => {
  try {
    const deleted = await Product.findByIdAndUpdate(
      req.params.id,
      { deleted: true, is_active: false },
      { new: true }
    );
    if (!deleted) {
      return next(new ApiError(404, 'Product not found'));
    }
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
};

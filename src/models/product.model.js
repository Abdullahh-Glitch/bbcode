const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      trim: true
    },
    brand: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    barcode: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    opening_stock: {
      type: Number,
      required: true,
      min: 0
    },
    current_stock: {
      type: Number,
      required: true,
      min: 0
    },
    minimum_stock: {
      type: Number,
      default: 0
    },
    unit: {
      type: String,
      required: true
    },
    is_active: {
      type: Boolean,
      default: true
    },
    added_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    updated_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    deleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: { createdAt: 'added_date', updatedAt: 'updated_date' } }
);

module.exports = mongoose.model('Product', productSchema);

const Joi = require('joi');

const productSchema = Joi.object({
  category: Joi.string().trim().required(),
  brand: Joi.string().trim().required(),
  description: Joi.string().trim().required(),
  barcode: Joi.string().trim().required(),
  default_sales_price: Joi.number().positive().optional().allow(null),
  opening_stock: Joi.number().min(0).required(),
  current_stock: Joi.number().min(0).required(),
  minimum_stock: Joi.number().min(0).default(0),
  unit: Joi.string().trim().required(),
  is_active: Joi.boolean().default(true),
  added_by: Joi.string().hex().length(24).required(), // ObjectId
  updated_by: Joi.string().hex().length(24).optional().allow(null),
  deleted: Joi.boolean().default(false)
});

module.exports = productSchema;

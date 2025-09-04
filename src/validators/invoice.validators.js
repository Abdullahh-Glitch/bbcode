const Joi = require('joi');
const mongoose = require('mongoose');

const objectId = Joi.string().custom((value, helpers) => {
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return helpers.error('any.invalid');
  }
  return value;
}, 'ObjectId Validation');

const invoiceValidation = Joi.object({
  type: Joi.string().valid('PURCHASE', 'SALE').required(),
  grandTotal: Joi.number().required(),
  fare: Joi.number().default(0),
  total_discount: Joi.number().default(0),
  metadata: Joi.object().default({}),
  created_by: objectId.required(),
});

module.exports = { invoiceValidation };
// src/models/invoice.model.js
const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['PURCHASE', 'SALE'],
      required: true,
    },
    grandTotal: {
      type: Number,
      required: true,
    },
    fare: {
      type: Number,
      default: 0,
    },
    total_discount: {
      type: Number,
      default: 0,
    },
    metadata: {
      type: Object,
      default: {},
    },
    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Invoice', invoiceSchema);

const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  mobile: String,
  items: [
    {
      name: String,
      price: Number,
      qty: Number
    }
  ],
  freeItem: {
    name: String,
    price: Number
  },
  total: Number,
  token: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);
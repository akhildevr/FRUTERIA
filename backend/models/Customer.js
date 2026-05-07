const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  mobile: String,
  orderCount: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Customer", customerSchema);
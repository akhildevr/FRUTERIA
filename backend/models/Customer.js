const mongoose = require("mongoose");
const customerSchema = new mongoose.Schema({
mobile: {
type: String,
required: true,
unique: true
},
orderCount: {
type: Number,
default: 0
}
});
module.exports = mongoose.model("Customer", customerSchema);
const Order = require("../models/Order");
const Customer = require("../models/Customer");
let tokenCounter = 1;
exports.createOrder = async (req, res) => {
try {
const {
mobile,
items,
freeItem
} = req.body;
let customer = await Customer.findOne({ mobile });
if (!customer) {
customer = new Customer({ mobile });
}
customer.orderCount += 1;
const eligible = customer.orderCount % 3 === 0;
const subtotal = items.reduce((sum, item) => {
return sum + (item.price * item.qty);
}, 0);
let discount = 0;
if (eligible && freeItem) {
discount = freeItem.price;
}
const total = subtotal - discount;
const order = new Order({
mobile,
items,
freeItem: eligible ? freeItem : null,
subtotal,
discount,
total,

token: tokenCounter++
});
await customer.save();
await order.save();
res.status(201).json({
success: true,
eligible,
order
});
} catch (err) {
res.status(500).json({
success: false,
message: err.message
});
}
};
exports.getOrders = async (req, res) => {
const orders = await Order.find()
.sort({ createdAt: -1 });
res.json(orders);
};
const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
router.get("/sales", async (req, res) => {
const orders = await Order.find();
const totalSales = orders.reduce((sum, order) => {
return sum + order.total;
}, 0);
const totalOrders = orders.length;
const totalFree = orders.filter(order => order.discount > 0).length;

res.json({
totalSales,
totalOrders,
totalFree
});
});
module.exports = router;
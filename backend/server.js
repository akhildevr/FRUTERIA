const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Order = require("./models/Order");
const Customer = require("./models/Customer");
const Item = require("./models/Item");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

let tokenCounter = 1;

app.post("/api/orders", async (req, res) => {
  const { mobile, items, freeItem } = req.body;

  let customer = await Customer.findOne({ mobile });

  if (!customer) {
    customer = new Customer({ mobile });
  }

  customer.orderCount += 1;

  const eligible = customer.orderCount % 3 === 0;

  let discount = 0;

  if (eligible && freeItem) {
    discount = freeItem.price;
  }

  const subtotal = items.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  const total = subtotal - discount;

  const order = new Order({
    mobile,
    items,
    freeItem: eligible ? freeItem : null,
    total,
    token: tokenCounter++
  });

  await customer.save();
  await order.save();

  res.json(order);
});

app.get("/api/admin/sales", async (req, res) => {
  const orders = await Order.find();

  const total = orders.reduce((sum, o) => sum + o.total, 0);

  res.json({
    total,
    count: orders.length,
    orders
  });
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Server Running");
});
const express = require("express");
const router = express.Router();

const Customer = require("../models/Customer");

router.get("/", async (req, res) => {
  const customers = await Customer.find()
    .sort({ orderCount: -1 });

  res.json(customers);
});

module.exports = router;
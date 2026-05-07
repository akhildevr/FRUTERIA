const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const orderRoutes = require("./routes/orderRoutes");
const itemRoutes = require("./routes/itemRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const customerRoutes = require("./routes/customerRoutes");
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI)
.then(() => {
console.log("MongoDB Connected");
})
.catch(err => console.log(err));
app.use("/api/orders", orderRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/admin", analyticsRoutes);
app.use("/api/customers", customerRoutes);
app.listen(process.env.PORT || 5000, () => {
console.log("Server Running");
});
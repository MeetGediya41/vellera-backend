const express = require("express");

const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const userRoutes = require("./routes/userRoutes");

const productRoutes = require("./routes/productRoutes");

const orderRoutes = require("./routes/orderRoutes");

const app = express();


// Middleware
app.use(cors());

app.use(express.json());


// Main Route
app.get("/", (req, res) => {
  res.send("VELLERA API Running");
});


// Routes
app.use("/api/auth", authRoutes);

app.use("/api/user", userRoutes);

app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);


module.exports = app;
const express = require("express");
const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Import product routes
const productRoutes = require("./route/product");


// Home route
app.get("/", (req, res) => {
  res.send("Welcome to the E-Commerce API!");
});

// Use product routes
app.use("/products", productRoutes);

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

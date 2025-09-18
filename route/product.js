const express = require("express");
const router = express.Router();

// Import product controller
//const productController = require("../controllers/productController");
const productController = require("../controllers/productcontrollers");

// Routes using controller functions
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.post("/", productController.addProduct);

module.exports = router;

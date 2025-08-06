const express = require("express");
const router = express.Router();

// Single 1 INR product
const product = {
  id: 9999,
  title: "Test Product",
  price: 1.0, // Price in INR
  description: "A test product priced at 1 INR for payment testing",
  category: "Testing",
  image: "https://via.placeholder.com/150",
  rating: { rate: 4.5, count: 10 },
};

// Get all products (single product)
router.get("/", (req, res) => {
  res.json({ success: true, products: [product] });
});

// Get single product
router.get("/:id", (req, res) => {
  const { id } = req.params;
  if (parseInt(id) === product.id) {
    return res.json({ success: true, product });
  }
  res.status(404).json({ success: false, error: "Product not found" });
});

module.exports = router;
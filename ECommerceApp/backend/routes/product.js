const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");

// Add Product
router.post("/", authMiddleware, async (req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json(product);
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

// Get All Products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();

        res.json(products);
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

module.exports = router;
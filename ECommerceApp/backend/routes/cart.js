const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");
const authMiddleware = require("../middleware/authMiddleware");

// GET CART
router.get("/", authMiddleware, async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user.id })
            .populate("items.product");

        if (!cart) {
            cart = await Cart.create({
                user: req.user.id,
                items: []
            });
        }

        res.json(cart);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ADD TO CART
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            cart = new Cart({
                user: req.user.id,
                items: []
            });
        }

        const existingItem = cart.items.find(
            item => item.product.toString() === productId
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                product: productId,
                quantity
            });
        }

        await cart.save();

        res.json(cart);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// REMOVE ITEM FROM CART
router.delete("/remove/:productId", authMiddleware, async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        cart.items = cart.items.filter(
            item => item.product.toString() !== req.params.productId
        );

        await cart.save();

        res.json(cart);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");


// Create Order
router.post("/", authMiddleware, async (req, res) => {
    try {

        const order = new Order({
            userId: req.user.id,
            products: req.body.products,
            totalAmount: req.body.totalAmount
        });

        await order.save();

        res.status(201).json(order);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
});


// Get My Orders
router.get("/", authMiddleware, async (req, res) => {
    try {

        const orders = await Order.find({
            userId: req.user.id
        }).populate("products.productId");

        res.json(orders);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
});


// Update Order Status
router.put("/:id", authMiddleware, async (req, res) => {
    try {

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status
            },
            {
                new: true
            }
        );

        res.json(order);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
});


// Delete Order
router.delete("/:id", authMiddleware, async (req, res) => {
    try {

        await Order.findByIdAndDelete(req.params.id);

        res.json({
            message: "Order Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
});


module.exports = router;
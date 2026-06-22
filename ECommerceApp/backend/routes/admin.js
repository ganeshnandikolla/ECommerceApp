const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


console.log("ADMIN ROUTE LOADED");


// Get Orders
router.get("/orders", authMiddleware, adminMiddleware, async(req,res)=>{

    try{

        const orders = await Order.find()
        .populate("products.productId");

        res.json(orders);

    }catch(err){

        res.status(500).json({
            error:err.message
        });

    }

});


// Get Products
router.get("/products", authMiddleware, adminMiddleware, async(req,res)=>{

    try{

        const products = await Product.find();

        res.json(products);

    }catch(err){

        res.status(500).json({
            error:err.message
        });

    }

});



// Add Product
router.post("/products", authMiddleware, adminMiddleware, async(req,res)=>{

    try{

        const product = new Product(req.body);

        await product.save();

        res.status(201).json(product);


    }catch(err){

        res.status(500).json({
            error:err.message
        });

    }

});



// Delete Product
router.delete("/products/:id", authMiddleware, adminMiddleware, async(req,res)=>{

    try{

        await Product.findByIdAndDelete(req.params.id);


        res.json({
            message:"Product deleted"
        });


    }catch(err){

        res.status(500).json({
            error:err.message
        });

    }

});



module.exports = router;
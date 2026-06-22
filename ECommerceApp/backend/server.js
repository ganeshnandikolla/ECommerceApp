const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.get("/hello", (req,res)=>{
    res.send("HELLO WORKING");
});

app.use(cors());
app.use(express.json());


// Routes
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/product");
const orderRoutes = require("./routes/order");
const cartRoutes = require("./routes/cart");
const adminRoutes = require("./routes/admin");


app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/admin", adminRoutes);


// TEST
app.get("/test-admin", (req,res)=>{
    res.send("SERVER TEST WORKING");
});


app.get("/",(req,res)=>{
    res.send("ECommerce API is running...");
});


// Database
mongoose
.connect(process.env.MONGO_URI)
.then(()=>{

    console.log("MongoDB Connected Successfully");

    app.listen(5000,()=>{
        console.log("Server running on port 5000");
    });

})
.catch(err=>{

    console.log(err);

});
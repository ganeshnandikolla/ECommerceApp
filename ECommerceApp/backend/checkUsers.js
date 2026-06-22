const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
.then(async()=>{

    const users = await User.find();

    console.log(users);

    process.exit();

})
.catch(err=>{
    console.log(err);
});
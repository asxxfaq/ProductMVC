const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name:{type:String,required:true},
    price:Number,
    description:String,
    Image:String
});

const product = mongoose.model("product",productSchema);
module.exports=product;
const mongoose =require("mongoose");

const productSchema=new mongoose.Schema({
    id:{
        type: Number,
        required:true,
        unique:true,
    },
    productName:{
        type:String,
        required:true,
        trim:true,
    },
    costPrice:{
        type:Number,
        required:true,
        min:0,
    },
    sellingPrice:{
        type:Number,
        required:true,
        min:0,
    }
})

const Product=mongoose.model('Product',productSchema);
module.exports=Product;
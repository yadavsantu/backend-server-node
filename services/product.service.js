const Product=require('../models/product.model');
async function createProduct(productData){
    return Product.create(productData);
}
async function getProducts(){
    return Product.find();
}
async function getProductById(id){
    return Product.findOne({id});
}
module.exports={createProduct,getProducts,getProductById};


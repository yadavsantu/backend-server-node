const express=require('express');
const productController = require('../controllers/product.controller');
const router=express.Router();
router.post('/',productController.createProduct);
router.get('/',productController.getProduct);
router.get('/:id',productController.getProductById)

module.exports=router;
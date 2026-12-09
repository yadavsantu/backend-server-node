const {productInputSchema}=require('../schema/product.schema');
const productService=require('../services/product.service');

async function createProduct(req, res) {
  const result = productInputSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: result.error.issues,
    });
  }

  try {
    const product = await productService.createProduct(result.data);
    return res.status(201).json(product);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        error: 'Product ID already exists.',
      });
    }

    console.error(error);
    return res.status(500).json({
      error: 'Could not create product.',
    });
  }
}

async function getProduct(req,res) {
    try {
        const products=await productService.getProducts();
        res.json(products);
        
    } catch (error) {
        return res.status(500).json({
            erro:"Could not fetch products."
        })
        
    }
    
}
async function getProductById(req,res) {
    const id=Number(req.params.id);
    if(!Number.isInteger(id)||id<=0){
        return res.status(400).json({
            erro:"Invalid Product ID"
        })
    }
    try {
        const product=await productService.getProductById(id);
        if(!product){
            return res.status(404).json({
                error:"Product Not Found."
            })

        }
        return res.json(product);
        
    } catch (error) {
        return res.status(500).json({
            error:"Could not fetch product."
        })
        
    }
    
}

module.exports={
    createProduct,
    getProduct,
    getProductById,

}
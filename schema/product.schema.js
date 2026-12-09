const {z}=require('zod');
const productInputSchema=z.object({
    id:z.number().int().positive(),
    productName:z.string().trim().min(1),
    costPrice:z.number().nonnegative(),
    sellingPrice:z.number().nonnegative(),
})

module.exports={productInputSchema};


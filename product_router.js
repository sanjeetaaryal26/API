import express from 'express';

const productRouter=express.Router();
productRouter.get('/',(req,res)=>{
    res.send('Get all products');
}); 
productRouter.get('/:pid',(req,res)=>{
    const productId=req.params.id;
    res.send(`Product:${productId}`);
});


//post
productRouter.post('/', (req, res) => {
    const newproduct = req.body;
    console.log(newproduct,req.body.name);
    res.status(201).send('Product created');
  });

  //PUT
  productRouter.put('/:pid', (req, res) => {
    const productId = req.params.id;
    const updatedProduct = req.body;
    console.log(`Update ${productId}:`, updatedProduct);
    res.send(` ${productId} updated`);
  });

  //patch-Partial update
  productRouter.patch('/:id/edit',(req,res)=>{
    const productId=req.params.id;
    const updateFields=req.body;
    console.log(`Patch ${productId}:`,updates);
    res.send(` ${productId} patched`);
  });

  //delete
  productRouter.delete('/:id',(req,res)=>{
    const productId=req.params.id;
    console.log(`Delete product: ${productId}`);
    res.send(`${productId} deleted`);
  }); 

  export default productRouter;
  
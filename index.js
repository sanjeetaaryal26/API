//const express = require('express');//common js syntax
import express from 'express';//es6 module syntax
import bodyParser from 'body-parser';
import productRouter from './product_router.js';  
const app = express();
const port = 3000;

//client->server request body
app.use(bodyParser.json());//application/json
app.use(bodyParser.urlencoded({ extended: true }));//form-data



  app.use('/api/products',productRouter);//mount the router


app.get('/', (req, res) => {
  res.send('Hello World!');
});
  

app.get(
    '/api/data/user/:uid/:type/:actions',//path
    (req, res) => {//function /behaviour
        console.log(req.params);
        const uid = req.params.uid;
        console.log(uid)
        const query = req.query
        console.log(query)
        console.log(query.name)
        res.status(200).send(`User: ${uid}`)
      }
    )

app.listen(port, () => {
  console.log(`Running http://localhost:${port}`);
}
);
//module.exports = app;//common js export
export default app;//es6 export


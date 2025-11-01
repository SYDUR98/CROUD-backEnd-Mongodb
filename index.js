const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const port = process.env.PORT || 3000;
//smartserver
//RlMrzsghI9d4yDBU

// middleware
app.use(cors());
app.use(express.json());

const uri =
  "mongodb+srv://smartserver:RlMrzsghI9d4yDBU@cluster0.chduhq7.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("Smart server is running");
});

async function run() {
  try {
    await client.connect();
    const db = client.db('smart_db')   // any name -> smart_bd
    const productCollection = db.collection('products')   // any name -> products

    app.get('/products',async(req,res)=>{
      const cursor = productCollection.find()
      const result = await cursor.toArray();
      res.send(result)
    })

    app.get('/products/:id',async(req,res)=>{
      const id = req.params.id
      const query = {_id: new ObjectId(id)}
      const result = await productCollection.findOne(query)
      res.send(result)
    })

    app.post('/products',async(req,res)=>{
       const newProduct = req.body;
       const result = await productCollection.insertOne(newProduct);
       res.send(result)
    })

    app.patch('/products/:id',async(req,res)=>{
      const id = req.params.id;
      const updatedProduct = req.body;
      const query = {_id:new ObjectId(id)}
      const update = {
        $set: {
          name : updatedProduct.name,
          price: updatedProduct.price
        }
      }
      const result = await productCollection.updateOne(query,update);
      res.send(result)
    })

    app.delete('/products/:id',async(req,res)=>{
      const id = req.params.id
      const query = {_id: new ObjectId(id)}
      const result = await productCollection.deleteOne(query)
      res.send(result)
    })



    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Smart server is running port:${port}`);
});

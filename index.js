const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require('cors');
const app = express();
const port = process.env.port  || 5000;


//middleware
app.use(cors());
app.use(express.json());



//user = imrans_db
//pass = imrans_db
const uri = "mongodb+srv://imrans_db:imrans_db@firstcluster.d11y8mu.mongodb.net/?retryWrites=true&w=majority&appName=FirstCluster&tls=true&ssl=true";


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});





app.get('/', (req,  res) =>{
    console.log("Crud Server runnimg");
});

app.listen(port, ()=>{
    console.log(`simple crud server running on port = ${port}`);
});


async function run() {

    try{
        await client.connect();
        await client.db("imrans_db").command({ping: 1});
        console.log("pinged your deployment.  Successfully connected to mongodb");
    }
    finally{

    }
}
run().catch(console.dir);

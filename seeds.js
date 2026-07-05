const mongoose = require("mongoose");
const Product = require("./models/product");

const seedProducts = [
  {
    name: "Product 1",
    price: 100000,
    description: "This is product 1"
  },
  {
    name: "Product 2",
    price: 5000000,
    description: "This is product 2"
  },
  {
    name: "Product 3",
    price: 20000,
    description: "This is product 3"
  }
];


mongoose.connect("mongodb://localhost:27017/crud-express")
.then(async () => {
  console.log("Connected to MongoDB");
  
  // Clear existing products
  await Product.deleteMany({});
    
    // Insert seed products
    await Product.insertMany(seedProducts); 

    console.log("Seed data inserted successfully");
    process.exit(0);
})
.catch((err) => {
  console.error("Error connecting to MongoDB:", err);
  process.exit(1);
});

Product.insertMany(seedProducts)
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.error("Error inserting seed data:", err);
  });   
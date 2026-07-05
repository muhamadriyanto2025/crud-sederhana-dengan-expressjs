const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// models
const Product = require('./models/product');


mongoose.connect('mongodb://localhost:27017/crud-express')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Error connecting to MongoDB:', err));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get("/products", async (req, res) => {
    const products = await Product.find({});
    res.render("products/index", { products });
  });

app.get('/products/create', (req, res) => {
    res.render('products/create');
});

app.get('/products/detail/:id', async (req, res) => {
    const { id } = req.params;
    const product = await Product.findById(id);
    res.render('products/detail', { product });
    });



app.post('/products', async (req, res) => {
    const { name, price, description } = req.body;
    const product = new Product ({ name, price, description });
    await product.save();
    res.redirect('/products');
});

app.get('/products/edit/:id', async (req, res) => {
    const { id } = req.params;
    const product = await Product.findById(id);
    res.render('products/edit', { product });
});

app.post('/products/update/:id', async (req, res) => {
    const { id } = req.params;
    const { name, price, description } = req.body;
    await Product.findByIdAndUpdate(id, { name, price, description });
    res.redirect('/products');
});

app.post('/products/delete/:id', async (req, res) => {
    const { id } = req.params;
    await Product.findByIdAndDelete(id);
    res.redirect('/products');
}); 


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
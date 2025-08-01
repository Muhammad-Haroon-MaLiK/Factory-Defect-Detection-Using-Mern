require('dotenv').config();
const express = require('express');
const path = require('path');

const productendpoint = require('./routes/product.route');
const connectDB = require('./dbconfig/dbconfig');
const userRouter = require('./routes/users.route');
const app = express();

connectDB();


// Middleware to parse JSON bodies
app.use(express.json());

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // make sure your EJS file is inside ./views folder

// Route to serve the add product form
app.get('/add-product', (req, res) => {
  res.render('addProduct');
});

// Render the signup page
app.get('/', (req, res) => {
  res.render('signup'); // assumes views/signup.ejs exists
});


app.get('/products/addProductsMain', async (req , res) => {
   res.render('addProducts');
})
app.use('/products', productendpoint);
app.use('/users', userRouter);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

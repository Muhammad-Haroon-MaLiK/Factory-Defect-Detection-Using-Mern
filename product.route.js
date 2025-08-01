const express = require('express');
const ProductService = require('../controllers/product.controller');
const productendpoint = express.Router()





productendpoint.post('/api/products', async (req, res) => {
  try {
    const product = await ProductService.addProduct(req.body);
    res.status(201).json({ message: 'Product added successfully', product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});;



module.exports = productendpoint
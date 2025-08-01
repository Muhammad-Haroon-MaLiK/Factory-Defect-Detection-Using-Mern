const productsModel = require("../models/products.model");

class ProductService {
  // Add a new product
  static async addProduct(data) {
    try {
      const newProduct = new productsModel(data);  // Changed from 'Product' to 'productsModel'
      const savedProduct = await newProduct.save();
      return savedProduct;
    } catch (error) {
      throw new Error(`Failed to add product: ${error.message}`);  // Fixed template literal syntax
    }
  }
}

module.exports = ProductService;
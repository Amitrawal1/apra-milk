const Product = require("../models/Product");

// Create Product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, unit, stock } = req.body;

    const product = new Product({
      name,
      price,
      unit,
      stock,
    });

    await product.save();

    res.status(201).json({
      message: "Product created successfully",
      product,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true });

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

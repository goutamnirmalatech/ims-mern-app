const Product = require("../models/Product");
const StockMovement = require("../models/StockMovement");

// ✅ STOCK IN
exports.stockIn = async (req, res) => {
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  product.quantity += quantity;
  await product.save();

  await StockMovement.create({
    product: productId,
    type: "IN",
    quantity
  });

  res.json({
    message: "Stock added successfully",
    quantity: product.quantity
  });
};

// ✅ STOCK OUT
exports.stockOut = async (req, res) => {
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (product.quantity < quantity) {
    return res.status(400).json({ message: "Insufficient stock" });
  }

  product.quantity -= quantity;
  await product.save();

  await StockMovement.create({
    product: productId,
    type: "OUT",
    quantity
  });

  res.json({
    message: "Stock removed successfully",
    quantity: product.quantity
  });
};
exports.getStockHistory = async (req, res) => {
  try {
    const history = await StockMovement
      .find()
      .populate("product", "name sku")
      .sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

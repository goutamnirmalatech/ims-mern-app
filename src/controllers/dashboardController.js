const Product = require("../models/Product");
const StockMovement = require("../models/StockMovement");

exports.getDashboardData = async (req, res) => {
  const totalProducts = await Product.countDocuments();

  const lowStockProducts = await Product.find({
    $expr: { $lte: ["$quantity", "$lowStockThreshold"] }
  });

  const recentMovements = await StockMovement
    .find()
    .populate("product", "name")
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({
    totalProducts,
    lowStockCount: lowStockProducts.length,
    recentMovements
  });
};

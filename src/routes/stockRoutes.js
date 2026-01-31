const express = require("express");
const {
  stockIn,
  stockOut,
  getStockHistory
} = require("../controllers/stockController");

const { protect, adminOnly } =
  require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/in", protect, adminOnly, stockIn);
router.post("/out", protect, adminOnly, stockOut);
router.get("/history", protect, getStockHistory);

module.exports = router;

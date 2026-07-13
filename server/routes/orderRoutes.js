const express = require("express");
const router = express.Router();
const { placeOrder, getOrders, updateOrderStatus } = require("../controllers/orderController");
const { protect, admin } = require("../middleware/authMiddleware");

router.post("/", protect, placeOrder);
router.get("/", protect, getOrders);
router.put("/:id", protect, admin, updateOrderStatus);

module.exports = router;

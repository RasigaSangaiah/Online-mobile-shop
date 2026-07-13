const Order = require("../models/Order");
const Cart = require("../models/Cart");

// @desc    Place a new order (from cart)
// @route   POST /api/orders
const placeOrder = async (req, res, next) => {
  try {
    const cartItems = await Cart.find({ userId: req.user._id }).populate("productId");

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    const products = cartItems.map((item) => ({
      productId: item.productId._id,
      name: item.productId.name,
      image: item.productId.image,
      price: item.productId.price,
      quantity: item.quantity,
    }));

    const totalAmount = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    const order = await Order.create({
      userId: req.user._id,
      products,
      totalAmount,
      status: "Pending",
    });

    await Cart.deleteMany({ userId: req.user._id });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// @desc    Get orders - customer sees own, admin sees all
// @route   GET /api/orders
const getOrders = async (req, res, next) => {
  try {
    let orders;
    if (req.user.role === "admin") {
      orders = await Order.find({}).populate("userId", "name email phone").sort({ createdAt: -1 });
    } else {
      orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    }
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();
    res.json(order);
  } catch (error) {
    next(error);
  }
};

module.exports = { placeOrder, getOrders, updateOrderStatus };

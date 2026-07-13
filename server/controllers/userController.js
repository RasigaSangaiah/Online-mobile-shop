const User = require("../models/User");

// @desc    Get all users (Admin)
// @route   GET /api/users
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// @desc    Update logged in user's profile
// @route   PUT /api/users/profile
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.name || user.name;
    user.phone = req.body.phone || user.phone;
    if (req.body.email) user.email = req.body.email;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      role: updatedUser.role,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard stats (Admin)
// @route   GET /api/users/stats
const getDashboardStats = async (req, res, next) => {
  try {
    const Product = require("../models/Product");
    const Order = require("../models/Order");

    const totalUsers = await User.countDocuments({ role: "customer" });
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    const orders = await Order.find({ status: "Delivered" });
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

    res.json({ totalUsers, totalProducts, totalOrders, totalRevenue });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, updateProfile, getDashboardStats };

const express = require("express");

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  createRazorpayOrder,
  verifyPayment,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();


// CREATE ORDER
router.post(
  "/",
  authMiddleware,
  createOrder
);


// CREATE RAZORPAY ORDER
router.post(
  "/razorpay",
  authMiddleware,
  createRazorpayOrder
);


// VERIFY PAYMENT
router.post(
  "/verify-payment",
  authMiddleware,
  verifyPayment
);


// MY ORDERS
router.get(
  "/my-orders",
  authMiddleware,
  getMyOrders
);


// ADMIN ALL ORDERS
router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  getAllOrders
);


module.exports = router;
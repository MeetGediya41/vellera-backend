const Order = require("../models/Order");

const razorpay = require("../config/razorpay");

const crypto = require("crypto");


// CREATE ORDER
const createOrder = async (req, res) => {

  try {

    const {
      products,
      totalAmount,
    } = req.body;

    const order = await Order.create({

      user: req.user.id,

      products,

      totalAmount,

    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// GET MY ORDERS
const getMyOrders = async (req, res) => {

  try {

    const orders = await Order.find({
      user: req.user.id,
    }).populate("products.product");

    res.status(200).json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// GET ALL ORDERS (ADMIN)
const getAllOrders = async (req, res) => {

  try {

    const orders = await Order.find()
      .populate("user")
      .populate("products.product");

    res.status(200).json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// CREATE RAZORPAY ORDER
const createRazorpayOrder = async (
  req,
  res
) => {

  try {

    const { amount } = req.body;

    const options = {

      amount: amount * 100,

      currency: "INR",

      receipt: `receipt_${Date.now()}`,

    };

    const razorpayOrder =
      await razorpay.orders.create(options);

    res.status(200).json({
      razorpayOrder,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// VERIFY PAYMENT
const verifyPayment = async (
  req,
  res
) => {

  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const body =
      razorpay_order_id +
      "|" +
      razorpay_payment_id;

    const expectedSignature =
      crypto
        .createHmac(
          "sha256",
          process.env.RAZORPAY_KEY_SECRET
        )
        .update(body.toString())
        .digest("hex");

    const isAuthentic =
      expectedSignature ===
      razorpay_signature;

    if (isAuthentic) {

      res.status(200).json({
        success: true,
        message: "Payment verified successfully",
      });

    } else {

      res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  createRazorpayOrder,
  verifyPayment,
};
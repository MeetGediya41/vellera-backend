const express = require("express");

const {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();


// CREATE PRODUCT (Admin Only)
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createProduct
);


// GET ALL PRODUCTS
router.get("/", getProducts);


// GET SINGLE PRODUCT
router.get("/:id", getSingleProduct);


// UPDATE PRODUCT (Admin Only)
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateProduct
);


// DELETE PRODUCT (Admin Only)
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteProduct
);


module.exports = router;
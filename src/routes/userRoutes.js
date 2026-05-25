const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// Protected Route
router.get(
  "/profile",
  authMiddleware,
  (req, res) => {

    res.json({
      message: "Protected Profile Route",
      user: req.user,
    });

  }
);

module.exports = router;
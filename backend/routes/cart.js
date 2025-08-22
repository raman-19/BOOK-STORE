const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

// put book to cart
router.put("/add-to-cart", authenticateToken, async (req, res) => {
  try {
    const { bookid } = req.headers;
    const id = req.user.id;
    // console.log(req.body)
    if (!bookid) {
      return res.status(400).json({ message: "bookid is required" });
    }

    const userData = await User.findById(id);
    const isBookinCart = userData.cart.includes(bookid);
    if (isBookinCart) {
      return res.json({
        status: "Success",
        message: "Book is already in cart",
      });
    }
    await User.findByIdAndUpdate(id, {
      $push: { cart: bookid },
    });
    return res.json({ Status: "Success", message: "Book added to cart" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "An error occurred" });
  }
});

router.put("/remove-from-cart/:bookid", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { bookid } = req.params;

    await User.findByIdAndUpdate(userId, {
      $pull: { cart: bookid },
    });

    return res.json({
      status: "Success",
      message: "Book removed to cart",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/get-user-cart", authenticateToken, async (req, res) => {
  try {
    const { id } = req.user;

    const userData = await User.findById(id).populate("cart");

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const cart = userData.cart.reverse();

    return res.json({
      status: "Success",
      data: cart,
    });
  } catch (err) {
    console.error("❌ Error fetching cart:", err);
    return res.status(500).json({ message: "An error occurred" });
  }
});

module.exports = router;

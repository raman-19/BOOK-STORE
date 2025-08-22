const express = require("express");
const router = express.Router();
const Book = require("../models/user");
const { authenticateToken } = require("./userAuth");
const Order = require("../models/order");
const User = require("../models/user");

// place order
router.post("/place-order", authenticateToken, async (req, res) => {
  try {
    const { id } = req.user;
    const { order } = req.body ;
    console.log(req.user)
    

    for (const orderData of order) {
      const newOrder = new Order({ user: id, book: orderData._id });
      const orderDataFromDb = await newOrder.save();
      // saving data
      await User.findByIdAndUpdate(id, {
        $push: { orders: orderDataFromDb._id },
      });
      // clearing cart
      await User.findByIdAndUpdate(id, {
        $pull: { cart: orderData._id },
      });
    }
    return res.json({
      status: "Success",
      message: "Order Placed Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "An error occurred" });
  }
});


router.get("/get-order-history", authenticateToken, async (req, res) => {
  try {
    const { id } = req.user;
    const userData = await User.findById(id).populate({
      path: "orders",
      populate: { path: "book" },
    });

    const orderData = userData.orders.reverse();
    return res.json({
      status: "Sucess",
      data: orderData,
    });
  } catch (err) {
    console.log(err);
    res.sendStatus(500).json({ message: "An error occurred" });
  }
});

// get all orders ...admin
router.get("/get-all-orders", authenticateToken, async (req, res) => {
  try {
    const userData = await Order.find()
      .populate({
        path: "book",
      })
      .populate({
        path: "user",
      })
      .sort({ createdAt: 1 });
    return res.json({
      status: "Success",
      data: userData,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "An error occured" });
  }
});

// update order ..admin

router.put("/update-status/:id", authenticateToken, async (req, res) => {
  try {
    const { id } = req.user;
    await Order.findByIdAndUpdate(id, { status: req.body.status });
    return res.json({
      status: "Success",
      message: "Status Updated Successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "An error occurred" });
  }
});

module.exports = router;

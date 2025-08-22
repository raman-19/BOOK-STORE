const express = require("express");
const router = express.Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

// add book to favourite

// router.put("/add-book-to-favourite", authenticateToken, async (req, res) => {
//   try {
//     const {bookid,id}=req.user;
//     const userData = await User.findById(id);
//     const isBookFavourite = userData.favourites.includes(bookid);
//     if (isBookFavourite) {
//       return res
//         .status(200)
//         .json({ message: "Book is already in  to  favourites" });
//     }
//     await User.findByIdAndUpdate(id, { $push: { favourite: bookid } });
//     return res.status(200).json({ message: "Book added to  favourite" });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// });

// router.put("/add-book-to-favourite", authenticateToken, async (req, res) => {
//   try {
//     const userId= req.user.id;
//     const { bookid } = req.body;
//     console.log(userId);
//     console.log(bookid)

//     if (!bookid || bookid.length !== 24) {
//       return res.status(400).json({ message: "Invalid book ID" });
//     }

//     const userData = await User.findById(userId);
//     if (!userData) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     const isBookFavourite = userData.favourites.includes(bookid);
//     if (isBookFavourite) {
//       return res
//         .status(200)
//         .json({ message: "Book is already in favourites" });
//     }

//     await User.findByIdAndUpdate(userId, {
//       $push: { favourites: bookid },
//     });

//     return res.status(200).json({ message: "Book added to favourites" });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// });

router.put("/add-book-to-favourite", authenticateToken, async (req, res) => {
  try {
    // console.log("Request Body:", req.body);
    // console.log(req.headers)
    //  console.log("Body:", req.body);
    // console.log("User (from token):", req.user);
     

    const userId = req.user.id;
    const { bookid } = req.headers;

    if (!bookid || bookid.length !== 24) {
      return res.status(400).json({ message: "Invalid book ID" });
    }

    const userData = await User.findById(userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const isBookFavourite = userData.favourites.includes(bookid);
    if (isBookFavourite) {
      return res.status(200).json({ message: "Book is already in favourites" });
    }

    await User.findByIdAndUpdate(userId, {
      $push: { favourites: bookid },
    });

    return res.status(200).json({ message: "Book added to favourites" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});


// Remove from faviroute
router.put("/remove-book-from-favourite", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { bookid } = req.body;

    if (!bookid || bookid.length !== 24) {
      return res.status(400).json({ message: "Invalid book ID" });
    }

    const userData = await User.findById(userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const isBookFavourite = userData.favourites.includes(bookid);
    if (isBookFavourite) {
      await User.findByIdAndUpdate(userId, {
      $pull: { favourites: bookid },
    });
    }
    return res.status(200).json({ message: "Book removed to favourites" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/get-favourite-books", authenticateToken, async (req, res) => {
  try {
    const { id } = req.user;

    const userData = await User.findById(id).populate("favourites");

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const favouriteBooks = userData.favourites;

    return res.json({
      status: "Success",
      data: favouriteBooks,
    });

  } catch (err) {
    console.error("❌ Error fetching favourites:", err);
    return res.status(500).json({ message: "An error occurred" });
  }
});

module.exports = router;

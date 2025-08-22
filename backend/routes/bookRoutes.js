const express = require("express");
const router = express.Router();
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const Book = require("../models/book");
const { authenticateToken } = require("./userAuth");

// add admin role
router.post("/add-book", authenticateToken, async (req, res) => {
  try {
    const { id } = req.user;
    const user = await User.findById(id);
    if (user.role !== "admin") {
      return res
        .status(400)
        .json({ message: "You have not access to perform adminn rule" });
    }
    const book = new Book({
      url: req.body.url,
      title: req.body.title,
      author: req.body.author,
      price: req.body.price,
      desc: req.body.desc,
      language: req.body.language,
    });
    await book.save();
    res.status(200).json({ message: "Book adds Successfully" });
  } catch (err) {
    res.status(500).json({ messagr: "Internal server error" });
  }
});

// updateBook
// router.put("/update-book/", authenticateToken, async (req, res) => {
//   try {
//     if (!req.user || !req.user.id) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }
//     const { bookid } = req.body;
//     console.log(req.user);
//     console.log(req.user?.id)

//     await Book.findByIdAndUpdate(bookid, {
//       url: req.body.url,
//       title: req.body.title,
//       author: req.body.author,
//       price: req.body.price,
//       desc: req.body.desc,
//       language: req.body.language,
//     },
//     {new:true}
// );
//     return res.status(200).json({
//       message: "Book Update Successfully",
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({ message: "An error occured" });
//   }
// });

router.put("/update-book", authenticateToken, async (req, res) => {
  try {
    const { id } = req.user;
    const { bookid, title, author, url, price, desc, language } = req.body;

    // Confirm admin
    const user = await User.findById(id);
    if (user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can update books" });
    }

    // Confirm bookid is valid
    if (!bookid || bookid.length !== 24) {
      return res.status(400).json({ message: "Invalid book ID" });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      bookid,
      { title, author, url, price, desc, language },
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({
      message: "Book updated successfully",
      book: updatedBook
    });

  } catch (error) {
    console.log("❌ Error:", error);
    return res.status(500).json({ message: "An error occurred" });
  }
});





// Delete
router.delete("/delete-book", authenticateToken,async (req, res) => {
  try {
    const { id } = req.user;
    const user = await User.findById(id);
    if (user.role !== "admin") {
      return res.status(403).json({ message: "You do not have admin access" });
    }

    const { bookid } = req.body;

    const deleteBook = await Book.findByIdAndDelete(bookid);
    if (!deleteBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    return res.status(200).json({ mesaage: "Book Delete successfully" });
  } catch (error) {
    return res.status(500).json({ message: "An error occured" });
  }
});

router.get("/get-all-books", async(req,res)=>{
  try{
    const books= await Book.find().sort({createdAt:-1});
    return res.json({
      status:"Success",
      data:books,
    })

  }catch(err){
    console.log(err);
    return res.status(500).json({message:"An error occured"});
  }
})


router.get("/get-recent-books", async(req,res)=>{
  try{
    const books= await Book.find().sort({createdAt:-1}).limit(4);
    return res.json({
      status:"Success",
      data:books,
    })

  }catch(err){
    console.log(err);
    return res.status(500).json({message:"An error occured"});
  }
})

// get book by id

// router.get("/get-book-by-id/:id",async(req,res)=>{
//   try{
//     const {id} =req.params.id.trim();
//     console.log(id)
     

//     const book = await Book.findById(id);
   
//     return res.json({
//       status:"Success",
//       data:book,
//     })
//   }catch(err){
//     console.log(err);
//     return res.status(500).json({message:"An error occurred"})
//   }
// })

router.get("/get-book-by-id/:id", async (req, res) => {
  try {
    const id = req.params.id.trim(); // ✅ FIXED
    console.log("ID received:", id);

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ status: "Error", message: "Book not found" });
    }

    return res.json({
      status: "Success",
      data: book,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "An error occurred" });
  }
});


module.exports = router;

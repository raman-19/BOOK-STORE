const express = require("express");
const app = express();
const cors = require("cors")
require("dotenv").config();
const db = require("./connection/connection");

const PORT = process.env.PORT || 3000;

//MIDDLEWARE TO PARE JSON
app.use(express.json());
app.use(cors());

// import router files
const userRoutes = require("./routes/userRoutes");
const bookRoutes = require("./routes/bookRoutes");
const Favourite = require("./routes/favourite");
const Cart = require("./routes/cart");
const Order = require("./routes/order");
// router
app.use("/api/v1", userRoutes);
app.use("/api/v1", bookRoutes);
app.use("/api/v1", Favourite);
app.use("/api/v1", Cart);
app.use("/api/v1", Order);

app.listen(3000, () => {
  console.log("Server is listing on port number 3000");
});

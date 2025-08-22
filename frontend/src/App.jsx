import { useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Home from "./components/pages/Home";
import Footer from "./components/Footer/Footer";
import { Routes, Route } from "react-router-dom";
import AllBooks from "./components/pages/AllBooks";
import LogIn from "./components/pages/Login";
import SignUp from "./components/pages/SignUp";
import Cart from "./components/pages/Cart";
import Profile from "./components/pages/Profile";
import ViewBookDetails from "./components/ViewBookDetails/ViewBookDetails";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "./store/auth";
import Favourites from "./components/Profile/favourites";
import UserOrderHistory from "./components/Profile/UserOrderHistory";
import Settings from "./components/Profile/Settings";

function App() {
  const dispatch = useDispatch();
  const role = useDispatch((state) => state.auth.role);
  useEffect(() => {
    if (
      localStorage.getItem("id") &&
      localStorage.getItem("token") &&
      localStorage.getItem("role")
    ) {
      dispatch(authActions.login());
      dispatch(authActions.ChangeRole(localStorage.getItem("role")));
    }
  }, []);

  return (
    <>
      <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/all-books" element={<AllBooks />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/LogIn" element={<LogIn />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Profile" element={<Profile />}>
          <Route index element={<Favourites />} />
          <Route path="/Profile/orderHistory" element={<UserOrderHistory/>}/>
          <Route path="/Profile/settings" element={<Settings/>}/>
        </Route>
        <Route path="view-book-details/:id" element={<ViewBookDetails />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;

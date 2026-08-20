import React from "react";
import Navbar from "./components/Navbar";
import Slide from "./components/Slide";
import Home from "./pages/Home";
import Products from "./pages/Products";
import HotDeals from "./pages/HotDeals";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />
  <main className="ml-0 lg:ml-20 pt-20 lg:pt-24 w-full lg:w-[calc(100%-80px)] pb-4 lg:pb-0">
        <div className="w-full px-3 sm:px-4 lg:px-6">

          <Slide />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/hot-deals" element={<HotDeals />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>

        </div>
      </main>
    </>
  );
}

export default App;
    
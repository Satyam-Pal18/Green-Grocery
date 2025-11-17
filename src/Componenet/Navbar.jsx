import React, { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { RiMenuSearchLine } from "react-icons/ri";
import { FaSearch, FaRegUser, FaRegStar, FaRegHeart, FaShoppingCart, FaTimes } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="w-full bg-white shadow-md">
        <div className="px-6 py-4 flex justify-between items-center">
          {/* Logo + Menu */}
          <div className="flex items-center gap-4">
            <IoMenu
              size={28}
              className="text-gray-700 cursor-pointer"
              onClick={() => setIsSidebarOpen(true)}
            />
            <img
              src="/images/greengrocery-navbar-logo.png"
              alt="Logo"
              className="h-8"
            />
          </div>

          {/* Search Bar */}
          <div className="flex bg-white rounded-full border border-gray-200 px-4 py-2 w-[400px]">
            <RiMenuSearchLine className="text-gray-600 text-2xl mr-2 cursor-pointer" />
            <input
              type="text"
              placeholder="Search for product..."
              className="bg-transparent outline-none w-full text-sm"
            />
            <button className="ml-3 bg-purple-500 p-2 rounded-full hover:bg-purple-600 transition">
              <FaSearch className="text-white text-lg" />
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-6 text-gray-700">
            <div className="flex flex-col items-center text-sm cursor-pointer">
              <FaRegUser className="mb-1" />
              <span>Account</span>
            </div>
            <div className="flex flex-col items-center text-sm cursor-pointer">
              <FaRegStar className="mb-1" />
              <span>Compare</span>
            </div>
            <div className="flex flex-col items-center text-sm cursor-pointer">
              <FaRegHeart className="mb-1" />
              <span>Wishlist</span>
            </div>
            <div className="flex flex-col items-center text-sm cursor-pointer relative">
              <FaShoppingCart className="mb-1" />
              <span>Cart</span>
            </div>
          </div>
        </div>
      </nav>

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-500 z-50 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <FaTimes
            size={22}
            className="cursor-pointer text-gray-700 hover:text-purple-500 transition"
            onClick={() => setIsSidebarOpen(false)}
          />
        </div>

        {/* Search */}
        <div className="px-5 mb-6">
          <div className="flex items-center border border-gray-200 rounded-full px-3 py-2">
            <RiMenuSearchLine className="text-gray-600 text-2xl mr-2 cursor-pointer" />
            <input
              type="text"
              placeholder="Search for product..."
              className="bg-transparent outline-none w-full text-sm"
            />
            <button className="bg-purple-500 p-2 rounded-full hover:bg-purple-600 transition">
              <FaSearch className="text-white text-lg" />
            </button>
          </div>
        </div>

        {/* Menu Links */}
        <ul className="px-6 space-y-4 text-gray-800 text-base">
          <li className="hover:text-purple-500 cursor-pointer transition">Home</li>
          <li className="hover:text-purple-500 cursor-pointer transition">Shop</li>
          <li className="hover:text-purple-500 cursor-pointer transition">Product</li>
          <li className="hover:text-purple-500 cursor-pointer transition">Pages</li>
          <li className="hover:text-purple-500 cursor-pointer transition">Contact</li>
          <li className="hover:text-purple-500 cursor-pointer transition">Templates</li>
        </ul>

        {/* Bottom Section */}
        <div className="absolute bottom-6 left-0 w-full px-6">
          <div className="flex gap-4 mb-4">
            <FaFacebookF className="text-gray-600 hover:text-purple-500 cursor-pointer" />
            <FaTwitter className="text-gray-600 hover:text-purple-500 cursor-pointer" />
            <FaInstagram className="text-gray-600 hover:text-purple-500 cursor-pointer" />
          </div>
          <p className="text-sm text-gray-500">
            © 2022, <span className="font-semibold text-black">GreenGrocery</span> Theme. 
            Made with passion by <span className="text-purple-500 font-semibold">Ninetheme</span>.
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;

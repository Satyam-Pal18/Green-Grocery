import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";


const Subnav = () => {
  return (
    <>
      {/* Left Section */}
      <div className="flex items-center gap-6 justify-between px-8 bg-[#6C5EBC] ">
        {/* CATEGORIES with Hover Dropdown */}
        <div className="relative group">
          <button className="bg-[#ffea00] text-black font-semibold px-4 py-2 rounded-md flex cursor-pointer items-center gap-1">
            CATEGORIES <IoIosArrowDown className="text-sm" />
          </button>

          {/* Dropdown Menu */}
          <div className="absolute left-0 mt-2 w-64 bg-white text-black rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <ul className="py-2 text-sm">
              {/* Bakery with submenu */}
              <li className="relative group/item flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/bakery.png"
                  alt="Bakery"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Bakery</span>
                <IoIosArrowForward className="ml-auto text-gray-500" />

                {/* Submenu for Bakery */}
                <ul className="absolute top-0 left-full ml-1 w-56 bg-white text-black  shadow-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200">
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/bakery.png"
                      alt="Fresh Bakery Bread"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Fresh Bakery Bread</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/bakery.png"
                      alt="Muffins & Donuts"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Muffins & Donuts</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/bakery.png"
                      alt="Rolls & Buns"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Rolls & Buns</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/bakery.png"
                      alt="Tortillas"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Tortillas</span>
                  </li>
                </ul>
              </li>

              <li className="relative group/item flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/bread.png"
                  alt="Bread"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Bread</span>
                <IoIosArrowForward className="ml-auto text-gray-500" />

                {/* Submenu for Bread */}
                <ul className="absolute top-0 left-full ml-1 w-56 bg-white text-black shadow-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200 z-50">
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/bread.png"
                      alt="Custom Cakes"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Custom Cakes</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/bread.png"
                      alt="Pies"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Pies</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/bread.png"
                      alt="Snack Cakes"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Snack Cakes</span>
                  </li>
                </ul>
              </li>

              <li className="relative group/item flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/candies.png"
                  alt="candies"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Candies</span>
                <IoIosArrowForward className="ml-auto text-gray-500" />

                {/* Submenu for candies */}
                <ul className="absolute top-0 left-full ml-1 w-56 bg-white text-black shadow-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200 z-50">
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/candies.png"
                      alt="candies"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Gum</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/candies.png"
                      alt="candies"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Hard Candly</span>
                  </li>
                </ul>
              </li>

              <li className="relative group/item flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/coffee.png"
                  alt="coffee"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Coffee</span>
                <IoIosArrowForward className="ml-auto text-gray-500" />

                {/* Submenu for coffee */}
                <ul className="absolute top-0 left-full ml-1 w-56 bg-white text-black shadow-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200 z-50">
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Coffee Creamers</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Coffee Pods</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Cold Brew Coffee</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Ground Coffee</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Instant Coffee</span>
                  </li>
                </ul>
              </li>

              <li className="relative group/item flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/eggs-basket.png"
                  alt="coffee"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Dairy & Eggs</span>
                <IoIosArrowForward className="ml-auto text-gray-500" />

                {/* Submenu for dairy & eggs */}
                <ul className="absolute top-0 left-full ml-1 w-56 bg-white text-black shadow-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200 z-50">
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Cheese</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Chocolate</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Eggs</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Milk</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Yogurt</span>
                  </li>
                </ul>
              </li>

              <li className="relative group/item flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/fruit.png"
                  alt="fresh produce"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Fresh Produce</span>
                <IoIosArrowForward className="ml-auto text-gray-500" />

                {/* Submenu for fresh produce */}
                <ul className="absolute top-0 left-full ml-1 w-56 bg-white text-black shadow-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200 z-50">
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/fruit.png"
                      alt="candies"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Fresh Hubs</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <img
                      src="src/assets/categories-img/fruit.png"
                      alt="candies"
                      className="w-6 h-6 object-cover rounded"
                    />
                    <span>Fresh Vegetables</span>
                  </li>
                </ul>
              </li>

              <li className="relative group/item flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/ice-cream-cone.png"
                  alt="forzen"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Forzen</span>
                <IoIosArrowForward className="ml-auto text-gray-500" />

                {/* Submenu for forzen */}
                <ul className="absolute top-0 left-full ml-1 w-56 bg-white text-black shadow-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200 z-50">
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Forzen Breakfast</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Forzen produce</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Frozen Snacks</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Ice Cream</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Pizza & Pasta</span>
                  </li>
                </ul>
              </li>

              <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/roasted-chicken.png"
                  alt="Meat & Fish"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Meat & Fish</span>
              </li>

              <li className="relative group/item flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/tuna-can.png"
                  alt="meat & seafoods"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Meat & Seafoods</span>
                <IoIosArrowForward className="ml-auto text-gray-500" />

                {/* Submenu for meat & seafoods */}
                <ul className="absolute top-0 left-full ml-1 w-56 bg-white text-black shadow-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200 z-50">
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Fresh Seafoods</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Organic & Plant Base</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Shellfishly & Delicious</span>
                  </li>
                </ul>
              </li>

              <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/berries.png"
                  alt="Organic Foods"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Organic Foods</span>
              </li>

              <li className="relative group/item flex items-center gap-3 px-4 py-2 cursor-pointer">
                <img
                  src="src/assets/categories-img/packet.png"
                  alt="snacks"
                  className="w-6 h-6 object-cover rounded"
                />
                <span>Snacks</span>
                <IoIosArrowForward className="ml-auto text-gray-500" />

                {/* Submenu for snacks */}
                <ul className="absolute top-0 left-full ml-1 w-56 bg-white text-black shadow-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200 z-50">
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Chips</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Cookies</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Crackers</span>
                  </li>
                  <li className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                    <span>Granola Bars</span>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
        {/* Menu Links */}
        <nav className="flex items-center gap-5 text-sm font-light ">
          <Link to={'/'} className="text-white hover:text-gray-300">
            HOME
          </Link>
          <div className="group">
            {/* SHOP Menu Item */}
            <a
              href="#"
              className="text-white hover:text-gray-300 flex items-center gap-1 cursor-pointer"
            >
              SHOP <IoIosArrowDown className="text-xs" />
            </a>

            {/* Full-Width Mega Menu */}
            <div className="absolute left-0 mt-3 w-[1520px] bg-white text-black shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border-t border-gray-200">
              <div className="max-w-7xl mx-auto p-8 grid grid-cols-5 gap-10 text-sm">
                {/* COLUMN 1: CATALOG  */}
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3 uppercase text-xs tracking-wider">
                    CATALOG
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Style 1
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Style 2
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Style 3
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Load More
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Infinite Scroll
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Pagination
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Campaign Page
                      </a>
                    </li>
                  </ul>
                </div>

                {/* COLUMN 2: SHOP LAYOUTS */}
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3 uppercase text-xs tracking-wider">
                    SHOP LAYOUTS
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Default
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Elementor Shop ( Limitless )
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Left Sidebar
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Right Sidebar
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Top Sidebar
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Top Hidden Sidebar
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Fixed Sidebar ( Left )
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Full Width ( No-Sidebar )
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Masonry Grid
                      </a>
                    </li>
                  </ul>
                </div>

                {/* COLUMN 3: SHOP COLUMNS  */}
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3 uppercase text-xs tracking-wider">
                    SHOP COLUMNS
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        List Type
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Column Three
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Column Four
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Column Five
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Column Six ( Wide )
                      </a>
                    </li>
                  </ul>
                </div>

                {/* COLUMN 4: HERO TYPES  */}
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3 uppercase text-xs tracking-wider">
                    HERO TYPES
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Category List
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Category Slider
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Hero Breadcrumbs
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Shop No Title
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Shop Category Page
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Shop Tag Page
                      </a>
                    </li>
                  </ul>
                </div>

                {/* COLUMN 5: SHOP PAGES */}
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3 uppercase text-xs tracking-wider">
                    SHOP PAGES
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        Checkout ( Multisteps )
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-gray-400 text-md text-black"
                      >
                        My Account ( 2 Column )
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group">
            {/* PRODUCT Button */}
            <a
              href="#"
              className="text-white hover:text-gray-300 flex items-center gap-1 cursor-pointer"
            >
              PRODUCT <IoIosArrowDown className="text-xs" />
            </a>

            {/* Main Dropdown (opens on hover of PRODUCT) */}
            <div className="absolute left-0 mt-3 w-52 bg-white text-black shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <ul className="py-2 text-sm">
                {/* Product Types (nested group) */}
                <li className="relative group/product-type text-gray-700">
                  <a
                    href="#"
                    className="px-4 py-2 hover:text-gray-400 text-md whitespace-nowrap flex justify-between items-center"
                  >
                    <span>Product Types</span>
                    <IoIosArrowForward className="text-sm transition-transform duration-200 group-hover/product-type:translate-x-1" />
                  </a>

                  {/* Sub Dropdown (opens only when hovering Product Types) */}
                  <ul
                    className="absolute top-0 left-full ml-1 bg-white shadow-lg rounded-md w-56 
              opacity-0 invisible group-hover/product-type:opacity-100 group-hover/product-type:visible 
              group-hover/product-type:translate-x-1 transition-all duration-300 border border-gray-100 z-50"
                  >
                    <li className="px-4 py-2 cursor-pointer text-black">
                      Simple
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Color Variable
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Image Variable
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Grouped
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      External
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Out Of Stock
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Countdown
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Popup Video
                    </li>
                  </ul>
                </li>

                {/* Other menu items */}
                <li className="relative group/product-type text-gray-700">
                  <a
                    href="#"
                    className="px-4 py-2 hover:text-gray-400 text-md whitespace-nowrap flex justify-between items-center"
                  >
                    <span>Showcase Style</span>
                    <IoIosArrowForward className="text-sm transition-transform duration-200 group-hover/product-type:translate-x-1" />
                  </a>

                  {/* Sub Dropdown (opens only when hovering Product Types) */}
                  <ul
                    className="absolute top-0 left-full ml-1 bg-white shadow-lg rounded-md w-56 
              opacity-0 invisible group-hover/product-type:opacity-100 group-hover/product-type:visible 
              group-hover/product-type:translate-x-1 transition-all duration-300 border border-gray-100 z-50"
                  >
                    <li className="px-4 py-2 cursor-pointer text-black">
                      Carousle
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Carousle Big
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Carousle Small
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Carousle mim
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Carousle Coverflow
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Light Background
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Dard Background
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Color Background
                    </li>
                  </ul>
                </li>

                <li className="relative group/product-type text-gray-700">
                  <a
                    href="#"
                    className="px-4 py-2 hover:text-gray-400 text-md whitespace-nowrap flex justify-between items-center"
                  >
                    <span>Gallery Style</span>
                    <IoIosArrowForward className="text-sm transition-transform duration-200 group-hover/product-type:translate-x-1" />
                  </a>

                  {/* Sub Dropdown (opens only when hovering Product Types) */}
                  <ul
                    className="absolute top-0 left-full ml-1 bg-white shadow-lg rounded-md w-56 
              opacity-0 invisible group-hover/product-type:opacity-100 group-hover/product-type:visible 
              group-hover/product-type:translate-x-1 transition-all duration-300 border border-gray-100 z-50"
                  >
                    <li className="px-4 py-2 cursor-pointer text-black">
                      Thumb Left
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Thumb Right
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Thumb Bottom
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Thumb Top
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Grid
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Column-2
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Column-3
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Video Slider
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Video Grid-Auto Start
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Video Popup
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Stretch
                    </li>
                  </ul>
                </li>

                <li className="relative group/product-type text-gray-700">
                  <a
                    href="#"
                    className="px-4 py-2 hover:text-gray-400 text-md whitespace-nowrap flex justify-between items-center"
                  >
                    <span>Page Layout</span>
                    <IoIosArrowForward className="text-sm transition-transform duration-200 group-hover/product-type:translate-x-1" />
                  </a>

                  {/* Sub Dropdown (opens only when hovering Product Types) */}
                  <ul
                    className="absolute top-0 left-full ml-1 bg-white shadow-lg rounded-md w-56 
              opacity-0 invisible group-hover/product-type:opacity-100 group-hover/product-type:visible 
              group-hover/product-type:translate-x-1 transition-all duration-300 border border-gray-100 z-50"
                  >
                    <li className="px-4 py-2 cursor-pointer text-black">
                      Left Slider
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Right Slider
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Fullwidth
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Tabs
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Accordion
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Accordion 2
                    </li>
                    <li className="px-4 py-2  cursor-pointer text-black">
                      Advance Review & Q&A
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative group">
            {/* Main Nav Link */}
            <a
              href="#"
              className="text-white hover:text-gray-300 flex items-center gap-1 cursor-pointer"
            >
              PAGES <IoIosArrowDown className="text-xs" />
            </a>

            {/* Main Dropdown */}
            <div
              className="absolute left-0 mt-3 w-52 bg-white text-black shadow-lg rounded-md
                      opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50"
            >
              <ul className="py-2 text-sm">
                {/* HOME — with its own submenu */}
                <li className="relative group/home text-gray-700">
                  <Link to={"/"}
                    className="px-4 py-2  flex justify-between items-center"
                  >
                    Home
                  </Link>
                </li>

                {/* BLOG — with submenu */}
                <li className="relative group/blog text-gray-700">
                  <Link to={"/Blog"}
                    
                    className="px-4 py-2 flex justify-between items-center"
                  >
                    Blog
                    <IoIosArrowForward className="text-sm group-hover/blog:translate-x-1 transition-transform" />
                  </Link>

                  {/* Blog submenu */}
                  <ul
                    className="absolute top-0 left-full ml-1 bg-white shadow-lg rounded-md w-48
             opacity-0 invisible group-hover/blog:opacity-100 group-hover/blog:visible
             group-hover/blog:translate-x-1 transition-all duration-300 border border-gray-100 z-50"
                  >
                    {/* layout with  dropdown */}
                    <li className="relative group/grid px-4 py-2 cursor-pointer flex justify-between items-center">
                      <span>Layouts</span>
                      <IoIosArrowForward className="text-sm group-hover/grid:translate-x-1 transition-transform duration-200" />

                      {/* Nested dropdown for layout */}
                      <ul
                        className="absolute top-0 left-full ml-1 bg-white shadow-lg rounded-md w-56
                 opacity-0 invisible group-hover/grid:opacity-100 group-hover/grid:visible
                 group-hover/grid:translate-x-1 transition-all duration-300 border border-gray-100 z-50"
                      >
                        <li className="px-4 py-2 cursor-pointer">
                          Fullwidht Default Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Fullwidht Card Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Fullwidhth Split Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Right Sidebar Default
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Right Sidebar Card Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Right Sidebar Split Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Left Sidebar Default Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Left Sidebar Card Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Left Sidebar Split Style
                        </li>
                      </ul>
                    </li>

                    {/* Grid Type with nested dropdown */}
                    <li className="relative group/grid px-4 py-2 cursor-pointer flex justify-between items-center">
                      <span>Grid Type</span>
                      <IoIosArrowForward className="text-sm group-hover/grid:translate-x-1 transition-transform duration-200" />

                      {/* Nested dropdown for Grid Type */}
                      <ul
                        className="absolute top-0 left-full ml-1 bg-white shadow-lg rounded-md w-56
                 opacity-0 invisible group-hover/grid:opacity-100 group-hover/grid:visible
                 group-hover/grid:translate-x-1 transition-all duration-300 border border-gray-100 z-50"
                      >
                        <li className="px-4 py-2 cursor-pointer">
                          Masonry Layout
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Right Sidebar Column-2
                        </li>
                      </ul>
                    </li>

                    {/* pagination with  dropdown */}
                    <li className="relative group/grid px-4 py-2 cursor-pointer flex justify-between items-center">
                      <span>Pagination</span>
                      <IoIosArrowForward className="text-sm group-hover/grid:translate-x-1 transition-transform duration-200" />

                      {/* Nested dropdown for pagination */}
                      <ul
                        className="absolute top-0 left-full ml-1 bg-white shadow-lg rounded-md w-56
                 opacity-0 invisible group-hover/grid:opacity-100 group-hover/grid:visible
                 group-hover/grid:translate-x-1 transition-all duration-300 border border-gray-100 z-50"
                      >
                        <li className="px-4 py-2 cursor-pointer">
                          Fullwidht Default Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Fullwidht Card Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Fullwidhth Split Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Left Sidebar Default
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Left Sidebar Card Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Left Sidebar Split Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Right Sidebar Split Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          Left Sidebar Default Style
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          
                        </li>
                        <li className="px-4 py-2 cursor-pointer">
                          
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>

                {/* Simple dropdown items */}
                <li>
                  <Link to={"/FAQ"}  className="block px-4 py-2 ">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to={"/Ordertracking"}  className="block px-4 py-2 ">
                    Order Tracking
                  </Link>
                </li>
                <li>
                  <Link to={"/Error404"} className="block px-4 py-2 ">
                    404
                  </Link>
                </li>
                <li>
                  <Link to={'/About'} href="#" className="block px-4 py-2">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to={"/Contact1"}  className="block px-4 py-2">
                    Contact #1
                  </Link>
                </li>
                <li>
                  <Link to={"/Contact2"} href="#" className="block px-4 py-2">
                    Contact #2
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <Link to={"/Contact1"} className="text-white hover:text-gray-300">
            CONTACT
          </Link>
          {/* TEMPLATES Dropdown */}
          <div className="relative group">
            <a
              href="#"
              className="text-white hover:text-gray-300 flex items-center gap-1 cursor-pointer"
            >
              TEMPLATES <IoIosArrowDown className="text-xs" />
            </a>

            {/* Dropdown Menu */}
            <div className="absolute left-0 mt-3 w-56 bg-white text-black shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <ul className="py-2 text-sm">
                <li>
                  <a href="#" className="block px-4 py-2 hover:text-gray-400">
                    Elementor Header Type 1
                  </a>
                </li>
                <li>
                  <a href="#" className="block px-4 py-2 hover:text-gray-400">
                    Elementor Header Type 2
                  </a>
                </li>
                <li>
                  <a href="#" className="block px-4 py-2 hover:text-gray-400">
                    Elementor Header Type 3
                  </a>
                </li>
                <li>
                  <a href="#" className="block px-4 py-2 hover:text-gray-400">
                    Elementor Header Type 4
                  </a>
                </li>
                <li>
                  <a href="#" className="block px-4 py-2 hover:text-gray-400">
                    Elementor Header Type 5
                  </a>
                </li>
                <li>
                  <a href="#" className="block px-4 py-2 hover:text-gray-400">
                    Elementor Header Type 6
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-8 text-sm text-white">
          {/* Location */}
          <div>
            <p className="text-xs opacity-80">Your Location</p>
            <p className="font-semibold flex items-center gap-1">
              Select a Location <IoIosArrowDown />
            </p>
          </div>

          {/* Discount */}
          <div className="flex items-center gap-2">
            <img
              className="text-xl opacity-90"
              src="src/assets/discount.png"
              alt=""
            />
            <div>
              <p className="text-xs opacity-80">Only This Weekend</p>
              <p className="font-semibold flex items-center gap-1">
                Super Discount <IoIosArrowDown />
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-xl" />
            <div>
              <p className="text-xs opacity-80">Call Anytime</p>
              <p className="font-semibold text-lg hover:text-gray-200 cursor-pointer">
                280 900 3434
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Subnav;

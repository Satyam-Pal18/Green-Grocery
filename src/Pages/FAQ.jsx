import React, { useState } from "react";
import { Link } from "react-router-dom";
import CallCenter from "./../Componenet/CallCenter";
import Footer from "./../Componenet/Footer";
import Header from "./../Componenet/Header";
import Navbar from "./../Componenet/Navbar";
import Subnav from "./../Componenet/Subnav";
import { FaShoppingBag, FaEye, FaSyncAlt, FaHeart } from "react-icons/fa";

const Accordion = ({ title }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="border border-gray-300 rounded-md mb-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex justify-between items-center px-4 py-3 text-[16px] cursor-pointer font-bold text-gray-800"
        >
          <span>
            {isOpen ? "−" : "+"} {title}
          </span>
        </button>
        {isOpen && (
          <div className="px-4 pb-3 text-sm text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </div>
        )}
      </div>
    </>
  );
};

const FAQ = () => {
  const products = [
    {
      id: 1,
      name: "Black Rye Buckwheat Bread",
      image: "src/assets/FAQ-page-img/product-1.png",
      price: "$4.25-",
      newprice: "$4.00",
      stock: "IN STOCK",
    },
    {
      id: 2,
      name: "Special harvest large lemon",
      image: "src/assets/FAQ-page-img/product-2.png",
      price: "$4.00 -",
      newprice: "$3.25",
      stock: "IN STOCK",
    },
    {
      id: 3,
      name: "Europe unroasted almond butter",
      image: "src/assets/FAQ-page-img/product-3.png",
      price: "$3.25 -",
      newprice: "$3.00",
      stock: "IN STOCK",
    },
    {
      id: 4,
      name: "Organic green fresh broccoli",
      image: "src/assets/FAQ-page-img/product-4.png",
      price: "$4.00 - ",
      newprice: "$3.25",
      stock: "IN STOCK",
    },
    {
      id: 5,
      name: "Southern pit special barbecue",
      image: "src/assets/FAQ-page-img/product-5.png",
      price: "$3.00 - ",
      newprice: "$4.00",
      stock: "IN STOCK",
    },
    {
      id: 6,
      name: "New crop yellow green lettuce",
      image: "src/assets/FAQ-page-img/product-6.png",
      price: "$3.22 -",
      newprice: "$2.84",
      stock: "IN STOCK",
    },
    {
      id: 7,
      name: "Specially licensed light pineapple",
      image: "src/assets/FAQ-page-img/product-7.png",
      price: "$6.25 - $5.45",
      stock: "IN STOCK",
    },
    {
      id: 8,
      name: "Naturally refined coconut oil",
      image: "src/assets/FAQ-page-img/product-8.png",
      price: "$4.00 - $5.45",
      stock: "IN STOCK",
    },
    {
      id: 9,
      name: "Clopped black premium pecans",
      image: "src/assets/FAQ-page-img/product-9.png",
      price: "$6.00 - $5.00",
      stock: "IN STOCK",
    },
    {
      id: 10,
      name: "Ultimate organic nut flour",
      image: "src/assets/FAQ-page-img/product-10.png",
      price: "$3.45 -",
      newprice: "$2.25",
      stock: "IN STOCK",
    },
    {
      id: 11,
      name: "Golden special premium raisins",
      image: "src/assets/FAQ-page-img/product-11.png",
      price: "$4.25 -",
      newprice: "$3.96",
      stock: "IN STOCK",
    },
    {
      id: 12,
      name: "Organic farming asparagus",
      image: "src/assets/FAQ-page-img/product-12.png",
      price: "$4.12 -",
      newprice: "$3.44",
      stock: "OUT OF STOCK",
    },
    {
      id: 13,
      name: "Natural sliced featured almonds",
      image: "src/assets/FAQ-page-img/product-13.png",
      price: "$1.40 -",
      newprice: "$1.20",
      stock: "IN STOCK",
    },
    {
      id: 14,
      name: "White large kurdish garlic",
      image: "src/assets/FAQ-page-img/product-14.png",
      price: "$3.00 -",
      newprice: "$32.00",
      stock: "IN STOCK",
    },
    {
      id: 15,
      name: "Fresh red bell pepper, 1 Each",
      image: "src/assets/FAQ-page-img/product-15.png",
      price: "$4.00 -",
      newprice: "$3.25",
      stock: "IN STOCK",
    },
    {
      id: 16,
      name: "Superfine blanched nut flour",
      image: "src/assets/FAQ-page-img/product-16.png",
      price: "$3.25 -",
      newprice: "$2.34",
      stock: "IN STOCK",
    },
    {
      id: 17,
      name: "Bertolli Frozen Skillet Meals, 36 Oz",
      image: "src/assets/FAQ-page-img/product-17.png",
      price: "$8.00 -",
      newprice: "$7.00",
      stock: "IN STOCK",
    },
    {
      id: 18,
      name: "Organic yellow banana chips",
      image: "src/assets/FAQ-page-img/product-18.png",
      price: "$4.45 -",
      newprice: "$4.24",
      stock: "IN STOCK",
    },
    {
      id: 19,
      name: "Fisher Chef’s Naturals Pecans",
      image: "src/assets/FAQ-page-img/product-19.png",
      price: "$4.60 -",
      newprice: "$3.45",
      stock: "IN STOCK",
    },
    {
      id: 20,
      name: "Old Bay season organic fish",
      image: "src/assets/FAQ-page-img/product-20.png",
      price: "$3.45 -",
      newprice: "$2.34",
      stock: "IN STOCK",
    },
  ];

  // Group products into rows of 6

  const rows = [];
  for (let i = 0; i < products.length; i += 6) {
    rows.push(products.slice(i, i + 6));
  }
  return (
    <>
      <Header />
      <Navbar />
      <Subnav />
      <section className="max-w-[1300px] mx-auto px-4 py-10">
        {/* PAGE TITLE */}
        <h1 className="text-3xl font-bold mb-2">FAQ</h1>
        <p className="flex justify-center items-center text-md text-black mb-10">
          <Link to={"/"}>Home</Link> • <span className="text-black">FAQ</span>
        </p>

        {/* ACCORDION SECTION */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div>
            <h2 className="text-lg font-semibold mb-3">Refund</h2>
            <Accordion title="Accordion #1" />
            <Accordion title="Accordion #2" />
            <Accordion title="Accordion #3" />
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-3">Delivery</h2>
            <Accordion title="Accordion #1" />
            <Accordion title="Accordion #2" />
            <Accordion title="Accordion #3" />
          </div>
          <div>
            <h2 className="text-lg font-semibold font-sans,serif mb-3">
              Shipping & Returns
            </h2>
            <Accordion title="Accordion #1" />
            <Accordion title="Accordion #2" />
            <Accordion title="Accordion #3" />
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-3">Payment</h2>
            <Accordion title="Accordion #1" />
            <Accordion title="Accordion #2" />
            <Accordion title="Accordion #3" />
          </div>
        </div>

        {/* RECOMMENDED PRODUCTS (TABLE LAYOUT) */}
        <div className="">
          <h2 className="text-lg font-semibold mb-5">Recommended Products</h2>

          {/* GRID VIEW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0">
            {products.map((item) => (
              <div
                key={item.id}
                className="relative group flex items-center border border-gray-200 hover:border-[#6C5EBC] rounded-md p-3 transition-all duration-300 overflow-visible bg-white"
              >
                {/* IMAGE LEFT SIDE */}
                <div className="w-16 h-20 shrink-0 border-r border-gray-300 flex justify-center items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-100"
                  />
                </div>

                {/* DETAILS RIGHT SIDE */}
                <div className="ml-3 transition-opacity duration-300 group-hover:opacity-0">
                  <p
                    className={`text-[11px] font-semibold mb-1 ${
                      item.stock === "OUT OF STOCK"
                        ? "text-red-500"
                        : "text-green-600"
                    }`}
                  >
                    {item.stock}
                  </p>
                  <p className="text-sm font-medium text-gray-800 leading-tight">
                    {item.name}
                  </p>
                  <div className="flex gap-2">
                    <p className="text-md text-[#6C5EBC] mt-1">{item.price}</p>
                    <p className="text-md text-gray-400 mt-1 line-through">
                      {item.newprice}
                    </p>
                  </div>
                </div>

                {/* OVERLAY ON CARD HOVER */}
                <div className="absolute inset-0 z-20 bg-white/90 flex items-center justify-center gap-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {/* ICON 1 - Add to Cart */}
                  <div className="relative flex flex-col items-center">
                    <button className="bg-white shadow p-2 rounded-full hover:bg-[#6C5EBC] hover:text-white transition duration-300">
                      <FaShoppingBag />
                    </button>
                    <span className="absolute -top-10 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 translate-y-1 transition-all duration-300 ease-in-out hover:opacity-100 hover:-translate-y-1 pointer-events-none">
                      Add to Cart
                    </span>
                  </div>

                  {/* ICON 2 - Quick View */}
                  <div className="relative flex flex-col items-center">
                    <button className="bg-white shadow p-2 rounded-full hover:bg-[#6C5EBC] hover:text-white transition duration-300">
                      <FaEye />
                    </button>
                    <span className="absolute -top-10 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 translate-y-1 transition-all duration-300 ease-in-out hover:opacity-100 hover:-translate-y-1 pointer-events-none">
                      Quick View
                    </span>
                  </div>

                  {/* ICON 3 - Compare */}
                  <div className="relative flex flex-col items-center">
                    <button className="bg-white shadow p-2 rounded-full hover:bg-[#6C5EBC] hover:text-white transition duration-300">
                      <FaSyncAlt />
                    </button>
                    <span className="absolute -top-10 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 translate-y-1 transition-all duration-300 ease-in-out hover:opacity-100 hover:-translate-y-1 pointer-events-none">
                      Compare
                    </span>
                  </div>

                  {/* ICON 4 - Add to Wishlist */}
                  <div className="relative flex flex-col items-center">
                    <button className="bg-white shadow p-2 rounded-full hover:bg-[#6C5EBC] hover:text-white transition duration-300">
                      <FaHeart />
                    </button>
                    <span className="absolute -top-10 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 translate-y-1 transition-all duration-300 ease-in-out hover:opacity-100 hover:-translate-y-1 pointer-events-none">
                      Add to Wishlist
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CallCenter />
      <Footer />
    </>
  );
};

export default FAQ;

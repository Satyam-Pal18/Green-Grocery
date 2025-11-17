import React from "react";
import Header from "../Componenet/Header";
import Navbar from "../Componenet/Navbar";
import Subnav from "../Componenet/Subnav";
import CallCenter from "../Componenet/CallCenter";
import Footer from "../Componenet/Footer";
import { Link } from "react-router-dom";

const Blog = () => {
  return (
    <>
      <Header />
      <Navbar />
      <Subnav />

      {/* hero */}
      <div className="bg-[#C0F0DC] h-70 flex justify-center items-center">
        <div>
          <h3 className="text-2xl text-[#214100]">Blog</h3>
          <Link to={"/"} className="text-[#214100]">Home</Link>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[3fr_1fr] gap-8 px-4 md:px-8 py-10">
        {/* Left Section (Blog Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-2">
            <img
              src="src/assets/blogs-img/card1-img.png"
              alt=""
              className="w-full h-48 sm:h-56 object-cover rounded-lg"
            />
            <p className="text-[11px] text-gray-400 mt-3 font-sans">
              XMT.ADM — December 27, 2021
            </p>
            <h2 className="text-lg md:text-xl font-semibold mt-2">
              Organic-fed chickens cackle!
            </h2>
            <p className="text-gray-600 mt-2 text-sm md:text-[15px] leading-relaxed">
              We all intend to plan ahead, but too often let the day-to-day
              minutia get in the way of making a calendar for the year.
            </p>
            <a
              href="#"
              className="text-[11px] text-[#161616] font-semibold mt-2 block underline"
            >
              READ MORE
            </a>
          </div>

          {/* Card 2 */}
          <div className="p-2">
            <img
              src="src/assets/blogs-img/card2-img.png"
              alt=""
              className="w-full h-48 sm:h-56 object-cover rounded-lg"
            />
            <p className="text-[11px] text-gray-400 mt-3">
              XMT.ADM — December 15, 2021
            </p>
            <h2 className="text-lg md:text-xl font-semibold mt-2">
              Paprika peppers have arrived from Texas!
            </h2>
            <p className="text-gray-600 mt-2 text-sm md:text-[15px] leading-relaxed">
              We all intend to plan ahead, but too often let the day-to-day
              minutia get in the way of making a calendar for the year.
            </p>
            <a
              href="#"
              className="text-[11px] text-[#161616] font-semibold mt-2 block underline"
            >
              READ MORE
            </a>
          </div>

          {/* Card 3 */}
          <div className="p-2">
            <img
              src="src/assets/blogs-img/card3-img.png"
              alt=""
              className="w-full h-48 sm:h-56 object-cover rounded-lg"
            />
            <p className="text-[11px] text-gray-400 mt-3">
              XMT.ADM — December 5, 2021
            </p>
            <h2 className="text-lg md:text-xl font-semibold mt-2">
              September Trends: Red Vegetables
            </h2>
            <p className="text-gray-600 mt-2 text-sm md:text-[15px] leading-relaxed">
              We all intend to plan ahead, but too often let the day-to-day
              minutia get in the way of making a calendar for the year.
            </p>
            <a
              href="#"
              className="text-[11px] text-[#161616] font-semibold mt-2 block underline"
            >
              READ MORE
            </a>
          </div>

          {/* Card 4 */}
          <div className="p-2">
            <img
              src="src/assets/blogs-img/card4-img.png"
              alt=""
              className="w-full h-48 sm:h-56 object-cover rounded-lg"
            />
            <p className="text-[11px] text-gray-400 mt-3">
              XMT.ADM — December 4, 2021
            </p>
            <h2 className="text-lg md:text-xl font-semibold mt-2">
              Have you seen the supermarket April sales?
            </h2>
            <p className="text-gray-600 mt-2 text-sm md:text-[15px] leading-relaxed">
              Never ever think of giving up. Winners never quit and quitters
              never win.
            </p>
            <a
              href="#"
              className="text-[11px] text-[#161616] font-semibold mt-2 block underline"
            >
              READ MORE
            </a>
          </div>

          {/* Card 5 */}
          <div className="p-2">
            <img
              src="src/assets/blogs-img/card5-img.png"
              alt=""
              className="w-full h-48 sm:h-56 object-cover rounded-lg"
            />
            <p className="text-[11px] text-gray-400 mt-3">
              XMT.ADM — December 4, 2021
            </p>
            <h2 className="text-lg md:text-xl font-semibold mt-2">
              Summer is here, there is an opportunity in the fruits!
            </h2>
            <p className="text-gray-600 mt-2 text-sm md:text-[15px] leading-relaxed">
              The main component of a healthy environment for self esteem is
              nurturing.
            </p>
            <a
              href="#"
              className="text-[11px] text-[#161616] font-semibold mt-2 block underline"
            >
              READ MORE
            </a>
          </div>

          {/* Card 6 */}
          <div className="p-2">
            <img
              src="src/assets/blogs-img/card6-img.png"
              alt=""
              className="w-full h-48 sm:h-56 object-cover rounded-lg"
            />
            <p className="text-[11px] text-gray-400 mt-3">
              XMT.ADM — September 9, 2021
            </p>
            <h2 className="text-lg md:text-xl font-semibold mt-2">
              Back to childhood: candies are waiting for you!
            </h2>
            <p className="text-gray-600 mt-2 text-sm md:text-[15px] leading-relaxed">
              Take all negative words out of your mental dictionary and focus on
              solutions.
            </p>
            <a
              href="#"
              className="text-[11px] text-[#161616] font-semibold mt-2 block underline"
            >
              READ MORE
            </a>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8 mt-10 lg:mt-0">
          {/* Search */}
          <div className="p-5 rounded-lg ">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="border border-gray-300 rounded-full w-full p-3.5 pr-20 px-4 text-sm focus:outline-none"
              />
              <button className="absolute top-1.5 bottom-1.5 right-1.5 inset-y-1 bg-[#D8D2FF] text-[#6C5EBC] hover:text-white font-semibold px-4 py-1.8 rounded-full text-sm  transition flex items-center hover:bg-[#6C5EBC] justify-center">
                Search
              </button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-2">Categories</h3>
            <ul className="space-y-1 text-gray-600 text-sm">
              <li>Eggs (3)</li>
              <li>Grocery (2)</li>
              <li>Ninethime (6)</li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-4">Products</h3>
            <div className="space-y-4">
              {[
                {
                  img: "product1.png",
                  title: "Black Rye Buckwheat Bread",
                  price: "$4.00",
                  old: "$4.25",
                },
                {
                  img: "product-2.png",
                  title: "Special Harvest Large Lemon",
                  price: "$3.25",
                  old: "$4.00",
                },
                {
                  img: "product-3.png",
                  title: "Europe Unroasted Almond Butter",
                  price: "$3.00",
                  old: "$3.25",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 border-b border-gray-200 pb-3"
                >
                  <img
                    src={`src/assets/blogs-img/${item.img}`}
                    alt={item.title}
                    className="w-14 h-14 object-cover rounded"
                  />
                  <div className="text-sm">
                    <p className="font-medium text-gray-800 hover:text-green-600 cursor-pointer">
                      {item.title}
                    </p>
                    <p className="text-gray-400 line-through text-xs">
                      {item.old}
                    </p>
                    <p className="text-green-600 font-semibold">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Posts */}
          <div>
            <h3 className="text-lg font-bold mb-2">Recent Posts</h3>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>Organic-Fed Chickens Cackle!</li>
              <li>Paprika Peppers Have Arrived From Texas!</li>
              <li>September Trends: Red Vegetables</li>
              <li>Have You Seen The Supermarket April Sales?</li>
              <li>Summer Is Here, There Is An Opportunity In The Fruits!</li>
            </ul>
          </div>

          {/* Archives */}
          <div>
            <h3 className="text-lg font-bold mb-2">Archives</h3>
            <ul className="space-y-1 text-[14px] text-[#161616]">
              <li className="flex justify-between">
                December 2021 <span>5</span>
              </li>
              <li className="flex justify-between">
                September 2021 <span>1</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <CallCenter />
      <Footer />
    </>
  );
};

export default Blog;

import React from 'react'
import Dairyproduct from './Dairyproduct'
import Hotcookies from './Hotcookies'
// import LeftSidebar from './LeftSidebar';
import Leftfeaturediv from './Leftfeaturediv';
import Freshfruitdiv from './Freshfruitdiv';
import Ltestimonials from './Ltestimonials';
import LShippingFeatures from './LShippingFeatures'

function LeftSidebar() {
  return (
    <>
    <div className="w-64 border border-gray-200 p-4  bg-white relative ">
          <ul className="space-y-2 text-gray-700 font-medium">
            {/* Bakery (Dropdown) */}
            <li className="group relative flex justify-between items-center py-2 px-3  cursor-pointer">
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/bakery.png"
                  alt="Bakery"
                  className="w-6 h-6"
                />
                <span>Bakery</span>
              </div>
              {/* <FaChevronRight /> */}

              {/* Dropdown */}
              <ul className="absolute top-0 left-full ml-3 bg-white border border-gray-200 shadow-lg rounded-lg w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-x-1 transition-all duration-300 z-10">
                <li className="flex items-center gap-3 px-3 py-2 ">
                  <img
                    src="src/assets/categories-img/bakery.png"
                    alt="Fresh Bakery Bread"
                    className="w-5 h-5"
                  />
                  <span>Fresh Bakery Bread</span>
                </li>

                <li className="flex items-center gap-3 px-3 py-2 ">
                  <img
                    src="src/assets/categories-img/bakery.png"
                    alt="Muffins & Donuts"
                    className="w-5 h-5"
                  />
                  <span>Muffins & Donuts</span>
                </li>

                <li className="flex items-center gap-3 px-3 py-2 ">
                  <img
                    src="src/assets/categories-img/bakery.png"
                    alt="Rolls & Buns"
                    className="w-5 h-5"
                  />
                  <span>Rolls & Buns</span>
                </li>

                <li className="flex items-center gap-3 px-3 py-2 ">
                  <img
                    src="src/assets/categories-img/bakery.png"
                    alt="Tortillas"
                    className="w-5 h-5"
                  />
                  <span>Tortillas</span>
                </li>
              </ul>
            </li>

            {/* Bread */}
            <li className="relative group flex justify-between items-center py-2 px-3 rounded-lg cursor-pointer">
              {/* Bread main item */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/bread.png"
                  alt="Bread"
                  className="w-6 h-6"
                />
                <span>Bread</span>
              </div>

              {/* Right arrow */}
              {/* <FaChevronRight className="group-hover:translate-x-1 transition-transform duration-200" /> */}

              {/* Dropdown (appears on hover) */}
              <ul
                className="absolute top-0 left-full ml-4 bg-white shadow-lg rounded-md w-48 
               opacity-0 invisible group-hover:opacity-100 group-hover:visible 
               transition-all duration-300 border border-gray-100 z-50"
              >
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md">
                  <img
                    src="src/assets/categories-img/bread.png"
                    alt="Custom Cakes"
                    className="w-6 h-6 object-cover"
                  />
                  <span>Custom Cakes</span>
                </li>

                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md">
                  <img
                    src="src/assets/categories-img/bread.png"
                    alt="Pies"
                    className="w-6 h-6 object-cover"
                  />
                  <span>Pies</span>
                </li>

                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md">
                  <img
                    src="src/assets/categories-img/bread.png"
                    alt="Snack Cakes"
                    className="w-6 h-6 object-cover"
                  />
                  <span>Snack Cakes</span>
                </li>
              </ul>
            </li>

            {/* Candy */}
            <li className="relative group flex justify-between items-center py-2 px-3 rounded-lg cursor-pointer">
              {/* Main Candy Item */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/candies.png"
                  alt="Candy"
                  className="w-6 h-6"
                />
                <span>Candy</span>
              </div>

              {/* Right Arrow */}
              {/* <FaChevronRight className="group-hover:translate-x-1 transition-transform duration-200" /> */}

              {/* Sub Dropdown (appears on hover) */}
              <ul
                className="absolute top-0 left-full ml-4 bg-white shadow-lg rounded-md w-48 
               opacity-0 invisible group-hover:opacity-100 group-hover:visible 
               transition-all duration-300 border border-gray-100 z-50"
              >
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md">
                  <img
                    src="src/assets/categories-img/candies.png"
                    alt="Gum"
                    className="w-6 h-6 object-cover"
                  />
                  <span>Gum</span>
                </li>

                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md">
                  <img
                    src="src/assets/categories-img/candies.png"
                    alt="Hard Candy"
                    className="w-6 h-6 object-cover"
                  />
                  <span>Hard Candy</span>
                </li>
              </ul>
            </li>

            {/* Coffee */}
            <li className="relative group flex justify-between items-center py-2 px-3 rounded-lg cursor-pointer">
              {/* Main Coffee Item */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/coffee.png"
                  alt="Coffee"
                  className="w-6 h-6"
                />
                <span>Coffee</span>
              </div>

              {/* Right Arrow */}
              {/* <FaChevronRight className="group-hover:translate-x-1 transition-transform duration-200" /> */}

              {/* Sub Dropdown (appears on hover) */}
              <ul
                className="absolute top-0 left-full ml-4 bg-white shadow-lg  w-48 
               opacity-0 invisible group-hover:opacity-100 group-hover:visible 
               transition-all duration-300 border border-gray-100 z-50"
              >
                <li className="px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  Espresso
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  Cappuccino
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  Latte
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  Mocha
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  Black Coffee
                </li>
              </ul>
            </li>

            {/* Dairy & Eggs */}
            <li className="relative group flex justify-between items-center py-2 px-3 rounded-lg cursor-pointer">
              {/* Main Item */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/eggs-basket.png"
                  alt="Dairy & Eggs"
                  className="w-6 h-6"
                />
                <span>Dairy & Eggs</span>
              </div>

              {/* Right Arrow */}
              {/* <FaChevronRight className=" group-hover:translate-x-1 transition-transform duration-200" /> */}

              {/* Dropdown (on hover) */}
              <ul
                className="absolute top-0 left-full ml-4 bg-white shadow-lg rounded-md w-56
               opacity-0 invisible group-hover:opacity-100 group-hover:visible
               transition-all duration-300 border border-gray-100 z-50"
              >
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Milk</span>
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Cheese</span>
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Yogurt</span>
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Butter</span>
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Eggs</span>
                </li>
              </ul>
            </li>

            {/* Fresh Produce */}
            <li className="relative group flex justify-between items-center py-2 px-3 rounded-lg cursor-pointer">
              {/* Main Item */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/fruit.png"
                  alt="Fresh Produce"
                  className="w-6 h-6"
                />
                <span>Fresh Produce</span>
              </div>

              {/* Right Arrow */}
              {/* <FaChevronRight className="group-hover:translate-x-1 transition-transform duration-200" /> */}

              {/* Dropdown (on hover) */}
              <ul
                className="absolute top-0 left-full ml-4 bg-white shadow-lg rounded-md w-56
               opacity-0 invisible group-hover:opacity-100 group-hover:visible
               transition-all duration-300 border border-gray-100 z-50"
              >
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <img
                    src="src/assets/categories-img/fruit.png"
                    alt="Vegetables"
                    className="w-5 h-5"
                  />
                  <span>Vegetables</span>
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <img
                    src="src/assets/categories-img/fruit.png"
                    alt="Fruits"
                    className="w-5 h-5"
                  />
                  <span>Fruits</span>
                </li>
              </ul>
            </li>

            {/* Frozen */}
            <li className="relative group flex justify-between items-center py-2 px-3 rounded-lg cursor-pointer">
              {/* Main item */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/ice-cream-cone.png"
                  alt="Frozen"
                  className="w-6 h-6"
                />
                <span>Frozen</span>
              </div>

              {/* Right arrow */}
              {/* <FaChevronRight className="group-hover:translate-x-1 transition-transform duration-200" /> */}

              {/* Dropdown menu (on hover) */}
              <ul
                className="absolute top-0 left-full ml-4 bg-white shadow-lg rounded-md w-56
               opacity-0 invisible group-hover:opacity-100 group-hover:visible
               transition-all duration-300 border border-gray-100 z-50"
              >
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Ice Cream</span>
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Frozen Food</span>
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Frozen Pizza</span>
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Frozen Vegetables</span>
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Ice Cubes</span>
                </li>
              </ul>
            </li>

            {/* Meat & Fish */}
            <li className="flex justify-between items-center py-2 px-3 rounded-lg">
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/roasted-chicken.png"
                  alt="Meat & Fish"
                  className="w-6 h-6"
                />
                <span>Meat & Fish</span>
              </div>
            </li>

            {/* Meat & Seafoods */}
            <li className="relative group flex justify-between items-center py-2 px-3  rounded-lg cursor-pointer">
              {/* Main item */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/tuna-can.png"
                  alt="Meat & Seafoods"
                  className="w-6 h-6"
                />
                <span>Meat & Seafoods</span>
              </div>

              {/* Right arrow */}
              {/* <FaChevronRight className="group-hover:translate-x-1 transition-transform duration-200" /> */}

              {/* Dropdown menu (on hover) */}
              <ul
                className="absolute top-0 left-full ml-4 bg-white shadow-lg rounded-md w-56
               opacity-0 invisible group-hover:opacity-100 group-hover:visible
               transition-all duration-300 border border-gray-100 z-50"
              >
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Fish</span>
                </li>

                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Meat</span>
                </li>

                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Shrimp</span>
                </li>
              </ul>
            </li>

            {/* Organic Foods */}
            <li className="flex justify-between items-center py-2 px-3 rounded-lg">
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/berries.png"
                  alt="Organic Foods"
                  className="w-6 h-6"
                />
                <span>Organic Foods</span>
              </div>
            </li>

            {/* Snacks */}
            <li className="relative group flex justify-between items-center py-2 px-3 rounded-lg cursor-pointer">
              {/* Main item */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/categories-img/packet.png"
                  alt="Snacks"
                  className="w-6 h-6"
                />
                <span>Snacks</span>
              </div>

              {/* Right arrow */}
              {/* <FaChevronRight className="group-hover:translate-x-1 transition-transform duration-200" /> */}

              {/* Dropdown menu (on hover) */}
              <ul
                className="absolute top-0 left-full ml-4 bg-white shadow-lg rounded-md w-56
               opacity-0 invisible group-hover:opacity-100 group-hover:visible
               transition-all duration-300 border border-gray-100 z-50"
              >
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Chips</span>
                </li>

                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Popcorn</span>
                </li>

                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Cookies</span>
                </li>

                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
                  <span>Nuts</span>
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <Dairyproduct/>
        <Hotcookies/>
        <Leftfeaturediv/>
        <Freshfruitdiv/>
        <Ltestimonials/>
        <LShippingFeatures/>
        </>
  )
}

export default LeftSidebar
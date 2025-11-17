import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
// import { HiOutlineDotsVertical } from "react-icons/hi";
import { BsThreeDotsVertical } from "react-icons/bs";

const Rkitchenproduct = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <>
      <div className="w-full bg-white px-8 mt-10">
        {/* HEADER  */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <h2 className="text-xl font-bold text-gray-800">Kitchen Products</h2>

          <div className="flex items-center gap-2">
            <span className="bg-yellow-300 text-black text-sm font-semibold px-3 py-1 rounded">
              15
            </span>
            <span className="bg-yellow-200 text-black text-sm font-semibold px-3 py-1 rounded">
              24
            </span>
            <span className="bg-yellow-100 text-black text-sm font-semibold px-3 py-1 rounded">
              09
            </span>
            <span className="bg-red-500 text-white text-sm font-semibold px-3 py-1 rounded">
              39
            </span>
          </div>
        </div>

        {/* PRODUCT SLIDER */}
        <Swiper
          modules={[Navigation]}
          navigation
          autoplay={{ delay: 5000 }}
          slidesPerView={5}
          spaceBetween={20} 
          className="w-full"
        >
          {/* Product 1 */}
          <SwiperSlide>
            <div className="relative border border-gray-200 p-4 rounded-lg hover:shadow-md transition bg-white w-56">
              {/* Product Image */}
              <img
                src="src/assets/home-page-img/kitchen-product/kitchen-p1.png"
                alt="Pineapple"
                className="w-32 h-40 object-contain mx-auto"
              />

              {/* Product Info */}
              <p className="text-green-600 text-xs mt-2 font-semibold">
                IN STOCK <span className="text-gray-400">1 LBS</span>
              </p>

              <div className="flex gap-1">
                <p className="text-sm line-through text-purple-400 font-semibold">
                  $4.25 -
                </p>
                <p className="text-sm text-purple-400 font-semibold">$4.00</p>
              </div>

              <h3 className="font-semibold text-black mt-1">
                Specially licensed light pineapple
              </h3>

              {/* Sale Labels */}
              <div className="flex gap-2 mt-2">
                <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
                  SALE!
                </span>
                <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
                  13%
                </span>
              </div>

              {/* 3-Dots Menu Button */}
              <div className="absolute bottom-2 right-2">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="text-gray-500 hover:text-black"
                >
                  <BsThreeDotsVertical size={18} />
                </button>
              </div>

              {/* Overlay Popup */}
              {menuOpen && (
                <div className="absolute inset-0 bg-white border border-gray-200 rounded-lg shadow-lg flex flex-col justify-center items-center text-center p-4 transition-all duration-300">
                  <h2 className="text-lg font-bold mb-1 text-black">
                    Product Overview
                  </h2>
                  <h3 className="text-sm text-gray-600 font-semibold mb-2">
                    About This Item
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">
                    A refreshing tropical fruit that is perfect for juices,
                    desserts, and more. Naturally sweet and rich in vitamins.
                  </p>

                  <button
                    onClick={() => setMenuOpen(false)}
                    className="bg-black text-white px-4 py-1 rounded-md text-sm hover:bg-gray-800"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </SwiperSlide>

          {/* Product 2 */}
          <SwiperSlide>
           <div className="relative border border-gray-200 p-4 rounded-lg hover:shadow-md transition bg-white w-56">
      {/* Product Image */}
      <img
        src="src/assets/home-page-img/kitchen-product/kitchen-p2.png"
        alt="Coconut Oil"
        className="w-32 h-40 object-contain mx-auto"
      />

      {/* Product Info */}
      <p className="text-green-600 text-xs mt-2 font-semibold">
        IN STOCK <span className="text-gray-400">1 LBS</span>
      </p>

      <div className="flex gap-1">
        <p className="text-sm line-through text-purple-400 font-semibold">
          $4.00 -
        </p>
        <p className="text-sm text-purple-400 font-semibold">$3.25</p>
      </div>

      <h3 className="font-semibold text-black mt-1">
        Naturally refined coconut oil
      </h3>

      {/* Sale Labels */}
      <div className="flex gap-2 mt-2">
        <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
          SALE!
        </span>
        <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
          13%
        </span>
      </div>

      {/* 3-Dots Menu Button */}
      <div className="absolute bottom-2 right-2">
        <button 
          onClick={() => setMenuOpen(true)}
          className="text-gray-500 hover:text-black"
        >
          <BsThreeDotsVertical size={18} />
        </button>
      </div>

      {/* Overlay Popup */}
      {menuOpen && (
        <div className="absolute inset-0 bg-white border border-gray-200 rounded-lg shadow-lg flex flex-col justify-center items-center text-center p-4 transition-all duration-300">
          <h2 className="text-lg font-bold mb-1 text-black">
            Product Overview
          </h2>
          <h3 className="text-sm text-gray-600 font-semibold mb-2">
            About This Item
          </h3>
          <p className="text-gray-500 text-sm mb-4">
            This naturally refined coconut oil is ideal for cooking, skincare,
            and haircare. Pure, organic, and packed with healthy fats.
          </p>

          <button
            onClick={() => setMenuOpen(false)}
            className="bg-black text-white px-4 py-1 rounded-md text-sm hover:bg-gray-800"
          >
            Close
          </button>
        </div>
      )}
    </div>
          </SwiperSlide>

          {/* Product 3 */}
          <SwiperSlide>
            <div className="border border-gray-200 p-4 hover:shadow-md transition bg-white">
              <img
                src="src/assets/home-page-img/kitchen-product/kitchen-p3.png"
                alt="Pecans"
                className="w-32 h-40 object-contain mx-auto"
              />
              <p className="text-green-600 text-xs mt-2 font-semibold">
                IN STOCK <span className="text-gray-400">1 LBS</span>
              </p>
              <div className="flex gap-1">
                <p className="text-sm line-through text-purple-400 font-semibold">
                  $4.00 -
                </p>
                <p className="text-sm text-purple-400 font-semibold">$3.25</p>
              </div>
              <h3 className="font-semibold text-black mt-1">
                Clopped black premium pecans
              </h3>
              <div className="flex gap-2 mt-2">
                <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
                  SALE!
                </span>
                <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
                  17%
                </span>
              </div>
              {/* 3-Dots Menu Button */}
              <div className="absolute bottom-2 right-2">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="text-gray-500 hover:text-black"
                >
                  <BsThreeDotsVertical size={18} />
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Product 4 */}
          <SwiperSlide>
            <div className="border border-gray-200 p-4 hover:shadow-md transition bg-white">
              <img
                src="src/assets/home-page-img/kitchen-product/kitchen-p4.png"
                alt="Nut Flour"
                className="w-32 h-40 object-contain mx-auto"
              />
              <p className="text-green-600 text-xs mt-2 font-semibold">
                IN STOCK <span className="text-gray-400">1 LBS</span>
              </p>
              <div className="flex gap-1">
                <p className="text-sm line-through text-purple-400 font-semibold">
                  $4.00 -
                </p>
                <p className="text-sm text-purple-400 font-semibold">$3.25</p>
              </div>
              <h3 className="font-semibold text-black mt-1">
                Ultimate organic nut flour
              </h3>
              <div className="flex gap-2 mt-2">
                <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
                  SALE!
                </span>
                <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
                  35%
                </span>
              </div>
              {/* 3-Dots Menu Button */}
              <div className="absolute bottom-2 right-2">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="text-gray-500 hover:text-black"
                >
                  <BsThreeDotsVertical size={18} />
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Product 5 */}
          <SwiperSlide>
            <div className="border border-gray-200 p-4 hover:shadow-md transition bg-white">
              <img
                src="src/assets/home-page-img/kitchen-product/kitchen-p5.png"
                alt="Raisins"
                className="w-32 h-40 object-contain mx-auto"
              />
              <p className="text-green-600 text-xs mt-2 font-semibold">
                IN STOCK <span className="text-gray-400">1 LBS</span>
              </p>
              <div className="flex gap-1">
                <p className="text-sm line-through text-purple-400 font-semibold">
                  $4.00 -
                </p>
                <p className="text-sm text-purple-400 font-semibold">$3.25</p>
              </div>
              <h3 className="font-semibold text-black mt-1">
                Golden special premium raisins
              </h3>
              <div className="flex gap-2 mt-2">
                <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
                  SALE!
                </span>
                <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
                  7%
                </span>
              </div>
              {/* 3-Dots Menu Button */}
              <div className="absolute bottom-2 right-2">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="text-gray-500 hover:text-black"
                >
                  <BsThreeDotsVertical size={18} />
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Product 6 */}
          <SwiperSlide>
            <div className="border border-gray-200 p-4 hover:shadow-md transition bg-white">
              <img
                src="src/assets/home-page-img/kitchen-product/kitchen-p6.png"
                alt="Raisins"
                className="w-32 h-40 object-contain mx-auto"
              />
              <p className="text-green-600 text-xs mt-2 font-semibold">
                IN STOCK <span className="text-gray-400">1 LBS</span>
              </p>
              <div className="flex gap-1">
                <p className="text-sm line-through text-purple-400 font-semibold">
                  $4.00 -
                </p>
                <p className="text-sm text-purple-400 font-semibold">$3.25</p>
              </div>
              <h3 className="font-semibold text-black mt-1">
                Golden special premium raisins
              </h3>
              <div className="flex gap-2 mt-2">
                <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
                  SALE!
                </span>
                <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
                  7%
                </span>
              </div>
              {/* 3-Dots Menu Button */}
              <div className="absolute bottom-2 right-2">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="text-gray-500 hover:text-black"
                >
                  <BsThreeDotsVertical size={18} />
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Product 7 */}
          <SwiperSlide>
            <div className="border border-gray-200 p-4 hover:shadow-md transition bg-white">
              <img
                src="src/assets/home-page-img/kitchen-product/kitchen-p7.png"
                alt="Raisins"
                className="w-32 h-40 object-contain mx-auto"
              />
              <p className="text-green-600 text-xs mt-2 font-semibold">
                IN STOCK <span className="text-gray-400">1 LBS</span>
              </p>
              <div className="flex gap-1">
                <p className="text-sm line-through text-purple-400 font-semibold">
                  $4.00 -
                </p>
                <p className="text-sm text-purple-400 font-semibold">$3.25</p>
              </div>
              <h3 className="font-semibold text-black mt-1">
                Golden special premium raisins
              </h3>
              <div className="flex gap-2 mt-2">
                <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
                  SALE!
                </span>
                <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
                  7%
                </span>
              </div>
              {/* 3-Dots Menu Button */}
              <div className="absolute bottom-2 right-2">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="text-gray-500 hover:text-black"
                >
                  <BsThreeDotsVertical size={18} />
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Product 8 */}
          <SwiperSlide>
            <div className="border border-gray-200 p-4 hover:shadow-md transition bg-white">
              <img
                src="src/assets/home-page-img/kitchen-product/kitchen-p8.png"
                alt="Raisins"
                className="w-32 h-40 object-contain mx-auto"
              />
              <p className="text-green-600 text-xs mt-2 font-semibold">
                IN STOCK <span className="text-gray-400">1 LBS</span>
              </p>
              <div className="flex gap-1">
                <p className="text-sm line-through text-purple-400 font-semibold">
                  $4.00 -
                </p>
                <p className="text-sm text-purple-400 font-semibold">$3.25</p>
              </div>
              <h3 className="font-semibold text-black mt-1">
                Golden special premium raisins
              </h3>
              <div className="flex gap-2 mt-2">
                <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
                  SALE!
                </span>
                <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
                  7%
                </span>
              </div>
              {/* 3-Dots Menu Button */}
              <div className="absolute bottom-2 right-2">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="text-gray-500 hover:text-black"
                >
                  <BsThreeDotsVertical size={18} />
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Product 9 */}
          <SwiperSlide>
            <div className="border border-gray-200 p-4 hover:shadow-md transition bg-white">
              <img
                src="src/assets/home-page-img/kitchen-product/kitchen-p9.png"
                alt="Raisins"
                className="w-32 h-40 object-contain mx-auto"
              />
              <p className="text-green-600 text-xs mt-2 font-semibold">
                IN STOCK <span className="text-gray-400">1 LBS</span>
              </p>
              <div className="flex gap-1">
                <p className="text-sm line-through text-purple-400 font-semibold">
                  $4.00 -
                </p>
                <p className="text-sm text-purple-400 font-semibold">$3.25</p>
              </div>
              <h3 className="font-semibold text-black mt-1">
                Golden special premium raisins
              </h3>
              <div className="flex gap-2 mt-2">
                <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
                  SALE!
                </span>
                <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
                  7%
                </span>
              </div>
              {/* 3-Dots Menu Button */}
              <div className="absolute bottom-2 right-2">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="text-gray-500 hover:text-black"
                >
                  <BsThreeDotsVertical size={18} />
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Product 10 */}
          <SwiperSlide>
            <div className="border border-gray-300 p-4 hover:shadow-md transition bg-white">
              <img
                src="src/assets/home-page-img/kitchen-product/kitchen-p10.png"
                alt="Raisins"
                className="w-32 h-40 object-contain mx-auto"
              />
              <p className="text-green-600 text-xs mt-2 font-semibold">
                IN STOCK <span className="text-gray-400">1 LBS</span>
              </p>
              <div className="flex gap-1">
                <p className="text-sm line-through text-purple-400 font-semibold">
                  $4.00 -
                </p>
                <p className="text-sm text-purple-400 font-semibold">$3.25</p>
              </div>
              <h3 className="font-semibold text-black mt-1">
                Golden special premium raisins
              </h3>
              <div className="flex gap-2 mt-2">
                <span className="bg-yellow-300 text-xs font-semibold px-2 py-1 rounded">
                  SALE!
                </span>
                <span className="bg-pink-200 text-xs font-semibold px-2 py-1 rounded">
                  7%
                </span>
              </div>
              {/* 3-Dots Menu Button */}
              <div className="absolute bottom-2 right-2">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="text-gray-500 hover:text-black"
                >
                  <BsThreeDotsVertical size={18} />
                </button>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        {/* DISCOUNT BANNERS  */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="bg-purple-100 text-purple-700 text-center py-4 rounded-lg font-medium">
            30% discount on{" "}
            <span className="font-semibold">promotional products!</span>
          </div>
          <div className="bg-green-100 text-green-700 text-center py-4 rounded-lg font-medium">
            Extra 10% discount for members!
          </div>
        </div>
      </div>
    </>
  );
};

export default Rkitchenproduct;

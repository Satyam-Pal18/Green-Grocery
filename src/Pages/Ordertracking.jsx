import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination,Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import CallCenter from './../Componenet/CallCenter';
import Footer from './../Componenet/Footer';
import Header from './../Componenet/Header';
import Navbar from './../Componenet/Navbar';
import Subnav from './../Componenet/Subnav';

const OrderTracking = () => {
  return (
    <>
    <Header/>
    <Navbar/>
    <Subnav/>
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 py-16 px-8">
      {/* Left Section - Order Tracking Form */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Order Tracking Form</h2>
        <p className="text-gray-600 mb-8">
          To track your order please enter your Order ID in the box below and
          press the "Track" button. This was given to you on your receipt and in
          the confirmation email you should have received.
        </p>

        <div className="space-y-6">
          {/* Order ID */}
          <div>
            <label className="text-sm font-semibold block mb-2">ORDER ID</label>
            <input
              type="text"
              placeholder="Found in your order confirmation email."
              className="w-full border border-gray-300 rounded-full p-3 px-4 text-sm focus:outline-none focus:border-black"
            />
          </div>

          {/* Billing Email */}
          <div>
            <label className="text-sm font-semibold block mb-2">
              BILLING EMAIL
            </label>
            <input
              type="email"
              placeholder="Email you used during checkout."
              className="w-full border border-gray-300 rounded-full p-3 px-4 text-sm focus:outline-none focus:border-black"
            />
          </div>

          {/* Track Button */}
          <button className="bg-black text-white px-14 py-2 rounded-full text-sm font-medium hover:bg-gray-700 cursor-pointer transition">
            Track
          </button>
        </div>
      </div>

      {/* Right Section - Bestseller Product with Swiper */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">
          Bestseller Fresh Produce
        </h2>

        {/* Swiper Slider */}
        <Swiper
          modules={[Pagination,Autoplay ]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          loop={true}
          spaceBetween={30}
          slidesPerView={1}
          className="w-full"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="h-100 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between text-left  transition">
              {/* Text Content */}
              <div className="flex-1 sm:pr-8">
                <h3 className="font-semibold text-lg mb-2">
                  Black Rye <br />Buckwheat Bread
                </h3>
                <p className="text-gray-800 text-sm mb-2">
                  A morden <br/>interpretation of <br />ancient Roman <br />architecture.The... 
                </p>
                <p className="font-semibold text-[#6C5EBC] mb-3">$4.00 - $5.45</p>
                <button className="text-md text-black hover:text-gray-400 cursor-pointer font-semibold ">
                  View products
                </button>
              </div>

              {/* Image */}
              <div className="shrink-0 mt-6 sm:mt-0">
                <img
                  src="src/assets/oder-tracking-img/product-1.png"
                  alt="product-1"
                  className="h-55 w-auto object-contain"
                />
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="h-100 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between text-left transition">
              {/* Text Content */}
              <div className="flex-1 sm:pr-8">
                <h3 className="font-semibold text-lg mb-2">
                  Natural refined <br />coconut oil
                </h3>
                <p className="text-gray-800 text-sm mb-2">
                  Vestibulum tortor <br />quam,feugiat vitae,<br />ultricies eget,<br />tempor...
                </p>
                <p className="font-semibold text-gray-700 mb-3">$6.00 – $7.25</p>
                <button className="text-md text-black-400 hover:text-gray-400 font-semibold cursor-pointer">
                  View products
                </button>
              </div>

              {/* Image */}
              <div className="shrink-0 mt-6 sm:mt-0">
                <img
                  src="src/assets/oder-tracking-img/product-2.png"
                  alt="product-2"
                  className="h-55 w-auto object-contain"
                />
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
    <CallCenter/>
    <Footer/>
    </>
  );
};

export default OrderTracking;

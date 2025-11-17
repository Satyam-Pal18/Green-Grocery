import React, { useState, useEffect } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import LeftSidebar from "../Componenet/LeftSidebar";
import Rightshopcatagories from "../Componenet/Rightshopcatagories";
import Rkitchenproduct from "../Componenet/Rkitchenproduct";
import GroceriesDiv from "../Componenet/GroceriesDiv"
import Dailyeggs from "../Componenet/Dailyeggs";
import Berandsec from "../Componenet/Berandsec";
import Latestnews from "../Componenet/Latestnews";
import Bestsallerweek from "../Componenet/Bestsallerweek";
import Header from "../Componenet/Header";
import Navbar from "../Componenet/Navbar";
import Subnav from "../Componenet/Subnav";

const Home = () => {
  const [index, setIndex] = useState(0);

  const slides = [
    {
      img: "src/assets/home-page-img/slider-1-bg-img1.png",
      title: "Licensed Organic Pineapples",
      tag: "Daily Fresh",
      button: "Products",
    },
    {
      img: "src/assets/home-page-img/slider-1-bg-img2.png",
      title: "Fresh Strawberries Every Day",
      tag: "Farm Picked",
      button: "Shop Now",
    },
    {
      img: "src/assets/home-page-img/slider-1-bg-img3.png",
      title: "Healthy Organic Vegetables",
      tag: "100% Natural",
      button: "Explore",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <>
    <Header/>
    <Navbar/>
    <Subnav/>
      <div className="flex w-100% bg-white mx-8 my-4 gap-6">
        {/* Left Sidebar */}
        <LeftSidebar/>

        {/*  RIGHT SLIDER  */}
        <div className="flex-1 ml-6 overflow-hidden">
          <Swiper
            modules={[Navigation,Autoplay]}
            navigation
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            loop
            className="w-full h-[350px] md:h-[450px] lg:h-[400px]"
          >
            {/* Slide 1 */}
            <SwiperSlide>
              <div className="relative w-full h-full">
                <img
                  src="src/assets/home-page-img/slider-1-bg-img1.png"
                  alt="Pineapple"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex  flex-col items-start justify-center bg-black/20 px-10 md:px-20">
                  <span className="border text-green-500 px-3 py-1 rounded-full text-xs font-semibold tracking-wider mb-2">
                    Health Meat
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                    Raised On Our Own <br /> Farm, Pamper Your <br /> Plate!
                  </h2>
                  <h3 className="text-2xl text-red-600 font-semibold">
                    $14.25
                  </h3>
                  <p className="text-black">
                    Aenean vel diam ut arcu pharetra dignissim ut sed leo.
                  </p>
                  <button className="bg-green-800 hover:bg-green-700 px-6 py-2 mt-9 rounded-full text-white font-medium transition">
                    Products →
                  </button>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 2 */}
            <SwiperSlide>
              <div className="relative w-full h-full">
                <img
                  src="src/assets/home-page-img/slider-1-bg-img2.png"
                  alt="Strawberries"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/20">
                  <span className="border text-[#174, 69%, 49%, 0.418] px-3 py-1 rounded-full text-xs font-semibold mb-2">
                    Daily Fresh
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                    Licensed Organic Pineapples
                  </h2>
                  <button className="bg-pink-600 hover:bg-pink-700 px-6 py-2 rounded-full text-white font-medium transition">
                    Product →
                  </button>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 3 */}
            <SwiperSlide>
              <div className="relative w-full h-full">
                <img
                  src="src/assets/home-page-img/slider-1-bg-img3.png"
                  alt="Vegetables"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-start justify-center text-center bg-black/20">
                  <span className="border ml-15 text-red-500 px-3 py-1 rounded-full text-xs font-semibold mb-2">
                    32% NATURAL
                  </span>
                  <h2 className="text-2xl ml-15 md:text-5xl font-bold text-white mb-4">
                    Mear Products <br />
                    For Your Taste
                  </h2>
                  <p className="text-white ml-17">
                    Meet the largest meat store in our country.
                  </p>
                  <button className="bg-red-200 ml-15 px-6 py-2 mt-9 rounded-full text-black font-medium transition">
                    Check Product {">"}
                  </button>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 4 */}
            <SwiperSlide>
              <div className="relative w-full h-full">
                <img
                  src="src/assets/home-page-img/slider-1-bg-img4.png"
                  alt="Vegetables"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/20">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold mb-2">
                    100% NATURAL
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                    Healthy Organic Vegetables
                  </h2>
                  <button className="bg-yellow-600 hover:bg-yellow-700 px-6 py-2 rounded-full text-white font-medium transition">
                    Explore →
                  </button>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
            <Rightshopcatagories />
            <Rkitchenproduct/> 
            <GroceriesDiv/>
            <Dailyeggs/>
            <Berandsec/>
            <Latestnews/>
            
        </div>
      </div>  
      <Bestsallerweek/>   
    </>
  );
};

export default Home;

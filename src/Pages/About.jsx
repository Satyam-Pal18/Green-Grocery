import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import Header from "../Componenet/Header";
import Navbar from "../Componenet/Navbar";
import Subnav from "../Componenet/Subnav";
import CallCenter from "../Componenet/CallCenter";
import Footer from "../Componenet/Footer";

const About = () => {
  const stories = [
    {
      image: "src/assets/About-page-img/blog-card-1.png",
      tag: "NINE THEME",
      author: "XNT_ADM",
      date: "DECEMBER 4, 2021",
      title: "Summer is here, there is an opportunity in the fruits!",
    },
    {
      image: "src/assets/About-page-img/blog-card-2.png",
      tag: "NINE THEME",
      author: "XNT_ADM",
      date: "DECEMBER 4, 2021",
      title: "Have you seen the supermarket April sales?",
    },
    {
      image: "src/assets/About-page-img/blog-card-3.png",
      tag: "EGGS",
      author: "XNT_ADM",
      date: "DECEMBER 8, 2021",
      title: "September Trends: Red Vegetables",
    },
    {
      image: "src/assets/About-page-img/blog-card-4.png",
      tag: "EGGS",
      author: "XNT_ADM",
      date: "DECEMBER 15, 2021",
      title: "Paprika peppers have arrived from Texas!",
    },
    {
      image: "src/assets/About-page-img/blog-card-5.png",
      tag: "EGGS",
      author: "XNT_ADM",
      date: "DECEMBER 27, 2021",
      title: "Organic-fed chickens cackle!",
    },
    {
      image: "src/assets/About-page-img/blog-card-6.png",
      tag: "EGGS",
      author: "XNT_ADM",
      date: "DECEMBER 29, 2021",
      title: "Healthy eating with seasonal veggies!",
    },
  ];

  return (
  <>
  <Header/>
  <Navbar/>
  <Subnav/>
    <div className="max-w-8xl mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-10 py-12 sm:py-16 space-y-12 sm:space-y-16">
      {/* Top Heading Section */}
      <div className="text-center lg:text-left">
        <div className="inline-block bg-black text-white text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full mb-3 sm:mb-4">
          ADVANCED
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 leading-tight">
          Our story and values
        </h2>

        <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto lg:mx-0">
          What makes a person happy? If you really want to know, ask someone
          living in the Nordic countries. After all, we're the happiest people
          in the world — and we have studies to back that up. So go ahead: ask.
          "What makes us happy?" Well, of course there's Nordic equality,
          education, clean environment, nature and security — but, above all,
          the place we call home.
        </p>
      </div>

      {/* Bottom Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Left Side - Images */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
          <img
            src="src/assets/About-page-img/blog1.png"
            alt="Carrots and baby food"
            className="w-full h-40 sm:h-52 md:h-64 lg:h-72 object-cover "
          />
          <img
            src="src/assets/About-page-img/blog-3.png"
            alt="Chili sauce"
            className="w-full h-40 sm:h-52 md:h-64 lg:h-72 object-cover "
          />
          <img
            src="src/assets/About-page-img/blog-2.png"
            alt="Cooking ingredients"
            className="w-full h-40 sm:h-52 md:h-64 lg:h-72 object-cover  col-span-2"
          />
        </div>

        {/* Right Side - Text Content */}
        <div className="text-center lg:text-left">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4">
            Pieces of Nordic Happiness
          </h3>

          <p className="text-gray-600 text-sm sm:text-base mb-3 leading-relaxed">
            What makes a person happy? If you really want to know, ask someone living in the Nordic countries. After all, we’re the happiest people in the world – and we have studies to back that up*. So go ahead: ask. “What makes us happy?” Well, of course there’s Nordic equality, education, clean environment, nature and security – but, above all, the place we call home.

What makes a person happy? If you really want to know, ask someone living in the Nordic countries.

It’s products like this we have selected in the world’s largest Nordic online design store. Here, you’ll find all the major designers, brands and design classics, but also interesting new products that suit the Nordic style.
          </p>

          <button className="border border-[#6C5EBC] text-[#6C5EBC] px-5 py-2 rounded-full text-sm font-medium hover:bg-[#6C5EBC] hover:text-white transition-all">
            Read More Details
          </button>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-8xl mx-auto px-6 py-12">
        <div className="inline-block bg-[#6C5EBC] text-white text-[10px] sm:text-xs font-semibold px-4 py-1 rounded-full mb-3 tracking-widest uppercase">
          Responsive
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
          Fast facts: Finnish Design Shop
        </h2>
        <h3 className="text-gray-700 text-sm sm:text-base max-w-4xl">
          What makes a person happy? If you really want to know, ask someone
          living in the Nordic countries. After all, we're the happiest people
          in the world — and we have studies to back that up.
        </h3>
      </div>

      {/*  Swiper Section */}
      <div className="max-w-[1450px] mx-auto px-4 py-16 relative">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold">Latest Stories</h2>

          {/* CUSTOM NAVIGATION + PAGINATION */}
          <div className="flex items-center gap-4 text-gray-600">
            <button className="custom-prev hover:text-black">
              <FaChevronLeft size={15} />
            </button>

            {/* PAGINATION DOTS */}
            <div className="custom-pagination flex gap-1 items-center justify-center" />

            <button className="custom-next hover:text-black">
              <FaChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* SWIPER SECTION */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          pagination={{
            el: ".custom-pagination",
            clickable: true,
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
          className="pb-6"
        >
          {stories.map((story) => (
            <SwiperSlide key={story.id}>
              <div className="group cursor-pointer">
                {/* IMAGE */}
                <div className="relative mb-3 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-44 md:h-48 object-cover transition-transform duration-300 "
                  />
                  <span className="absolute top-3 left-3 bg-white text-black text-[10px] font-semibold px-2 py-1 rounded">
                    {story.tag}
                  </span>
                </div>

                {/* META INFO */}
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                  <span>{story.author}</span>
                  <span>•</span>
                  <span>{story.date}</span>
                </div>

                {/* TITLE */}
                <h3 className="text-sm md:text-base font-semibold text-gray-900 leading-snug ">
                  {story.title}
                </h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* BOTTOM INFO SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-16 border-t border-gray-200 pt-10">
          <div>
            <p className="text-md text-[#ECDBBA] mb-1 cursor-pointer hover:text-[#6C5EBC]">Sales</p>
            <h4 className="text-lg font-semibold">
              Discover all Premium offers
            </h4>
            <p className="text-md text-[#ECDBBA] mt-1 cursor-pointer hover:text-[#6C5EBC]">
              Sales →
            </p>
          </div>
          <div>
            <p className="text-md text-[#ECDBBA] mb-1 hover:text-[#6C5EBC] cursor-pointer">Customer Service</p>
            <h4 className="text-lg font-semibold">
              Our customer service team is here to help
            </h4>
            <Link to={'/Contact1'} className="text-md text-[#ECDBBA] hover:text-[#6C5EBC] mt-1 cursor-pointer">
              Contact Now →
            </Link>
          </div>
          <div>
            <p className="text-md text-[#ECDBBA] mb-1 hover:text-[#6C5EBC] cursor-pointer">Shipping</p>
            <h4 className="text-lg font-semibold">
              Fast shipping to 186 countries
            </h4>
            <p className="text-md text-[#ECDBBA] hover:text-[#6C5EBC] mt-1 cursor-pointer">
              Check Options →
            </p>
          </div>
          <div>
            <p className="text-md text-[#ECDBBA] mb-1 hover:text-[#6C5EBC] cursor-pointer">Professionals</p>
            <h4 className="text-lg font-semibold">Trade & Contract Sales</h4>
            <p className="text-md text-[#ECDBBA] hover:text-[#6C5EBC] mt-1 cursor-pointer">
              See Details →
            </p>
          </div>
        </div>
      </div>
    </div>
    <CallCenter/>
    <Footer/>
  </>
  );
};

export default About;

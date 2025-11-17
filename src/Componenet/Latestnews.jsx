import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const LatestNews = () => {
  const posts = [
    {
      tag: "NINETHEME",
      img: "src/assets/latestnews-img/card-img.png",
      author: "XNT_ADM",
      date: "December 4, 2021",
      title: "Summer is here, there is an opportunity in the fruits!",
    },
    {
      tag: "NINETHEME",
      img: "src/assets/latestnews-img/card-1img.png",
      author: "XNT_ADM",
      date: "December 4, 2021",
      title: "Have you seen the supermarket April sales?",
    },
    {
      tag: "EGGS",
      img: "src/assets/latestnews-img/card-2img.png",
      author: "XNT_ADM",
      date: "December 8, 2021",
      title: "September Trends: Red Vegetables",
    },
    {
      tag: "EGGS",
      img: "src/assets/latestnews-img/card-img.png",
      author: "XNT_ADM",
      date: "December 15, 2021",
      title: "Paprika peppers have arrived from Texas!",
    },

    {
      tag: "EGGS",
      img: "src/assets/latestnews-img/card-3img.png",
      author: "XNT_ADM",
      date: "December 15, 2021",
      title: "Paprika peppers have arrived from Texas!",
    },

    {
      tag: "EGGS",
      img: "src/assets/latestnews-img/card-4img.png",
      author: "XNT_ADM",
      date: "December 15, 2021",
      title: "Paprika peppers have arrived from Texas!",
    },
  ];

  return (
    <div className="w-[95%] mx-auto my-10">

      {/* HEADER + CONTROLS */}
      <div className="flex justify-between items-center mb-6 relative">
        <h2 className="text-2xl font-semibold">
          Latest News <span className="font-normal">From The Store</span>
        </h2>

        {/* Next / Prev / Dots */}
        <div className="flex items-center gap-4">
          {/* Prev Button */}
          <div className="swiper-button-prev static! m-0! cursor-pointer"></div>

          {/* Dots */}
          <div className="swiper-pagination static! w-auto flex"></div>

          {/* Next Button */}
          <div className="swiper-button-next static! m-0! cursor-pointer"></div>
        </div>
      </div>

      {/* SWIPER */}
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={4}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        pagination={{
          el: ".swiper-pagination",
          clickable: true,
          type: "bullets",
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {posts.map((p, index) => (
          <SwiperSlide key={index}>
            <div className="rounded-xl shadow-sm overflow-hidden">

              {/* IMAGE + TAG */}
              <div className="relative">
                <img
                  src={p.img}
                  alt="post"
                  className="w-full h-[250px] object-cover"
                />
                <span className="absolute top-3 right-3 bg-white text-black text-xs font-semibold px-3 py-1 rounded-md shadow">
                  {p.tag}
                </span>
              </div>

              {/* META INFO */}
              <div className="px-3 py-3">
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <p>{p.author}</p>
                  <p>{p.date}</p>
                </div>

                {/* TITLE */}
                <h2 className="mt-2 font-semibold text-lg">{p.title}</h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LatestNews;

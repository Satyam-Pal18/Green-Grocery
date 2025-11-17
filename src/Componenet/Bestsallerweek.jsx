import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { FaRegHeart } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

const BestSellers = () => {
  const [openCard, setOpenCard] = useState(null);

  const products = [
    {
      id: 1,
      img: "src/assets/bestsaller-home-img/product-1.png",
      title: "Special harvest large lemon",
      stock: "IN STOCK 1 LBS",
      oldPrice: "$4.00",
      newPrice: "$3.25",
      tag: "SALE",
      percent: "19%",
    },
    {
      id: 2,
      img: "src/assets/bestsaller-home-img/product-2.png",
      title: "Europe unroasted almond butter",
      stock: "IN STOCK 1 LBS",
      oldPrice: "$3.25",
      newPrice: "$3.00",
      tag: "SALE",
      percent: "8%",
    },
    {
      id: 3,
      img: "src/assets/bestsaller-home-img/product-3.png",
      title: "Organic green fresh broccoli",
      stock: "IN STOCK 1 LBS",
      oldPrice: "$4.00",
      newPrice: "$3.25",
      tag: "SALE",
      percent: "19%",
    },
    {
      id: 4,
      img: "src/assets/bestsaller-home-img/product-4.png",
      title: "Southern pit special barbecue",
      stock: "IN STOCK 1 LBS",
      price: "$3.00 - $40.00",
      tag2: "ORGANIC",
      tag3: "NEW",
    },
    {
      id: 5,
      img: "src/assets/bestsaller-home-img/product-5.png",
      title: "Southern pit special barbecue",
      stock: "IN STOCK 1 LBS",
      price: "$3.00 - $40.00",
      tag2: "ORGANIC",
      tag3: "NEW",
    },
    {
      id: 6,
      img: "src/assets/bestsaller-home-img/product-6.png",
      title: "Southern pit special barbecue",
      stock: "IN STOCK 1 LBS",
      price: "$3.00 - $40.00",
      tag2: "ORGANIC",
      tag3: "NEW",
    },
    {
      id: 7,
      img: "src/assets/bestsaller-home-img/product-7.png",
      title: "Southern pit special barbecue",
      stock: "IN STOCK 1 LBS",
      price: "$3.00 - $40.00",
      tag2: "ORGANIC",
      tag3: "NEW",
    },
    {
      id: 8,
      img: "src/assets/bestsaller-home-img/product-8.png",
      title: "Southern pit special barbecue",
      stock: "IN STOCK 1 LBS",
      price: "$3.00 - $40.00",
      tag2: "ORGANIC",
      tag3: "NEW",
    },
  ];

  return (
    <div className="w-full py-14 px-10 bg-gray-100 flex flex-col mt-40 md:flex-row justify-between gap-10">

      {/* LEFT SIDE */}
      <div className="w-full md:w-[40%] flex flex-col justify-center">
        <span className="bg-purple-600 text-white px-4 py-1 rounded-full text-sm w-max">FEATURED</span>

        <h2 className="text-3xl font-semibold mt-6">Bestsellers Of The Week</h2>

        <p className="text-gray-600 mt-4 leading-relaxed">
          Made from premium non-stretch Japanese denim for a vintage-inspired look...
        </p>

        <button className="border border-gray-900 w-50 h-10 px-3 py-3 mt-8 rounded-full flex items-center gap-2 hover:bg-black hover:text-white transition">
          Check Other Products →
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-[58%] relative">
        <div className="bg-white p-6 rounded-xl shadow-md relative">

          {/* Navigation Buttons */}
          <div className="absolute top-6 right-6 z-20 flex items-center gap-3">
            <div className="swiper-button-prev-custom cursor-pointer text-xl">
              <MdOutlineKeyboardArrowLeft />
            </div>

            <div className="swiper-pagination-custom flex gap-2"></div>

            <div className="relative left-14 swiper-button-next-custom cursor-pointer text-xl">
              <MdOutlineKeyboardArrowRight />
            </div>
          </div>

          {/* SWIPER */}
          <Swiper
            slidesPerView={4}
            spaceBetween={20}
            modules={[Navigation, Pagination]}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            pagination={{
              el: ".swiper-pagination-custom",
              clickable: true,
            }}
            className="mt-12"
          >
            {products.map((p) => (
              <SwiperSlide key={p.id}>
                <div className="bg-white border border-gray-200 rounded-xl p-6 relative group hover:shadow-md transition">

                  {/* LIKE HEART */}
                  <div className="absolute top-3 right-3 bg-white shadow p-2 rounded-full">
                    <FaRegHeart />
                  </div>

                  {/* IMAGE */}
                  <img src={p.img} alt="" className="h-32 object-contain mx-auto" />

                  {/* STOCK */}
                  <p className="text-xs text-green-600 mt-4">{p.stock}</p>

                  {/* PRICE */}
                  {p.oldPrice ? (
                    <p className="mt-1 text-sm">
                      <span className="line-through text-gray-400">{p.oldPrice}</span>
                      <span className="ml-2 text-black font-medium">{p.newPrice}</span>
                    </p>
                  ) : (
                    <p className="mt-1 text-sm text-black font-medium">{p.price}</p>
                  )}

                  {/* TITLE */}
                  <p className="mt-2 text-black font-medium">{p.title}</p>

                  {/* TAGS */}
                  <div className="flex gap-2 mt-3">
                    {p.tag && <span className="text-xs bg-yellow-200 px-2 py-1 rounded">{p.tag}</span>}
                    {p.percent && <span className="text-xs bg-red-200 px-2 py-1 rounded">{p.percent}</span>}
                    {p.tag2 && <span className="text-xs bg-green-200 px-2 py-1 rounded">{p.tag2}</span>}
                    {p.tag3 && <span className="text-xs bg-blue-200 px-2 py-1 rounded">{p.tag3}</span>}
                  </div>

                  {/* VERTICAL 3 DOTS */}
                  <button
                    className="absolute bottom-3 right-3 text-3xl text-gray-700 hover:text-black z-20"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenCard(openCard === p.id ? null : p.id); // ← OPEN/CLOSE TOGGLE
                    }}
                  >
                    ⋮
                  </button>

                  {/* POPUP -- ONLY THIS CARD */}
                  {openCard === p.id && (
                    <div className="absolute inset-0 bg-white rounded-xl flex flex-col items-center justify-center p-6 shadow-xl z-30">
                      <span className="text-xl font-semibold">1 lbs</span>
                      <span>22 × 33 × 44 in</span>
                      <span>2-day Delivery</span>

                      <p className="text-center mt-2 text-sm px-2">
                        "A modern interpretation of ancient Roman architecture..."
                      </p>

                      <button
                        className="mt-4 text-black underline text-sm cursor-pointer"
                        onClick={() => setOpenCard(null)}
                      >
                        Close
                      </button>
                    </div>
                  )}

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default BestSellers;

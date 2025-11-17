import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const Rightshopcatagories = () => {
  const swiperRef = useRef(null);
  const directionRef = useRef("right");

  return (
    <div className="gap-4 ">
      <h2 className="text-lg mb-5 font-semibold">Shop by Categories</h2>

      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        modules={[Autoplay]}
        slidesPerView={6}
        spaceBetween={12}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          reverseDirection: directionRef.current === "left",
        }}
        onSlideChange={() => {
          const swiper = swiperRef.current;
          if (!swiper) return;

          // Change direction at edges
          if (swiper.isEnd) directionRef.current = "left";
          if (swiper.isBeginning) directionRef.current = "right";

          //  FIX: Check if autoplay params exist before modifying
          if (swiper.params && swiper.params.autoplay) {
            swiper.params.autoplay.reverseDirection =
              directionRef.current === "left";
          }
        }}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          768: { slidesPerView: 5 },
          1024: { slidesPerView: 7 },
          1280: { slidesPerView: 9 },
        }}
      >
        {/* CARD 1 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200 rounded-lg  p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/bakery.png"
              alt="Bakery"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-medium uppercase tracking-wide">Bakery</p>
          </div>
        </SwiperSlide>

        {/* CARD 2 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200  rounded-lgm p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/bread.png"
              alt="Bread"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-medium uppercase tracking-wide">BREAD</p>
          </div>
        </SwiperSlide>

        {/* CARD 3 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200 rounded-lg  p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/candies.png"
              alt="Candy"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-medium uppercase tracking-wide">CANDY</p>
          </div>
        </SwiperSlide>

        {/* CARD 4 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200 rounded-lg  p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/coffee.png"
              alt="Coffee"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-medium uppercase tracking-wide">
              COFFEE
            </p>
          </div>
        </SwiperSlide>

        {/* CARD 5 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200 rounded-lg  p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/eggs-basket.png"
              alt="Dairy & Eggs"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-medium uppercase tracking-wide">
              DAIRY & EGGS
            </p>
          </div>
        </SwiperSlide>

        {/* CARD 6 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200 rounded-lg  p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/fruit.png"
              alt="Fresh Produce"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-medium uppercase tracking-wide">
              FRESH PRODUCE
            </p>
          </div>
        </SwiperSlide>

        {/* CARD 7 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200 rounded-lg  p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/ice-cream-cone.png"
              alt="Frozen"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-medium uppercase tracking-wide">
              FROZEN
            </p>
          </div>
        </SwiperSlide>

        {/* CARD 8 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200 rounded-lg  p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/roasted-chicken.png"
              alt="Meat & Fish"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-semibold uppercase tracking-wide">
              MEAT & FISH
            </p>
          </div>
        </SwiperSlide>

        {/* CARD 9 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200 rounded-lg  p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/tuna-can.png"
              alt="Meat & Seafoods"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-medium uppercase tracking-wide">
              MEAT & SEAFOODS
            </p>
          </div>
        </SwiperSlide>

        {/* CARD 10 */}
        <SwiperSlide>
          <div className="bg-white border border-gray-200 rounded-lg  p-4 flex flex-col items-center justify-center hover:shadow-md transition">
            <img
              src="src/assets/categories-img/berries.png"
              alt="Organic Foods"
              className="w-16 h-16 mb-2"
            />
            <p className="text-sm font-medium uppercase ">
              ORGANIC FOODS
            </p>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Rightshopcatagories;

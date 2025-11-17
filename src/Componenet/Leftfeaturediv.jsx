import React, { useRef } from "react";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import { FaShoppingBag, FaEye, FaSync, FaHeart } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation,Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const FeaturedProducts = () => {
  const swiperRef = useRef(null);

  return (
    <div className="w-75 absolute top-[1610px] left-8 bg-white border-gray-200 rounded-lg p-4">
      {/* Header */}
      <div className="flex justify-around items-center mb-4">
        <h2 className="text-lg font-semibold">Featured</h2>
        <div className="flex gap-2">
          <button
            className="p-1 rounded-full hover:bg-gray-100"
            onClick={() => swiperRef.current.swiper.slidePrev()}
          >
            <GoChevronLeft className="w-4 h-4" />
          </button>
          <button
            className="p-1 rounded-full hover:bg-gray-100"
            onClick={() => swiperRef.current.swiper.slideNext()}
          >
            <GoChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Swiper Container */}
      <Swiper
        modules={[Navigation,Autoplay]}
        ref={swiperRef}
        slidesPerView={1}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        spaceBetween={10}
      >
        {/* Slide 1  */}
        <SwiperSlide>
          <div className="flex flex-col gap-3">
            {/* Product 1 */}
            <ProductCard
              img="src/assets/home-page-img/feature-product-1.png"
              title="Oragnic green fresh broccoli"
            />
            {/* Product 2 */}
            <ProductCard
              img="src/assets/home-page-img/golden-pack.png"
              title="Golden spacial premium raisins"
            />
            {/* Product 3 */}
            <ProductCard
              img="src/assets/home-page-img/orange yellow-banana.png"
              title="Oranic yellow banana chips"
            />
          </div>
        </SwiperSlide>

        {/* Slide 2  */}
        <SwiperSlide>
          <div className="flex flex-col gap-3">
            {/* Product 4 */}
            <ProductCard
              img="src/assets/home-page-img/feature-product-4.png"
              title="New crop yellow green lettuce"
            />
            {/* Product 5 */}
            <ProductCard
              img="src/assets/home-page-img/feature-product-5.png"
              title="Natural sliced feature almonds"
            />
            {/* Product 6 */}
            <ProductCard
              img="src/assets/home-page-img/feature-product-6.png"
              title="Fisher Chef'sNatural Pecans"
            />
          </div>
        </SwiperSlide>

        {/* swiper-3 */}
        <SwiperSlide>
          <div className="flex flex-col gap-3">
            {/* Product 7 */}
            <ProductCard
              img="src/assets/home-page-img/feature-product-7.png"
              title="Clopped black premium pecans"
            />
            {/* Product 8 */}
            <ProductCard
            img="src/assets/home-page-img/feature-product-3.png"
              title="White larger kurdish garlic"
            />
            {/* Product 9 */}
            <ProductCard
              img="src/assets/home-page-img/feature-product-9.png"
              title="Yellow argiculature onions,Each"
            />
          </div>
        </SwiperSlide>

        {/* swiper-4 */}
        <SwiperSlide>
          <div className="flex flex-col gap-3">
            {/* Product 10 */}
            <ProductCard
              img="src/assets/home-page-img/feature-product-10.png"
              title="Ultimate organic nut flour"
            />
            {/* Product 11*/}
            <ProductCard
            img="src/assets/home-page-img/feature-product-10.png"
              title="Superfine balance nut flour"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

/*Reusable ProductCard */
const ProductCard = ({ img, title }) => (
  <div className="w-[245px] group flex items-center border border-gray-200 hover:border-purple-400 rounded-lg p-3 transition hover:shadow-md">
    {/* Image Section */}
    <div className="relative w-20 h-20 shrink-0">
      <img src={img} alt={title} className="w-full h-full object-contain" />

      {/* Hover Icons */}
      <div className="absolute left-40 inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Add to Cart */}
        <HoverIcon icon={<FaShoppingBag />} label="Add to Cart" />
        {/* View Product */}
        <HoverIcon icon={<FaEye />} label="View Product" />
        {/* Compare */}
        <HoverIcon icon={<FaSync />} label="Compare" />
        {/* Wishlist */}
        <HoverIcon icon={<FaHeart />} label="Add to Wishlist" />
      </div>
    </div>

    {/* Divider */}
    <div className="w-1px h-16 bg-gray-200 mx-3"></div>

    {/* Product Details */}
    <div className="transition-opacity duration-300 group-hover:opacity-0">
      <p className="text-green-600 text-xs font-semibold">IN STOCK</p>
      <h3 className="text-[13px] font-medium text-gray-900 leading-tight">
        {title}
      </h3>
      <p className="text-sm mt-1">
        <span className="text-gray-400 line-through mr-1">$3.22</span>
        <span className="text-purple-600 font-semibold">$2.84</span>
      </p>
    </div>
  </div>
);

/* Small Hover Icon Component */
const HoverIcon = ({ icon, label }) => (
  <div className="relative group/icon">
    <div className="flex bg-white rounded-full p-1 shadow-sm">
      {React.cloneElement(icon, {
        className:
          "p-1 w-5 h-5 border rounded-full hover:bg-gray-100 cursor-pointer",
      })}
    </div>
    <span className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300 whitespace-nowrap">
      {label}
    </span>
  </div>
);

export default FeaturedProducts;

import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const Ltestimonials = () => {
  return (
    <>
    <div className="absolute top-607 flex-col items-center justify-center bg-white">
    
      <h2 className="text-xl font-semibold mb-6">Testimonials</h2>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        loop={true}
        spaceBetween={20}
        slidesPerView={1}
        className="max-w-sm"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="bg-gray-50 shadow-sm rounded-lg p-8 text-center w-[266px]">
            <p className="text-gray-700 leading-relaxed mb-6">
              This is due to their excellent service, competitive pricing and
              customer support. It's throughly refreshing to get such a personal
              touch.
            </p>

            <h3 className="text-lg font-bold text-gray-900">Jessica Brown</h3>
            <p className="text-xs text-gray-500 font-semibold tracking-widest mt-1">
              CUSTOMER
            </p>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="bg-gray-50 shadow-sm rounded-lg p-8 text-center w-[266px]">
            <p className="text-gray-700 leading-relaxed mb-6">
              Their team provides outstanding support and quick responses every
              time. I'm really impressed with their dedication and professionalism.
            </p>

            <h3 className="text-lg font-bold text-gray-900">David Smith</h3>
            <p className="text-xs text-gray-500 font-semibold tracking-widest mt-1">
              CUSTOMER
            </p>
          </div>
        </SwiperSlide>
      </Swiper>
    
    </div>
    </>
  )
}

export default Ltestimonials

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { MdOutlineKeyboardArrowRight, MdOutlineKeyboardArrowLeft } from "react-icons/md";

const GroceriesSection = () => {
  // 1) SEPARATE PRODUCTS LISTS  
  const featuredProducts = [
    {
      img: "src/assets/featured,onsale,bestsalller-img/feature-img5.png",
      name: "Organic green fresh broccoli",
      status: "IN STOCK",
      oldPrice: "$4.00",
      newPrice: "$3.25",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/feature-img4.png",
      name: "Black Rye Buckwheat Bread",
      status: "IN STOCK",
      oldPrice: "$4.50",
      newPrice: "$3.90",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/feature-img5.png",
      name: "Natural garlic powder",
      status: "IN STOCK",
      oldPrice: "$3.10",
      newPrice: "$2.10",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/feature-img1.png",
      name: "Organic fresh avocado",
      status: "IN STOCK",
      oldPrice: "$5.00",
      newPrice: "$4.00",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/feature-img2.png",
      name: "Fresh Green Cucumber",
      status: "IN STOCK",
      oldPrice: "$2.80",
      newPrice: "$1.80",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/feature-img1.png",
      name: "Farm Fresh Milk",
      status: "IN STOCK",
      oldPrice: "$3.50",
      newPrice: "$2.99",
    },

    {
      img:"src/assets/featured,onsale,bestsalller-img/feature-img6.png",
      name:"New crop yellow green lettuce",
      status:"IN STOCK",
      oldPrice:"$3.22",
      newPrice:"$2.84",
    },

    {
      img:"src/assets/featured,onsale,bestsalller-img/feature-img7.png",
      name:"Golden special premium raisins",
      status:"IN STOCK",
      oldPrice:"$4.25",
      newPrice:"$3.96"
    }
  ];

  const onSaleProducts = [
    {
      img: "src/assets/featured,onsale,bestsalller-img/onsales-img-2.png",
      name: "Premium Quality Peanuts",
      status: "IN STOCK",
      oldPrice: "$6.00",
      newPrice: "$4.50",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/onsales-img-3.png",
      name: "Fresh Organic Bananas",
      status: "IN STOCK",
      oldPrice: "$3.20",
      newPrice: "$2.00",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/onsales-img-2.png",
      name: "Brown Pure Honey",
      status: "IN STOCK",
      oldPrice: "$8.00",
      newPrice: "$6.25",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/onsales-imf1.png",
      name: "Black Rye Buckwheat Bread",
      status: "IN STOCK",
      oldPrice: "$10.00",
      newPrice: "$8.00",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/feature-img1.png",
      name: "Healthy Chia Seeds",
      status: "IN STOCK",
      oldPrice: "$4.25",
      newPrice: "$2.95",
    },

    {
      img: "src/assets/featured,onsale,bestsalller-img/onsales-imf1.png",
      name: "Black Rye Buckwheat Bread",
      status: "IN STOCK",
      oldPrice: "$10.00",
      newPrice: "$8.00",
    },
    {
      img:"src/assets/featured,onsale,bestsalller-img/onsales-img-4.png",
      name:"Special harvest large lemon",
      status:"IN STOCK",
      oldPrice:"$4.00",
      newPrice:"$3.25",
    },

    {
      img:"src/assets/featured,onsale,bestsalller-img/feature-img6.png",
      name:"New crop yellow green lettuce",
      status:"IN STOCK",
      oldPrice:"$3.22",
      newPrice:"$2.48",
    }
  ];

  const bestSellerProducts = [
    {
      img: "src/assets/featured,onsale,bestsalller-img/bestsaller-img1.png",
      name: "Organic Coconut Oil",
      status: "IN STOCK",
      oldPrice: "$7.00",
      newPrice: "$5.50",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/feature-img6.png",
      name: "Fresh Red Apples",
      status: "IN STOCK",
      oldPrice: "$4.25",
      newPrice: "$3.70",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/bestsaller-img1.png",
      name: "Natural Peanut Butter",
      status: "IN STOCK",
      oldPrice: "$6.50",
      newPrice: "$5.00",
    },
    {
      img: "src/assets/featured,onsale,bestsalller-img/bestsaller-img2.png",
      name: "Organic Green Tea",
      status: "IN STOCK",
      oldPrice: "$5.50",
      newPrice: "$4.20",
    },

    {
      img: "src/assets/featured,onsale,bestsalller-img/feature-img4.png",
      name: "Organic Green Tea",
      status: "IN STOCK",
      oldPrice: "$5.50",
      newPrice: "$4.20",
    },

    {
      img: "src/assets/featured,onsale,bestsalller-img/bestsaller-img2.png",
      name: "Organic Green Tea",
      status: "IN STOCK",
      oldPrice: "$5.50",
      newPrice: "$4.20",
    },

    {
      img: "src/assets/featured,onsale,bestsalller-img/onsales-imf1.png",
      name: "Organic Green Tea",
      status: "IN STOCK",
      oldPrice: "$5.50",
      newPrice: "$4.20",
    },

    {
      img: "src/assets/featured,onsale,bestsalller-img/onsales-img-4.png",
      name: "Organic Green Tea",
      status: "IN STOCK",
      oldPrice: "$5.50",
      newPrice: "$4.20",
    },
  ];

  // 2) FUNCTION TO GROUP BY 3
  const groupByThree = (arr) => {
    let result = [];
    for (let i = 0; i < arr.length; i += 3) {
      result.push(arr.slice(i, i + 3));
    }
    return result;
  };

  // 3) GROUPED DATA FOR SLIDERS
  const sectionData = [
    { title: "Featured", data: groupByThree(featuredProducts) },
    { title: "OnSale", data: groupByThree(onSaleProducts) },
    { title: "Bestseller", data: groupByThree(bestSellerProducts) },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 w-[95%] mx-auto py-10">
      {/* LEFT BANNER */}
      <div className="col-span-1 h-[480px]">
        <img
          src="src/assets/featured,onsale,bestsalller-img/groceries.png"
          className="w-full h-full object-cover"
          alt="banner"
        />
      </div>

      {/* RIGHT SIDE 3 SLIDERS */}
      {sectionData.map((section, index) => (
        <div key={index} className="col-span-1">
          {/* HEADER */}
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">{section.title}</h2>

            <div className="flex gap-2">
              <button className={`swiper-prev-${index} text-xl cursoe-pointer`}>
                <MdOutlineKeyboardArrowLeft />
              </button>
              <button className={`swiper-next-${index} text-xl cursor-pointer`}>
                <MdOutlineKeyboardArrowRight />
              </button>
            </div>
          </div>

          {/* SWIPER */}
          <Swiper
            direction="horizontal"
            slidesPerView={1}
            spaceBetween={20}
            navigation={{
              prevEl: `.swiper-prev-${index}`,
              nextEl: `.swiper-next-${index}`,
            }}
            modules={[Navigation]}
          >
            {section.data.map((group, i) => (
              <SwiperSlide key={i}>
                <div className="flex flex-col gap-4">
                  {group.map((p, j) => (
                    <div
                      key={j}
                      className="border border-gray-100 p-4 flex items-center gap-4 bg-white"
                    >
                      <img
                        src={p.img}
                        className="w-20 h-20 object-contain"
                        alt="product"
                      />

                      <div>
                        <p className="text-green-600 text-sm font-semibold">
                          {p.status}
                        </p>
                        <p className="font-medium text-sm">{p.name}</p>
                        <p className="text-gray-400 line-through text-sm">
                          {p.oldPrice}
                        </p>
                        <p className="text-blue-600 font-semibold text-sm">
                          {p.newPrice}
                        </p>
                      </div>

                      
                    </div>
                  ))}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ))}
    </div>
  );
};

export default GroceriesSection;

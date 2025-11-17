import React from "react";

const Dairyproduct = () => {
  return (
    <>
      <div className=" absolute top-210 left-8 w-64 rounded-lg overflow-hidden group cursor-pointer">
        {/* Background Image */}
        <img
          src="src/assets/home-page-img/left-sideproductdiv-img.png"
          alt="Dairy products"
          className="w-64 h-90 object-cover transform transition-transform duration-500 group-hover:scale-120 "
        />

        {/* Overlay Text and Button */}
        <div className="absolute inset-0 flex flex-col justify-between p-4">
          <span className="text-white text-lg font-semibold">
            Dairy products
          </span>
          <button className="self-start bg-black text-white px-4 py-1 cursor-pointer rounded-full text-sm font-medium transition">
            Order Now !
          </button>
        </div>
      </div>
    </>
  );
};

export default Dairyproduct;

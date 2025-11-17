import React from 'react'

const Hotcookies = () => {
  return (
    <>
     <div className=" absolute top-307 left-8 w-64 rounded-lg overflow-hidden group cursor-pointer">
        {/* Background Image */}
        <img
          src="src/assets/home-page-img/left-sideproductdiv-img2.png"
          alt="Dairy products"
          className="w-64 h-90 object-cover transform transition-transform duration-500 group-hover:scale-120 "
        />

        {/* Overlay Text and Button */}
        <div className="absolute inset-0 flex flex-col justify-between p-4">
          <span className="text-white text-lg font-semibold">
            Dairy products
          </span>
          <button className="self-start bg-black text-white px-4 py-1 rounded-full text-sm font-medium transition cursor-pointer">
            Order Now!
          </button>
        </div>
      </div> 
    </>
  )
}

export default Hotcookies

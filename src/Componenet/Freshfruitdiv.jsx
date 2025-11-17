import React from 'react'

const Freshfruitdiv = () => {
  return (
    <>
      <div className=" absolute top-510 left-8 w-64 rounded-md overflow-hidden group cursor-pointer">
        {/* Background Image */}
        <img
          src="src/assets/home-page-img/L-fresh-fruits.png"
          alt="Dairy products"
          className="w-64 h-90 object-cover transform transition-transform duration-500 group-hover:scale-120 "
        />

        {/* Overlay Text and Button */}
        <div className="absolute inset-0 flex flex-col  p-3">
          <h3 className='text-black'>
            Uncategorized
          </h3>  
          <span className="text-black text-lg font-semibold">
            Fresh Fruits !
          </span>
          <button className="absolute top-80 self-start bg-black text-white px-4 py-1 cursor-pointer rounded-full text-sm font-medium transition">
            Order Now !
          </button>
        </div>
      </div>
    </>
  )
}

export default Freshfruitdiv

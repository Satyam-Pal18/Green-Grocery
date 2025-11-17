import React from 'react'

const CallCenter = () => {
  return (
    <>
       <div className="flex flex-col md:flex-row justify-between items-center bg-white py-10 px-8 md:px-20 border-t border-gray-100">
      {/* Left Side */}
      <div className="flex flex-col w-full md:w-1/2 mb-6 md:mb-0">
        <h2 className="text-xl font-semibold mb-4">
          Get a surprise discount by registering!
        </h2>

        <div className="flex items-center border border-gray-200 rounded-full overflow-hidden w-full md:w-[450px]">
          <input
            type="email"
            placeholder="Your E-mail"
            className="flex-1 px-5 py-3 outline-none text-gray-700 placeholder-gray-400 rounded-l-full"
          />
          <button className="bg-[#D8D2FF] mt-1 mr-1 mb-1  text-[#6C5EBC] font-semibold px-6 py-3 rounded-full transition">
            Submit
          </button>
        </div>
      </div>

      {/* Right Side */}
      <div className="text-center md:text-right w-full md:w-1/2">
        <p className="uppercase text-sm tracking-widest text-gray-600 mb-1">
          Call our call center
        </p>
        <p className="text-xl font-semibold text-black">
          +1 (800) 634 97 25
        </p>
      </div>
    </div>
    </>
  )
}

export default CallCenter

import React, { useState } from "react";
import { TiSocialFacebook } from "react-icons/ti";
import { BiLogoTwitter } from "react-icons/bi";
import { AiFillPinterest } from "react-icons/ai";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

  return (
    <>
     {/* --- Top Header --- */}
      <div className="hidden sm:flex text-sm text-gray-600 bg-white py-2 px-6 justify-between">
        <span>Welcome to our online store!</span>

        <div className="flex gap-4 text-xs text-black relative">
          <a href="#">FAQ</a>
          <a href="#">ABOUT US</a>

          {/* --- Dropdown Menu --- */}
          <div
            className="relative cursor-pointer"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <span className="flex items-center">
              ENG <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
            
            

            {/* Dropdown content */}
            {isOpen && (
              <div className="absolute top-full left-0 mt-1 bg-white  shadow-lg py-1 w-24 z-10">
                <a href="#" className="block px-3 py-1 hover:bg-gray-100">SP</a>
                <a href="#" className="block px-3 py-1 hover:bg-gray-100">GB</a>
                <a href="#" className="block px-3 py-1 hover:bg-gray-100">KRD</a>
                <a href="#" className="block px-3 py-1 hover:bg-gray-100">ENG</a>
              </div>
            )}
          </div>
          <span className="flex gap-2 text-lg cursor-pointer">
                <TiSocialFacebook className="hover:text-purple-300"/>
                <BiLogoTwitter className="hover:text-purple-300"/>
                <AiFillPinterest className="hover:text-purple-300"/>
            </span>
        </div>
      </div>
      
    </>
  )
}

export default Header;

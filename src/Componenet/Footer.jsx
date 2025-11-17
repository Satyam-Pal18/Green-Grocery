import React from "react";
import { FaDribbble } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaBehance } from "react-icons/fa";
import { MdChat } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#111] text-gray-300 py-14 px-8 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-10 border-b border-gray-700 pb-10">
        {/* About Company */}
        <div className="md:col-span-2">
          <h2 className="text-white text-xl font-semibold mb-4">
            About Company
          </h2>
          <p className="text-sm leading-relaxed mb-2">
            Pellentesque habitant morbi tristique senectus et netus et malesuada
            fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae,
            ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam
            egestas semper. Aenean ultricies mi vitae est. Mauris placerat
            eleifend leo.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 mb-6">
            <a href="#" className="bg-gray-800 p-2 rounded-full">
              <FaWhatsapp className="text-white" />
            </a>
            <a href="#" className="bg-gray-800 p-2 rounded-full">
                <FaFacebook className="text-white"/>
            </a>
            <a href="#" className="bg-gray-800 p-2 rounded-full">
              <FaDribbble className="text-white" />
            </a>
            <a href="#" className="bg-gray-800 p-2 rounded-full">
              <FaBehance className="text-white" />
            </a>
          </div>

          {/* App Download */}
          <div className="flex flex-row gap-[30px]">
            <p className="font-medium mb-3">
              Download APP for fast <br /> and secure shopping:
            </p>
            <div className="flex space-x-3">
              <img
                src="src/assets/footer-img/app-store.png"
                alt="App Store"
                className="w-25 h-10 gap-2 cursor-pointer"
              />
              <img
                src="src/assets/footer-img/google-play.png"
                alt="Google Play"
                className="w-25 h-10 gap-2 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 ">Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-400 cursor-pointer">GreenGrocery INC</li>
            <li className="hover:text-gray-400 cursor-pointer">About Us</li>
            <li className="hover:text-gray-400 cursor-pointer">Company</li>
            <li className="hover:text-gray-400 cursor-pointer">Careers</li>
            <li className="hover:text-gray-400 cursor-pointer">Brands</li>
          </ul>
        </div>

        {/* Campaigns */}
        <div>
          <h3 className="text-white font-semibold mb-4">Campaigns</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-400 cursor-pointer">Campaign of the Week</li>
            <li className="hover:text-gray-400 cursor-pointer">%50 Sales</li>
            <li className="hover:text-gray-400 cursor-pointer">Pre-Sale</li>
            <li className="hover:text-gray-400 cursor-pointer">Bakery</li>
            <li className="hover:text-gray-400 cursor-pointer">Outlet</li>
          </ul>
        </div>

        {/* Pages */}
        <div>
          <h3 className="text-white font-semibold mb-4">Pages</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-400 cursor-pointer">Order Tracking</li>
            <li className="hover:text-gray-400 cursor-pointer">Terms & Conditions</li>
            <li className="hover:text-gray-400 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-gray-400 cursor-pointer">Tutorials</li>
            <li className="hover:text-gray-400 cursor-pointer">FAQ</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-white font-semibold mb-4">Help</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center space-x-2 hover:text-gray-400 cursor-pointer">
              <MdChat /> <span>Facebook Chat</span>
            </li>
            <li className="flex items-center space-x-2 hover:text-gray-400 cursor-pointer">
              <FaWhatsapp /> <span>Whatsapp Help</span>
            </li>
            <li className="flex items-center space-x-2 hover:text-gray-400 cursor-pointer">
              <MdEmail /> <span>E-mail Support</span>
            </li>
            <li className="flex items-center space-x-2 hover:text-gray-400 cursor-pointer">
                <FaPhoneAlt /><span>Contact</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-sm text-white">
        <div className="flex space-x-4 mb-4 md:mb-0 hover:text-gray-400 cursor-pointer">
          <a href="#">PRIVACY POLICY</a>
          <span>|</span>
          <a href="#">RETURNS POLICY</a>
          <span>|</span>
          <a href="#">FAQ</a>
        </div>

        <div className="flex items-center space-x-3 cursor-pointer">
          <FaDribbble />
          <FaTwitter />
          <FaBehance />
        </div>

        <div className="flex items-center space-x-3 mt-4 md:mt-0"> 
          <img src="src/assets/footer-img/master-cards.png" alt="Mastercard" className="w-55" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;

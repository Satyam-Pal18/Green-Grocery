import React, { useRef } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaFax } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa6";
import Header from "../Componenet/Header";
import Navbar from "../Componenet/Navbar";
import Subnav from "../Componenet/Subnav";
import CallCenter from "../Componenet/CallCenter";
import Footer from "../Componenet/Footer";

const Contact2 = () => {
  const formRef = useRef(null);

  const handleScrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
    <Header/>
    <Navbar/>
    <Subnav/>
    <section className="w-full bg-white" id="contact2">
      {/* HERO SECTION WITH BACKGROUND IMAGE */}
      <div
        className="relative bg-cover bg-center text-center py-28 flex flex-col items-center justify-center"
        style={{
          backgroundImage:
            "url('src/assets/home-page-img/contact2-img/contact2-hero-default-bg.png')",
        }}
      >
        <div className="relative z-10">
          <p className="text-gray-700 uppercase tracking-wide mb-2">
            Send A Message
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Contact With Professionals
          </h2>
          <button
            onClick={handleScrollToForm}
            className="flex items-center justify-center gap-2 bg-green-700 text-white px-5 py-2 rounded-full text-sm hover:bg-green-800 transition"
          >
            Go To Form <FaAngleDown className="text-lg"/>
          </button>
        </div>
      </div>

      {/* CONTACT AREA */}
      <div
        ref={formRef}
        className="w-360 mx-auto bg-[#f9f9f9] -mt-12 relative rounded-3xl shadow-md p-10 grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {/* LEFT SIDE - CONTACT INFO + MAP */}
        <div className="flex flex-col justify-center space-y-6 text-gray-700">
          {/* Address */}
          <div className="flex items-start space-x-3">
            <FaMapMarkerAlt className="text-xl mt-1" />
            <p>
              <span className="font-bold uppercase text-sm">Address: </span>
              9606 North 700 Austin, TX 78759
            </p>
          </div>

          {/* Phone */}
          <div className="flex items-start space-x-3">
            <FaPhoneAlt className="text-xl mt-1" />
            <p>
              <span className="font-bold uppercase text-sm">Call Us: </span>
              0800 890 09 89
            </p>
          </div>

          {/* Fax */}
          <div className="flex items-start space-x-3">
            <FaFax className="text-xl mt-1" />
            <p>
              <span className="font-bold uppercase text-sm">Fax: </span>
              +91 000 889 99
            </p>
          </div>

          {/* Google Map */}
          <div className="w-full h-[350px] rounded-lg overflow-hidden mt-4">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19813.492761398023!2d-0.12462646003167462!3d51.500729025893516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604cbf0b1e9a3%3A0x6fbd6f5f59a32b1a!2sLondon%20Eye!5e0!3m2!1sen!2sin!4v1708877770000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* RIGHT SIDE - CONTACT FORM */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Contact Form
          </h3>
          <form className="space-y-5">
            {/* Name */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-200 rounded-full px-4 py-2 mt-1 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Your Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-200 rounded-full px-4 py-2 mt-1 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Subject
              </label>
              <input
                type="text"
                placeholder="Enter subject"
                className="w-full border border-gray-200 rounded-full px-4 py-2 mt-1 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Your Message (Optional)
              </label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border border-gray-200 rounded-2xl px-4 py-2 mt-1 text-sm focus:outline-none focus:border-black"
              ></textarea>
            </div>

            {/* Send Button */}
            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-md font-medium hover:bg-gray-900 transition"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
    <CallCenter/>
    <Footer/>
    </>
  );
};

export default Contact2;

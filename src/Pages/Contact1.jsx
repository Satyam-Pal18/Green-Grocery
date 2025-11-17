import React, { useRef } from "react";
import { FaAngleDown } from "react-icons/fa6";
import Header from "../Componenet/Header";
import Navbar from "../Componenet/Navbar";
import Subnav from "../Componenet/Subnav";
import CallCenter from "../Componenet/CallCenter";
import Footer from "../Componenet/Footer";

const Contact1 = () => {
  const formRef = useRef(null);

  const handleScrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
    <Header/>
    <Navbar/>
    <Subnav/>
    <section className="px-6 md:px-16 py-12 bg-white" id="contact1">
      {/* HEADER */}
      <div className="text-left mb-10">
        <p className="text-black text-sm mb-2 uppercase">send a message</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          contact with professionals
        </h2>
        <button
          onClick={handleScrollToForm}
          className="bg-green-300 text-white px-5 py-2 rounded-full text-sm hover:bg-black flex gap-2  transition"
        >
          Go To Form <FaAngleDown/>
        </button>
      </div>

      {/* MAIN CONTENT: MAP + FORM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT SIDE — GOOGLE MAP */}
        <div className="w-full h-[350px] rounded-lg overflow-hidden">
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

        {/* RIGHT SIDE — CONTACT FORM */}
        <div ref={formRef}>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Contact form
          </h3>
          <form className="space-y-4">
            {/* Name */}
            <div>
              <label className="text-xs font-semibold text-gray-500">
                YOUR NAME
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-200 rounded-full px-4 py-2 mt-1 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-semibold text-gray-500">
                YOUR EMAIL
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-200 rounded-full px-4 py-2 mt-1 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="text-xs font-semibold text-gray-500">
                SUBJECT
              </label>
              <input
                type="text"
                placeholder="Enter subject"
                className="w-full border border-gray-200 rounded-full px-4 py-2 mt-1 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-xs font-semibold text-gray-500">
                YOUR MESSAGE (OPTIONAL)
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

export default Contact1;

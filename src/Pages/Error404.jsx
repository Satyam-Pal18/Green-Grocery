import React from 'react'
import Header from './../Componenet/Header';
import Navbar from '../Componenet/Navbar';
import Subnav from '../Componenet/Subnav';
import CallCenter from './../Componenet/CallCenter';
import Footer from './../Componenet/Footer';
import { Link } from "react-router-dom";



const Error404 = () => {
  return (
    <>
      
    <Header/>
    <Navbar/>
    <Subnav/>
    <div className='bg-green-200 h-[250px] flex items-center justify-center flex-col'>
        <p className='uppercase font-semibold text-3xl'>Page is not found</p>
        <div className='flex gap-2'>
        <Link to={'/'} className='text-black hover:text-gray-300'>Home</Link>
        <h1>404 Not Found</h1>
        </div>
    </div>

    
    <div className="flex flex-col items-center justify-center h-screen bg-white text-center px-4">
      {/* 404 Number */}
      <h1 className="text-[180px] font-bold text-purple-700 leading-none">404</h1>

      {/* Message */}
      <p className="text-lg text-gray-700 mt-4">
        Sorry, but the page you are looking for does not exist or has been removed!
      </p>

      {/* Button */}
      <a
        to="/"
        className="mt-8 bg-black text-white px-8 py-3 rounded-full text-lg font-medium cursor-pointer hover:bg-gray-800 transition"
      >
        Go To Home Page
      </a>
    </div>
    <CallCenter/>
    <Footer/>
    </>
  )
}

export default Error404

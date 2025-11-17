import { useState } from 'react'
import './App.css'
// import Navbar from './Componenet/Navbar'
// import Header from './Componenet/Header';
// import Subnav from './Componenet/Subnav';
import Home from './Pages/Home';
import Error404 from './Pages/Error404';
import Contact1 from './Pages/Contact1';
import { Route, Routes } from 'react-router-dom';
import Footer from './Componenet/Footer';
import Contact2 from './Pages/Contact2';
import Blog from './Pages/Blog';
import FAQ from './Pages/FAQ';
import OrderTracking from './Pages/Ordertracking';
import About from './Pages/About';

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>} />  
      <Route path='/FAQ' element={<FAQ/>} />
      <Route path='/Ordertracking' element={<OrderTracking/>}/>  
      <Route path='/Blog' element={<Blog/>}/>
      <Route path='/Error404' element={<Error404/>}/>
      <Route path='/About' element={<About/>}/>    
      <Route path='/contact1' element={<Contact1/>} /> 
      <Route path='/contact2' element={<Contact2/>}/>
    </Routes>
    {/* <About/> */}
    {/*<OrderTracking/>*/}
    {/* <FAQ/> */}
    {/* <Blog/> */}
    {/* <Header/> */}
    {/* <Navbar/> */}
    {/* <Subnav/> */}
    {/* <Home/> */}
    {/* <Error404/> */}
    {/* <Contact1/> */}
    {/* <Footer/> */}

    </>
  )
}

export default App

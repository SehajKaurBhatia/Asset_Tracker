// navBar.jsx
import React from "react";
import logo from '/images/logo.png'
const NavBar = () => {
  return (
    <nav className="w-full flex justify-between items-center py-4 px-8" >
      
      {/* Logo Section */}
      <div className="flex justify-center  lg:w-[150px] w-[100px] h-[60px] py-5 px-2 bg-black/25 border border-orange-600 items-center flex flex-col " >
        <img src={logo} className="flex w-fit h-fit items-center "/>

      </div>
      {/* Links Section */}
      <div className="flex items-center bg-black/25  border border-orange-600 ml-8" >
        <a href="#services" className="text-white  px-6 py-4 hover:text-orange-500 transition">Services</a>
        <a href="#projects" className="text-white px-6 py-4 hover:text-orange-500 transition">Projects</a>
        <a href="#about" className="text-white px-6 py-4 hover:text-orange-500 transition">About Us</a>
        <a href="#careers" className="text-white px-6 py-4 hover:text-orange-500 transition">Careers</a>
        <a href="#contact" className="text-white px-6 py-4 hover:text-orange-500 transition">Contact</a>
        {/* Call Now Button */}
        <a
          href="tel:+1234567890"
          className="bg-orange-600 text-black font-semibold px-8 py-4 ml-2 hover:bg-orange-700 transition flex items-center justify-center"
        >
          Call Now!
        </a>
      </div>
    
    </nav>
  );
};

export default NavBar;

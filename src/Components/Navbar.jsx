import React from "react";
import Menu from '../assets/menu.svg'

function Navbar() {
  return (
    <div className="flex justify-between text-white px-3 lg:px-5 mt-3">
      <h1 className="text-lg md:text-2xl">Bean Scene</h1>
      <ul className="hidden lg:flex gap-12 text-lg">
        {["Home", "Menu", "About Us", "Contact Us"].map((item, index) => (
          <li
            key={index}
            className="hover:text-[#F9C06A] transition-colors duration-300 delay-150 cursor-pointer">{item}
          </li>
        ))}
      </ul>
      <div className="flex gap-5">
        <button className='bg-[#F9C06A] text-xl rounded-lg px-3 md:px-5 py-2 hover:bg-[#edc383]'>Login</button>
        <img src={Menu} className="text-white lg:hidden" alt="icon" />
      </div>
    </div>
  );
}

export default Navbar;

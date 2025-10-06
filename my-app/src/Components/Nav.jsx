import React from "react";
import { IoIosSearch } from "react-icons/io";
import { FiShoppingCart } from "react-icons/fi";
import { RxAvatar } from "react-icons/rx"; // user icon

const Nav = () => {
  return (
    <div className="w-full border-b border-gray-200">
      
      <nav className="flex items-center justify-between px-8 py-4 bg-white">
        
        <IoIosSearch className="w-5 h-5 text-gray-600 cursor-pointer hover:text-black" />

       
        <h1 className="text-xl font-semibold tracking-wide text-gray-800">
          Avion
        </h1>

        
        <div className="flex items-center gap-4">
          <FiShoppingCart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-black" />
          <RxAvatar className="w-5 h-5 text-gray-600 cursor-pointer hover:text-black" />
        </div>
      </nav>

      
      <div className="flex justify-center gap-8 py-3 text-sm text-gray-600 bg-white">
        <span className="cursor-pointer hover:text-black">Plant pots</span>
        <span className="cursor-pointer hover:text-black">Ceramics</span>
        <span className="cursor-pointer hover:text-black">Tables</span>
        <span className="cursor-pointer hover:text-black">Chairs</span>
        <span className="cursor-pointer hover:text-black">Crockery</span>
        <span className="cursor-pointer hover:text-black">Tableware</span>
        <span className="cursor-pointer hover:text-black">Cutlery</span>
      </div>
    </div>
  );
};

export default Nav;

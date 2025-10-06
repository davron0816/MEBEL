import React from "react";
import Stol from "../assets/318c9b7ab01e6c4660bc72629bd073b338a795ca (1).jpg";
import { CiDeliveryTruck } from "react-icons/ci";  
import { Truck, BadgeCheck, Factory } from "lucide-react";  

const Header = () => {
  return (
    <div className="w-full">
     
      <header className="flex flex-col md:flex-row w-full h-[500px]">
        {/* Chap qism */}
        <div className="bg-[#2A254B] text-white flex flex-col justify-center px-10 md:px-20 w-full md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-light leading-snug mb-6">
            The furniture brand for the <br /> future, with timeless designs
          </h1>

          <button className="bg-[#F9F9F926] text-white px-6 py-3 w-fit mb-8 hover:bg-[#F9F9F950] transition">
            View collection
          </button>

          <p className="text-sm text-gray-300 leading-relaxed max-w-[600px]">
            A new era in eco friendly furniture with Avion, the French luxury
            retail brand with nice fonts, tasteful colors and a beautiful way to
            display things digitally using modern web technologies.
          </p>
        </div>

        
        <div className="w-full md:w-1/2 bg-[#8AA6A3] flex items-center justify-center">
          <img
            src={Stol}
            alt="stol"
            className="w-[400px] h-auto object-contain"
          />
        </div>
      </header>

      
      <section className="py-20 text-center bg-[#F9F9F9]">
        <h2 className="text-2xl font-medium text-gray-800 mb-14">
          What makes our brand different
        </h2>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-8 md:px-20">
          
          <div className="flex flex-col items-start text-left p-6 bg-white shadow-sm rounded-lg hover:shadow-md transition">
            <CiDeliveryTruck className="w-8 h-8 mb-4 text-[#2A254B]" />
            <h3 className="font-medium text-lg mb-2 text-[#2A254B]">
              Eco-friendly materials
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              We use sustainable materials to ensure minimal impact on the
              environment.
            </p>
          </div>

         
          <div className="flex flex-col items-start text-left p-6 bg-white shadow-sm rounded-lg hover:shadow-md transition">
            <Truck className="w-8 h-8 mb-4 text-[#2A254B]" />
            <h3 className="font-medium text-lg mb-2 text-[#2A254B]">
              Fast delivery
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Get your furniture delivered quickly and safely to your home.
            </p>
          </div>

         
          <div className="flex flex-col items-start text-left p-6 bg-white shadow-sm rounded-lg hover:shadow-md transition">
            <BadgeCheck className="w-8 h-8 mb-4 text-[#2A254B]" />
            <h3 className="font-medium text-lg mb-2 text-[#2A254B]">
              High quality
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Every piece is crafted to perfection with attention to detail.
            </p>
          </div>

          
          <div className="flex flex-col items-start text-left p-6 bg-white shadow-sm rounded-lg hover:shadow-md transition">
            <Factory className="w-8 h-8 mb-4 text-[#2A254B]" />
            <h3 className="font-medium text-lg mb-2 text-[#2A254B]">
              Made in Europe
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our furniture is proudly designed and produced in Europe.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Header;

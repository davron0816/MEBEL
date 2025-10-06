import React from 'react';
import Stol from "../assets/stul.jpg";
import Kosa from "../assets/kosa.jpg"
import Kosa2 from "../assets/kosa2.jpg"
import Lamp from "../assets/chiroq.jpg"
import Kreslo from "../assets/kreslo.jpg"
import Stol2 from "../assets/stul.jpg";
import Black from "../assets/black.jpg";
import MMM from "../assets/dfedc2726ec9d1d8cc3cbaace9b398067e11a4af.jpg"
function Main() {


    const products = [
      {
        id: 1,
        name: 'The Dandy chair',
        price: '£250',
        image: Stol,
        
        bgColor: 'bg-[#88A5A5]'
      },
      {
        id: 2,
        name: 'Rustic Vase Set',
        price: '£155',
        image: Kosa,
        bgColor: 'bg-[#C4B8A8]'
      },
      {
        id: 3,
        name: 'The Silky Vase',
        price: '£125',
        image: Kosa2,
        bgColor: 'bg-gradient-to-b from-gray-400 to-gray-200'
      },
      {
        id: 4,
        name: 'The Lucy Lamp',
        price: '£399',
        image: Lamp,
        bgColor: 'bg-[#4FC4D4]'
      },
      
    ];
  
    return (
      <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-light text-gray-900 mb-12">New ceramics</h2>
  
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="group">
                <div className={`${product.bgColor} aspect-square w-full mb-4 flex items-center justify-center overflow-hidden`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg text-gray-900 mb-2">{product.name}</h3>
                <p className="text-lg text-gray-900">{product.price}</p>
              </div>
            ))}
          </div>
  
          <div className="mt-12 text-center">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-8 py-3 transition-colors duration-200">
              View collection
            </button>
          </div>
        </div>
        <div className='min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8'>
  <div className="max-w-7xl mx-auto">
    <h2 className="text-3xl font-light text-gray-900 mb-12">Our popular products</h2>

    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-2">
        <div className="bg-gray-100 aspect-[4/3] w-full mb-4 overflow-hidden">
          <img
            src={Kreslo}
            alt="The Poplar suede sofa"
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-lg text-gray-900 mb-2">The Poplar suede sofa</h3>
        <p className="text-lg text-gray-900">£980</p>
      </div>

      <div className="lg:col-span-1">
        <div className="bg-gray-100 aspect-[4/3] w-full mb-4 overflow-hidden">
          <img
            src={Black}
            alt="The Dandy chair"
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-lg text-gray-900 mb-2">The Dandy chair</h3>
        <p className="text-lg text-gray-900">£250</p>
      </div>

      <div className="lg:col-span-1">
        <div className="bg-gray-100 aspect-[4/3] w-full mb-4 overflow-hidden">
          <img
            src={Stol2}
            alt="The Dandy chair"
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-lg text-gray-900 mb-2">The Dandy chair</h3>
        <p className="text-lg text-gray-900">£250</p>
      </div>
    </div>

    <div className="mt-12 text-center">
      <button className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-8 py-3 transition-colors duration-200">
        View collection
      </button>
    </div>
  </div>
</div>
<div>
  {/* Newsletter Section */}
  <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto text-center">
      <h2 className="text-3xl font-light text-gray-900 mb-4">Join the club and get the benefits</h2>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        Sign up for our newsletter and receive exclusive offers on new ranges, sales, pop up stores and more
      </p>
      
      <div className="flex justify-center items-center gap-0 max-w-md mx-auto">
        <input
          type="email"
          placeholder="your@email.com"
          className="flex-1 px-6 py-4 bg-white border-0 focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        <button className="bg-[#2A254B] hover:bg-[#1a1530] text-white px-8 py-4 transition-colors duration-200">
          Sign up
        </button>
      </div>
    </div>
  </div>

  {/* Brand Story Section */}
  <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <h2 className="text-2xl font-light text-gray-900">
          From a studio in London to a global brand with over 400 outlets
        </h2>
        
        <p className="text-gray-600 leading-relaxed">
          When we started Avion, the idea was simple. Make high quality furniture affordable and available for the mass market.
        </p>
        
        <p className="text-gray-600 leading-relaxed">
          Handmade, and lovingly crafted furniture and homeware is what we live, breathe and design so our Chelsea boutique become the hotbed for the London interior design community.
        </p>
        
        <button className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-8 py-3 mt-8 transition-colors duration-200">
          Get in touch
        </button>
      </div>
      
      <div className="relative h-[500px]">
        <img
          src={MMM}
          alt="Interior design with plants and furniture"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  </div>
</div>


        
      </div>
    );
  }
  
  export default Main;
import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer className="bg-[#2A254B] text-white py-12 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
      {/* Menu */}
      <div>
        <h3 className="text-lg mb-4">Menu</h3>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">New arrivals</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Best sellers</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Recently viewed</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Popular this week</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">All products</a></li>
        </ul>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-lg mb-4">Categories</h3>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Crockery</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Furniture</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Homeware</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Plant pots</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Chairs</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Crockery</a></li>
        </ul>
      </div>

      {/* Our company */}
      <div>
        <h3 className="text-lg mb-4">Our company</h3>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About us</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Vacancies</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact us</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Returns policy</a></li>
        </ul>
      </div>

      {/* Join our mailing list */}
      <div>
        <h3 className="text-lg mb-4">Join our mailing list</h3>
        <div className="flex gap-0">
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 px-4 py-3 bg-[#3d3555] text-white placeholder-gray-400 border-0 focus:outline-none focus:ring-2 focus:ring-white/20"
          />
          <button className="bg-white text-[#2A254B] px-6 py-3 hover:bg-gray-100 transition-colors duration-200">
            Sign up
          </button>
        </div>
      </div>
    </div>

    {/* Bottom section */}
    <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-sm text-gray-300">Copyright 2022 Avion LTD</p>
      
      <div className="flex gap-6">
        <a href="#" className="text-white hover:text-gray-300 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
        </a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.324v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
        </a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
        </a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202h3.312z"/></svg>
        </a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
        </a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
        </a>
      </div>
    </div>
  </div>
</footer>

    </div>
  )
}

export default Footer
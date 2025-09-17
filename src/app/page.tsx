"use client";

import React from "react";

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200 text-gray-900 relative">
      
      {/* Navbar */}
      <nav className="fixed top-0 right-0 left-0 flex justify-end gap-6 p-6 bg-white/80 backdrop-blur-md z-50 shadow-md">
        <a href="#home" className="text-gray-900 font-semibold hover:text-indigo-700 transition">
          Home
        </a>
        <a href="#about" className="text-gray-900 font-semibold hover:text-indigo-700 transition">
          About
        </a>
        <a href="#contact" className="text-gray-900 font-semibold hover:text-indigo-700 transition">
          Contact
        </a>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center text-center px-6 py-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1521336575822-6da63fb45455?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <h2 className="text-6xl font-extrabold drop-shadow-lg relative">
          Fashion That Defines <span className="text-yellow-300">You</span>
        </h2>
        <p className="mt-6 text-lg max-w-2xl mx-auto text-gray-200 relative">
          Explore premium quality outfits for Men, Women, and Kids.  
          Style, comfort, and elegance — all in one place.
        </p>
        <div className="mt-10 flex gap-6 relative">
          <button className="px-8 py-4 bg-yellow-400 text-black rounded-xl hover:bg-yellow-500 transition font-bold text-lg shadow-lg hover:scale-105">
            Shop Now
          </button>
          <button className="px-8 py-4 bg-white/20 border border-white/30 rounded-xl hover:bg-indigo-700 transition text-lg shadow-lg hover:scale-105">
            Learn More
          </button>
        </div>
      </section>

      {/* Featured Section */}
      <section id="about" className="px-8 py-20">
        <h3 className="text-4xl font-bold text-center mb-16 text-indigo-700">
          Our Featured Collections
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Men's Wear */}
          <div className="bg-white shadow-2xl rounded-2xl overflow-hidden hover:scale-105 hover:shadow-indigo-200 transition">
            <img
              src="https://images.unsplash.com/photo-1593032457869-7e7aaef94a68?auto=format&fit=crop&w=800&q=80"
              alt="Men's Wear"
              className="w-full h-72 object-cover"
            />
            <div className="p-6">
              <h4 className="text-2xl font-semibold">Men’s Wear</h4>
              <p className="text-gray-600 mt-3">
                Premium shirts, jackets, and casual wear.
              </p>
              <button className="mt-5 px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                Explore
              </button>
            </div>
          </div>

          {/* Women's Wear */}
          <div className="bg-white shadow-2xl rounded-2xl overflow-hidden hover:scale-105 hover:shadow-pink-200 transition">
            <img
              src="https://images.unsplash.com/photo-1542060748-10c28b62716f?auto=format&fit=crop&w=800&q=80"
              alt="Women’s Wear"
              className="w-full h-72 object-cover"
            />
            <div className="p-6">
              <h4 className="text-2xl font-semibold">Women’s Wear</h4>
              <p className="text-gray-600 mt-3">
                Elegant dresses, tops, and modern outfits.
              </p>
              <button className="mt-5 px-5 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition">
                Explore
              </button>
            </div>
          </div>

          {/* Kids Wear */}
          <div className="bg-white shadow-2xl rounded-2xl overflow-hidden hover:scale-105 hover:shadow-yellow-200 transition">
            <img
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
              alt="Kids Wear"
              className="w-full h-72 object-cover"
            />
            <div className="p-6">
              <h4 className="text-2xl font-semibold">Kids Wear</h4>
              <p className="text-gray-600 mt-3">
                Colorful and comfy outfits for kids.
              </p>
              <button className="mt-5 px-5 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition">
                Explore
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="contact" className="bg-indigo-700 text-white text-center py-16 px-6">
        <h3 className="text-3xl font-bold">Stay Updated with New Trends</h3>
        <p className="mt-3 text-gray-200">
          Subscribe to get exclusive offers and the latest arrivals.
        </p>
        <div className="mt-6 flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-5 py-3 w-72 rounded-l-lg text-gray-900 focus:outline-none"
          />
          <button className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-r-lg hover:bg-yellow-500">
            Subscribe
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-10">
        © 2025 Clothify — All Rights Reserved.
      </footer>
    </main>
  );
};

export default HomePage;

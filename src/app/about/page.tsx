"use client";

import React from "react";

const AboutPage = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 relative">
      
      {/* Navbar */}
      <nav className="fixed top-0 right-0 left-0 flex justify-end gap-6 p-6 bg-white/80 backdrop-blur-md z-50 shadow-md">
        <a href="/"
          className="text-gray-900 font-semibold hover:text-indigo-700 transition">
          Home
        </a>
        <a href="/about"
          className="text-gray-900 font-semibold hover:text-indigo-700 transition">
          About
        </a>
        <a href="/contact"
          className="text-gray-900 font-semibold hover:text-indigo-700 transition">
          Contact
        </a>
      </nav>

      {/* About Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <h2 className="text-5xl font-extrabold drop-shadow-lg relative">
          About <span className="text-yellow-300">Us</span>
        </h2>
        <p className="mt-6 text-lg max-w-2xl mx-auto text-gray-200 relative">
          At Clothify, we are passionate about fashion and quality. Our mission is to provide stylish, comfortable, and affordable clothing for Men, Women, and Kids.
        </p>
      </section>

      {/* About Details */}
      <section className="px-8 py-20 max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-12 text-indigo-700">
          Our Story
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed mb-8">
          Founded in 2023, Clothify started with a simple idea: fashion should be accessible, stylish, and high-quality for everyone. We carefully select every piece in our collection to ensure it meets our standards of comfort, style, and durability.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mb-8">
          From trendy casual wear to elegant formal outfits, we aim to provide clothing that allows you to express yourself with confidence. Our dedicated team works tirelessly to bring the latest trends while maintaining timeless classics.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed">
          Customer satisfaction is our top priority. We strive to create a seamless shopping experience, from browsing our collections to delivery at your doorstep.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-10">
        © 2025 Clothify — All Rights Reserved.
      </footer>
    </main>
  );
};

export default AboutPage;

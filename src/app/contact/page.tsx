"use client";

import React from "react";

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 relative">
      
      {/* Navbar */}
      <nav className="fixed top-0 right-0 left-0 flex justify-end gap-6 p-6 bg-white/80 backdrop-blur-md z-50 shadow-md">
        <a href="/" className="text-gray-900 font-semibold hover:text-indigo-700 transition">
          Home
        </a>
        <a href="/about" className="text-gray-900 font-semibold hover:text-indigo-700 transition">
          About
        </a>
        <a href="/contact" className="text-gray-900 font-semibold hover:text-indigo-700 transition">
          Contact
        </a>
      </nav>

      {/* Contact Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1522202225600-10c77f5d0456?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <h2 className="text-5xl font-extrabold drop-shadow-lg relative">
          Get in <span className="text-yellow-300">Touch</span>
        </h2>
        <p className="mt-6 text-lg max-w-2xl mx-auto text-gray-200 relative">
          Have questions or need assistance? Reach out to us and we'll respond as soon as possible.
        </p>
      </section>

      {/* Contact Form */}
      <section className="px-8 py-20 max-w-3xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-12 text-indigo-700">
          Contact Us
        </h3>
        <form className="bg-white shadow-2xl rounded-2xl p-8 flex flex-col gap-6">
          <input 
            type="text" 
            placeholder="Your Name" 
            className="px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" 
          />
          <input 
            type="email" 
            placeholder="Your Email" 
            className="px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" 
          />
          <textarea 
            placeholder="Your Message" 
            className="px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 h-32 resize-none"
          />
          <button 
            type="submit" 
            className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-10">
        © 2025 Clothify — All Rights Reserved.
      </footer>
    </main>
  );
};

export default ContactPage;

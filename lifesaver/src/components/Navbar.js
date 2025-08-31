import React from "react";

export default function Navbar({ setLoginOpen, setRegisterOpen }) {
  return (
    <nav className="bg-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center mr-2 animate-pulse">
                <i className="fas fa-tint text-white"></i>
              </div>
              <a href="#home" className="text-xl font-bold text-red-600">
                LifeSaver
              </a>
            </div>
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              <a href="#home" className="text-gray-600 hover:text-red-600 px-3 py-2 text-sm font-medium">Home</a>
              <a href="#features" className="text-gray-500 hover:text-red-600 px-3 py-2 text-sm font-medium">Features</a>
              
              <a href="#about" className="text-gray-500 hover:text-red-600 px-3 py-2 text-sm font-medium">About</a>
              <a href="#contact" className="text-gray-500 hover:text-red-600 px-3 py-2 text-sm font-medium">Contact</a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setLoginOpen(true)}
              className="bg-white text-red-600 border border-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-50 transition duration-200"
            >
              Login
            </button>
            <button
              onClick={() => setRegisterOpen(true)}
              className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition duration-200"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

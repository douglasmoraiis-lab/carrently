import React, { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="absolute top-0 right-0 z-30 w-full lg:w-auto">
      {/* Desktop Navigation */}
      <ul className="hidden lg:flex items-center justify-end space-x-8 text-gray-600 font-medium text-sm py-8 px-16">
        <li>
          <a href="/" className="hover:text-red-600 transition">Home</a>
        </li>
        <li>
          <a href="/rent-details" className="hover:text-red-600 transition">Rent Details</a>
        </li>
        <li>
          <a href="/why-us" className="hover:text-red-600 transition">Why Choose Us</a>
        </li>
        <li>
          <a href="/register" className="hover:text-red-600 transition">Register</a>
        </li>
      </ul>

      {/* Mobile Hamburger Button */}
      <div className="lg:hidden absolute top-6 right-6">
        <button
          onClick={toggleMenu}
          className="text-gray-800 focus:outline-none z-50 relative"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <XMarkIcon className="h-8 w-8" />
          ) : (
            <Bars3Icon className="h-8 w-8" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-0 left-0 w-full bg-white shadow-lg flex flex-col items-center py-8 space-y-6 text-gray-700 font-medium z-40">
          <a href="/" className="hover:text-red-600 transition" onClick={() => setIsOpen(false)}>
            Home
          </a>
          <a href="/rent-details" className="hover:text-red-600 transition" onClick={() => setIsOpen(false)}>
            Rent Details
          </a>
          <a href="/why-us" className="hover:text-red-600 transition" onClick={() => setIsOpen(false)}>
            Why Choose Us
          </a>
          <a href="/register" className="hover:text-red-600 transition" onClick={() => setIsOpen(false)}>
            Register
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navigation;

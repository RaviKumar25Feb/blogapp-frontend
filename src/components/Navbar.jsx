import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to={"/"} className="text-2xl font-bold text-blue-600 cursor-pointer">
            BlogApp
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-4 py-2 text-gray-700 hover:text-blue-600 transition">
              Home
            </button>

            <button className="px-4 py-2 text-gray-700 hover:text-blue-600 transition">
              Services
            </button>

            <button className="px-4 py-2 text-gray-700 hover:text-blue-600 transition">
              Contact
            </button>

            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-3">
              <button className="text-left px-2 py-2 hover:bg-gray-100 rounded">
                Home
              </button>

              <button className="text-left px-2 py-2 hover:bg-gray-100 rounded">
                Services
              </button>

              <button className="text-left px-2 py-2 hover:bg-gray-100 rounded">
                Contact
              </button>

              <button className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                Login
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

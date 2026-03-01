import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "/Jamblack_s_logo-removebg-preview.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-white px-6 md:px-12 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
      
      {/* Left Side - Logo + Name */}
      <div className="flex items-center gap-3">
        <img
          src={logo}
          alt="Jamblack's Tasty Munch Logo"
          className="h-10 w-10 object-contain"
        />
        <h1 className="text-lg md:text-xl font-bold text-gold tracking-wide">
          Jamblack's Tasty Munch
        </h1>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8 text-base font-medium">
        <Link
          to="/"
          className="hover:text-gold transition duration-300"
        >
          Home
        </Link>
        <Link
          to="/menu"
          className="hover:text-gold transition duration-300"
        >
          Menu
        </Link>
      </div>

      {/* Hamburger Icon (Mobile) */}
      <div
        className="md:hidden cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="space-y-1">
          <span className="block w-6 h-0.5 bg-white"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-black text-white flex flex-col items-center gap-6 py-8 md:hidden shadow-xl">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="hover:text-gold transition duration-300 text-lg"
          >
            Home
          </Link>

          <Link
            to="/menu"
            onClick={() => setIsOpen(false)}
            className="hover:text-gold transition duration-300 text-lg"
          >
            Menu
          </Link>
        </div>
      )}
    </nav>
  );
}
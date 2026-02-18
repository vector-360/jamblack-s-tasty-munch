import { Link } from "react-router-dom"
import { useState } from "react"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-dark/95 backdrop-blur-md text-light px-6 md:px-12 py-5 border-b border-gray-800">

      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-wide">
          <span className="text-primary">Jamblack's</span> Tasty Munch
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 font-medium text-sm uppercase tracking-wider">
          <li>
            <a href="#home" className="hover:text-primary transition">
              Home
            </a>
          </li>
          <li>
            <Link to="/menu" className="hover:text-primary transition">
              Menu
            </Link>
          </li>
          <li>
            <a href="#contact" className="hover:text-primary transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Desktop WhatsApp Button */}
        <a
          href="https://wa.me/234XXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-block bg-primary text-dark px-5 py-2.5 rounded-lg font-semibold hover:opacity-90 transition shadow-lg"
        >
          Order via WhatsApp
        </a>

        {/* Hamburger (Mobile Only) */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-5 bg-dark border-t border-gray-800 pt-5 flex flex-col gap-6 text-center uppercase tracking-wider font-medium">

          <a
            href="#home"
            className="hover:text-primary transition"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>

          <Link
            to="/menu"
            className="hover:text-primary transition"
            onClick={() => setIsOpen(false)}
          >
            Menu
          </Link>

          <a
            href="#contact"
            className="hover:text-primary transition"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>

        </div>
      )}
    </nav>
  )
}

export default Navbar

import { FaInstagram, FaFacebookF, FaWhatsapp, FaTiktok } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white px-6 md:px-12 py-12 mt-20">
      
      <div className="grid md:grid-cols-3 gap-10">

        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-gold mb-4">
            Jamblack's Tasty Munch
          </h2>
          <p className="text-gray-400">
            Delicious meals, snacks, and catering services crafted with love.
          </p>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-lg font-semibold text-gold mb-4">
            Contact
          </h3>
          <p className="text-gray-400 mb-2">
            📍 Malete, Kwara State.
          </p>
          <p className="text-gray-400 mb-2">
            📞 +234 707 231 3368
          </p>
          <p className="text-gray-400">
            ✉️ jamblack@example.com
          </p>
        </div>

        {/* Social Section */}
        <div>
          <h3 className="text-lg font-semibold text-gold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-5 text-xl">
            
            {/* Tiktok */}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black p-3 rounded-full hover:bg-gold hover:text-black transition duration-300"
            >
              <FaTiktok />
            </a>

            {/* Facebook */}
            {/* <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black p-3 rounded-full hover:bg-gold hover:text-black transition duration-300"
            >
              <FaFacebookF />
            </a> */}

            {/* WhatsApp */}
            <a
              href="https://wa.me/2347072313368"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black p-3 rounded-full hover:bg-gold hover:text-black transition duration-300"
            >
              <FaWhatsapp />
            </a>

          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {currentYear} Jamblack's Tasty Munch. All rights reserved.
      </div>

    </footer>
  );
}
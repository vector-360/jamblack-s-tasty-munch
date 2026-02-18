import { FaWhatsapp } from "react-icons/fa"

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/2348012345678"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full text-2xl shadow-lg hover:scale-110 transition-transform duration-300 z-50 md:hidden"
    >
      <FaWhatsapp />
    </a>
  )
}

export default FloatingWhatsApp

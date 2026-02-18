function Footer() {
  return (
    <footer className="bg-dark text-light py-16 px-6 md:px-12 border-t border-gray-800">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        <div>
          <h4 className="text-2xl font-extrabold mb-4">
            <span className="text-primary">Jamblack's</span> Tasty Munch
          </h4>
          <p className="text-gray-400">
            Freshly prepared meals served with excellence.
          </p>
        </div>

        <div>
          <h5 className="font-bold mb-4 uppercase tracking-wider">
            Quick Links
          </h5>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#home" className="hover:text-primary transition">Home</a></li>
            <li><a href="#menu" className="hover:text-primary transition">Menu</a></li>
            <li><a href="#contact" className="hover:text-primary transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold mb-4 uppercase tracking-wider">
            Contact
          </h5>
          <p className="text-gray-400">Phone: +234 XXX XXX XXXX</p>
          <p className="text-gray-400">Location: Kwara State, Nigeria</p>
        </div>

      </div>

      <div className="mt-12 text-center text-gray-500 text-sm border-t border-gray-800 pt-6">
        © {new Date().getFullYear()} Jamblack's Tasty Munch. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer

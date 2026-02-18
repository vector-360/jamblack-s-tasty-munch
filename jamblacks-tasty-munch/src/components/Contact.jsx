function Contact() {
  return (
    <section id="contact" className="bg-light text-dark py-24 md:py-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">

        <h3 className="text-3xl md:text-4xl font-extrabold mb-12">
          Get In <span className="text-primary">Touch</span>
        </h3>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h4 className="text-xl font-bold mb-4">Call Us</h4>
            <p className="text-gray-600 mb-4">
              Speak directly with our team to place your order.
            </p>
            <button className="bg-primary text-dark px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Call Now
            </button>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h4 className="text-xl font-bold mb-4">WhatsApp</h4>
            <p className="text-gray-600 mb-4">
              Send us a message and we’ll respond quickly.
            </p>
            <button className="bg-primary text-dark px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Chat on WhatsApp
            </button>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h4 className="text-xl font-bold mb-4">Opening Hours</h4>
            <p className="text-gray-600">Mon – Sat: 9:00 AM – 9:00 PM</p>
            <p className="text-gray-600">Sunday: Closed</p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact

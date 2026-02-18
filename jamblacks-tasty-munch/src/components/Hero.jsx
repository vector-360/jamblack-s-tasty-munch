function Hero() {
  return (
    <section id="home" className="bg-dark text-light min-h-screen flex flex-col justify-center items-center text-center px-6">

      <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
        Fresh. Tasty. <span className="text-primary">Unforgettable.</span>
      </h2>

      <p className="max-w-2xl text-lg md:text-xl mb-10 text-gray-400">
        Premium meals crafted with passion and served with excellence.
        Taste the difference at Jamblack's Tasty Munch.
      </p>

      <div className="flex flex-col sm:flex-row gap-5">
        <a href="#menu" className="bg-primary text-dark px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg">
          Explore Menu
        </a>

        <a href="#contact" className="border border-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-dark transition">
          Contact Us
        </a>
      </div>

    </section>
  )
}

export default Hero

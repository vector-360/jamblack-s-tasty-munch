function About() {
  return (
    <section className="bg-light text-dark py-24 md:py-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h3 className="text-3xl md:text-4xl font-extrabold mb-6">
            About <span className="text-primary">Jamblack's</span>
          </h3>

          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            Jamblack's Tasty Munch is committed to delivering freshly prepared,
            high-quality meals that satisfy every craving.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Whether you're ordering for yourself or for an event,
            we guarantee taste, freshness, and excellent service.
          </p>
        </div>

        <div className="w-full h-80 bg-gray-300 rounded-xl shadow-lg"></div>

      </div>
    </section>
  )
}

export default About

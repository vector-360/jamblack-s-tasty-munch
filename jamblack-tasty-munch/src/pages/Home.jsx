import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-white">

      {/* HERO SECTION */}
      <section className="relative min-h-[80vh] flex items-center justify-center text-center px-6 overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
         style={{
         backgroundImage:"url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')",
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Gold Gradient Fade (very subtle luxury touch) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-gold mb-6 leading-tight">
             Premium Taste. Quality Service.
          </h1>

          <p className="text-lg md:text-xl text-gray-200">
           Restaurant • Pastisseries • Ice Cream • Catering
          </p>
        </div>

</section>

      {/* MENU PREVIEW SECTION */}
      <section className="py-20 px-6 md:px-12 bg-white">

        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gold mb-4">
            Featured Dishes
          </h2>
          <p className="text-gray-600">
            A taste of what we serve daily at Jamblack's Tasty Munch.
          </p>
        </div>

        {/* Preview Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {/* Card 1 */}
          <div className="bg-black rounded-2xl overflow-hidden shadow-xl border border-gold/30 hover:scale-105 transition duration-300">
            <img
              src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
              alt="Jollof Rice"
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="text-white font-semibold text-lg mb-2">
                Jollof Rice & Chicken
              </h3>
              <p className="text-gold font-bold mb-4">
                ₦2,700
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-black rounded-2xl overflow-hidden shadow-xl border border-gold/30 hover:scale-105 transition duration-300">
            <img
              src="https://images.unsplash.com/photo-1625944525903-bfa4a2d5a4a0"
              alt="Small Chops"
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="text-white font-semibold text-lg mb-2">
                Small Chops Pack
              </h3>
              <p className="text-gold font-bold mb-4">
                ₦3,000
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-black rounded-2xl overflow-hidden shadow-xl border border-gold/30 hover:scale-105 transition duration-300">
            <img
              src="https://images.unsplash.com/photo-1589712235279-978b15bb0f74"
              alt="Ice Cream"
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="text-white font-semibold text-lg mb-2">
                Signature Ice Cream
              </h3>
              <p className="text-gold font-bold mb-4">
                ₦1,000
              </p>
            </div>
          </div>

        </div>

        {/* Explore Button moved here */}
        <div className="text-center mt-16">
          <Link
            to="/menu"
            className="inline-block bg-gold text-black px-8 py-3 rounded-xl font-semibold hover:bg-black hover:text-white border border-gold transition duration-300"
          >
            Explore Full Menu
          </Link>
        </div>

      </section>

    </div>
  );
}
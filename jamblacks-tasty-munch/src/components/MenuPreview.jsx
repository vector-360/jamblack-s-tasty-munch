import { Link } from "react-router-dom"
function MenuCard({ title, price }) {
  return (
    <div className="bg-dark text-light rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-300">

      <div className="h-48 bg-gray-700 flex items-center justify-center">
        <span className="text-gray-400 text-sm">Image Placeholder</span>
      </div>

      <div className="p-6">
        <h4 className="text-xl font-bold mb-2">{title}</h4>
        <p className="text-primary font-semibold">{price}</p>
      </div>

    </div>
  )
}

function MenuPreview() {
  return (
    <section id="menu" className="bg-dark text-light py-24 md:py-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">

        <h3 className="text-3xl md:text-4xl font-extrabold mb-12">
          Our <span className="text-primary">Menu</span>
        </h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          <MenuCard title="Jollof Rice & Chicken" price="₦4,500" />
          <MenuCard title="Fried Rice Special" price="₦5,000" />
          <MenuCard title="Peppered Turkey" price="₦3,500" />
          <MenuCard title="Grilled Fish Platter" price="₦6,000" />
          <MenuCard title="Sharwama Deluxe" price="₦3,000" />
          <MenuCard title="Small Chops Package" price="₦8,000" />
        </div>

        <Link to="/menu" className="mt-12 inline-block bg-primary text-dark px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg">
          View Full Menu
        </Link>

      </div>
    </section>
  )
}

export default MenuPreview

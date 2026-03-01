import { menuData } from "../data/mockMenuData";

export default function Menu() {
  return (
    <div className="bg-white text-black min-h-screen px-6 md:px-12 py-16">
      
      <h1 className="text-4xl md:text-5xl font-bold text-gold text-center mb-16">
        Our Full Menu
      </h1>

      {menuData.map((category, index) => (
        <div key={index} className="mb-20">

          {/* Main Category */}
          <h2 className="text-3xl font-bold text-gold mb-10 border-b border-gold pb-3">
            {category.mainCategory}
          </h2>

          {category.subCategories.map((sub, subIndex) => (
            <div key={subIndex} className="mb-14">

              {/* Sub Category */}
              <h3 className="text-2xl font-semibold mb-8">
                {sub.name}
              </h3>

              {/* Cards Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {sub.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-black rounded-2xl overflow-hidden shadow-xl border border-gold/30 hover:border-gold hover:scale-105 transition duration-300"
                  >
                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-56 object-cover"
                    />

                    {/* Content */}
                    <div className="p-5">

                      {/* Dish Name */}
                      <h4 className="text-white font-semibold text-lg mb-3">
                        {item.name}
                      </h4>

                      {/* Price */}
                      <p className="text-gold font-bold mb-5">
                        {item.price
                          ? `₦${item.price.toLocaleString()}`
                          : "Contact for price"}
                      </p>

                      {/* Order Button */}
                      <a
                        href={`https://wa.me/2347072313368?text=Hello%20I%20want%20to%20order%20${encodeURIComponent(item.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-center bg-gold text-black py-2 rounded-xl font-semibold hover:bg-white transition duration-300"
                      >
                        Order Now
                      </a>

                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}

        </div>
      ))}

    </div>
  );
}
import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useCart } from "../context/CartContext";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const { cart, addToCart, increaseQty, decreaseQty } = useCart();

  useEffect(() => {
    const fetchMenu = async () => {
      const snapshot = await getDocs(collection(db, "menu"));

      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setMenu(items);
    };

    fetchMenu();
  }, []);

  const categories = ["Jamblack Kitchen", "Imole Patisserie"];

  return (
    <div className="bg-white min-h-screen px-6 py-16">

      {categories.map((category) => {
        const categoryItems = menu.filter(
          (item) => item.category === category
        );

        const grouped = categoryItems.reduce((acc, item) => {
          const key = item.subCategory || "Others";

          if (!acc[key]) acc[key] = [];
          acc[key].push(item);

          return acc;
        }, {});

        return (
          <div key={category} className="mb-16">

            <h1 className="text-3xl font-bold mb-10 border-b pb-4">
              {category}
            </h1>

            {Object.keys(grouped).map((sub) => (
              <div key={sub} className="mb-12">

                <h2 className="text-xl font-semibold text-yellow-600 mb-6">
                  {sub}
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                  {grouped[sub].map((dish) => {
                    const cartItem = cart.find(
                      (i) => i.id === dish.id
                    );

                    return (
                      <div
                        key={dish.id}
                        className="bg-black text-white rounded-2xl overflow-hidden shadow-lg"
                      >
                        <img
                          src={dish.imageUrl}
                          alt={dish.name}
                          className="w-full h-48 object-cover"
                        />

                        <div className="p-6">

                          <h3 className="text-lg font-semibold">
                            {dish.name}
                          </h3>

                          <p className="text-yellow-500 font-bold mt-2">
                            ₦{dish.price}
                          </p>

                          {cartItem ? (
                            <div className="flex items-center gap-3 mt-4">
                              <button
                                onClick={() => decreaseQty(dish.id)}
                                className="bg-gray-300 px-3 py-1 rounded text-black"
                              >
                                -
                              </button>

                              <span>{cartItem.quantity}</span>

                              <button
                                onClick={() => increaseQty(dish.id)}
                                className="bg-gray-300 px-3 py-1 rounded text-black"
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() =>
                                addToCart({
                                  id: dish.id,
                                  name: dish.name,
                                  price: dish.price,
                                })
                              }
                              className="mt-4 bg-yellow-500 text-black px-5 py-2 rounded-lg font-medium"
                            >
                              Add to Cart
                            </button>
                          )}

                        </div>
                      </div>
                    );
                  })}

                </div>

              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Menu() {
  const [menu, setMenu] = useState({});

  useEffect(() => {
    const fetchMenu = async () => {
      const snapshot = await getDocs(collection(db, "menu"));

      const groupedMenu = {};

      snapshot.forEach((doc) => {
        const item = doc.data();

        const { category, subcategory } = item;

        if (!groupedMenu[category]) {
          groupedMenu[category] = {};
        }

        if (!groupedMenu[category][subcategory]) {
          groupedMenu[category][subcategory] = [];
        }

        groupedMenu[category][subcategory].push({
          id: doc.id,
          ...item,
        });
      });

      setMenu(groupedMenu);
    };

    fetchMenu();
  }, []);

  return (
    <div className="bg-white min-h-screen px-6 py-16">

      <h1 className="text-4xl font-bold text-center text-gold mb-16">
        Our Full Menu
      </h1>

      {Object.keys(menu).map((category) => (
        <div key={category} className="mb-20">

          {/* CATEGORY TITLE */}
          <h2 className="text-3xl font-bold text-black mb-10 border-b pb-2">
            {category}
          </h2>

          {Object.keys(menu[category]).map((subcategory) => (
            <div key={subcategory} className="mb-12">

              {/* SUBCATEGORY TITLE */}
              <h3 className="text-xl font-semibold text-gold mb-6">
                {subcategory}
              </h3>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {menu[category][subcategory].map((item) => (
                  <div
                    key={item.id}
                    className="bg-black rounded-xl overflow-hidden shadow-lg border border-gold/30"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-52 object-cover"
                    />

                    <div className="p-5">
                      <h4 className="text-white text-lg font-semibold mb-2">
                        {item.name}
                      </h4>

                      <p className="text-gold font-bold mb-4">
                        ₦{item.price}
                      </p>

                      <a
                        href="https://wa.me/+2347072313368"
                        target="_blank"
                        className="inline-block bg-gold text-black px-4 py-2 rounded-lg font-medium hover:bg-white"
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
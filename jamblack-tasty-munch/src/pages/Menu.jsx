import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

export default function Menu() {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    const fetchMenu = async () => {
      const querySnapshot = await getDocs(collection(db, "menu"));
      const items = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMenuItems(items);
    };

    fetchMenu();
  }, []);

  return (
    <div className="bg-white text-black min-h-screen px-6 md:px-12 py-16">

      <h1 className="text-4xl font-bold text-gold text-center mb-12">
        Our Full Menu
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map(item => (
          <div
            key={item.id}
            className="bg-black rounded-2xl overflow-hidden shadow-xl border border-gold/30"
          >
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">
              <h4 className="text-white font-semibold text-lg mb-3">
                {item.name}
              </h4>

              <p className="text-gold font-bold mb-4">
                ₦{item.price.toLocaleString()}
              </p>

              <a
                href={`https://wa.me/2347072313368?text=Hello%20I%20want%20to%20order%20${encodeURIComponent(item.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-gold text-black py-2 rounded-xl font-semibold hover:bg-white transition"
              >
                Order Now
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
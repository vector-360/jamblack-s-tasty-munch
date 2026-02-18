import React from "react";
import { useState } from "react";

/* =========================
   DATA
========================= */

const foodItems = [
  {
    name: "Jollof Rice & Chicken",
    price: "₦3,500",
    description: "Smoky party jollof served with grilled chicken",
  },
  {
    name: "Fried Rice & Turkey",
    price: "₦4,000",
    description: "Well seasoned fried rice with juicy turkey",
  },
  {
    name: "Egusi & Pounded Yam",
    price: "₦3,800",
    description: "Rich egusi soup served with soft pounded yam",
  },
  {
    name: "Spaghetti Stir Fry",
    price: "₦3,000",
    description: "Spicy stir-fried spaghetti with veggies & chicken",
  },
];

const snackItems = [
  {
    name: "Small Chops Pack",
    price: "₦2,500",
    description: "Spring rolls, samosa, puff puff & more",
  },
  {
    name: "Meat Pie",
    price: "₦800",
    description: "Freshly baked Nigerian meat pie",
  },
  {
    name: "Chicken Pie",
    price: "₦1,000",
    description: "Flaky crust filled with creamy chicken filling",
  },
  {
    name: "Puff Puff (10pcs)",
    price: "₦1,500",
    description: "Soft, sweet, and fluffy puff puff",
  },
];

/* =========================
   REUSABLE COMPONENTS
========================= */

const MenuCard = ({ item }) => {
  const phoneNumber = "2349064987053"; // 🔥 Replace with real number

  const message = `Hello, I would like to order ${item.name} (${item.price}).`;
  const encodedMessage = encodeURIComponent(message);

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <div className="bg-dark text-light rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-300">
      
      {/* Image Placeholder */}
      <div className="h-48 bg-gray-700 flex items-center justify-center">
        <span className="text-gray-400 text-sm">Image Placeholder</span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{item.name}</h3>
        <p className="text-gray-300 mb-4">{item.description}</p>

        <div className="flex justify-between items-center">
          <span className="text-primary font-semibold">{item.price}</span>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="bg-primary text-dark px-4 py-2 rounded-lg font-medium hover:opacity-90 transition"
          >
            Order
          </a>
        </div>
      </div>
    </div>
  );
};


const MenuSection = ({ title, brand, logo, items }) => {
  return (
    <div className="mb-24">
      {/* Section Header */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold border-b-2 border-primary inline-block">
          {title}
        </h2>

        {/* Brand Info (Only if provided) */}
        {brand && (
          <div className="flex items-center gap-4 mt-4">
            
            {/* Logo Placeholder */}
            <div className="w-14 h-14 bg-gray-300 rounded-full flex items-center justify-center">
              {logo ? (
                <img
                  src={logo}
                  alt={brand}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <span className="text-xs text-gray-600">Logo</span>
              )}
            </div>

            <p className="text-gray-600 font-medium">
              By {brand}
            </p>
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {items.map((item, index) => (
          <MenuCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
};

/* =========================
   PAGE
========================= */

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const snackBrandName = "Jamblack Snacks";
  const snackLogo = "";

  return (
    <div className="bg-light text-dark pt-32 pb-24 px-6 md:px-20">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-10">
        Our Full Menu
      </h1>

      {/* FILTER BUTTONS */}
      <div className="flex justify-center gap-4 mb-16">
        {["all", "food", "snacks"].map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeCategory === category
                ? "bg-primary text-dark"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* FOOD SECTION */}
      {(activeCategory === "all" || activeCategory === "food") && (
        <MenuSection
          title="Food"
          items={foodItems}
        />
      )}

      {/* SNACK SECTION */}
      {(activeCategory === "all" || activeCategory === "snacks") && (
        <MenuSection
          title="Snacks"
          brand={snackBrandName}
          logo={snackLogo}
          items={snackItems}
        />
      )}
    </div>
  );
};

export default Menu;

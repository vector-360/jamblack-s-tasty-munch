import { useState } from "react";
import { db } from "../firebase/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function AddDish() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const CLOUD_NAME = "dq4f6k9jr";
  const UPLOAD_PRESET = "Jamblack-menu";

  const categories = {
    "Jamblack Kitchen": [
      "Jamblack's Small plate",
      "Jamblack's Big Plate",
      "Swallow on Point",
      "Protein",
      "Drinks & Sides",
      "Jamblack's Grills"
    ],
    "Imole Patisserie": [
      "Snack Section",
      "Ice Cream Section",
      "Fresh Fruit Drinks",
      "Yogurts & Parfait",
      "Cake Section",
      "Catering & Special Services",
    ],
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please upload an image");
      return;
    }

    try {
      setLoading(true);

      // Upload image to Cloudinary
      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", UPLOAD_PRESET);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      const imageUrl = data.secure_url;

      // Save to Firestore
      await addDoc(collection(db, "menu"), {
        name,
        price: Number(price),
        category,
        subCategory,
        imageUrl,
        createdAt: serverTimestamp(),
      });

      setSuccess(true);
      setName("");
      setPrice("");
      setCategory("");
      setSubCategory("");
      setImage(null);

    } catch (error) {
      console.error(error);
      alert("Error adding dish");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-6 py-16">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-center mb-8">
          Admin - Add New Dish
        </h1>

        {success && (
          <p className="text-green-600 text-center mb-4">
            Dish added successfully!
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block mb-2 font-medium">Dish Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Price (₦)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Category</label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSubCategory("");
              }}
              required
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">Select Category</option>
              {Object.keys(categories).map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {category && (
            <div>
              <label className="block mb-2 font-medium">Sub Category</label>
              <select
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-2"
              >
                <option value="">Select Sub Category</option>
                {categories[category].map((sub) => (
                  <option key={sub}>{sub}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block mb-2 font-medium">Dish Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            {loading ? "Uploading..." : "Add Dish"}
          </button>

        </form>
      </div>
    </div>
  );
}
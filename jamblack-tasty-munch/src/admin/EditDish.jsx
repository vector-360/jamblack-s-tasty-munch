import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";
import { useParams, useNavigate } from "react-router-dom";

export default function EditDish() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const CLOUD_NAME = "dq4f6k9jr";
  const UPLOAD_PRESET = "Jamblack-menu";

  useEffect(() => {
    const fetchDish = async () => {
      const docRef = doc(db, "menu", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setName(data.name);
        setPrice(data.price);
        setImageUrl(data.imageUrl);
      }
    };

    fetchDish();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      let updatedImageUrl = imageUrl;

      // If new image selected → upload to Cloudinary
      if (newImage) {
        const formData = new FormData();
        formData.append("file", newImage);
        formData.append("upload_preset", UPLOAD_PRESET);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await response.json();
        updatedImageUrl = data.secure_url;
      }

      await updateDoc(doc(db, "menu", id), {
        name,
        price: Number(price),
        imageUrl: updatedImageUrl,
      });

      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      alert("Error updating dish");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-6 py-16">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-center mb-8">
          Edit Dish
        </h1>

        <form onSubmit={handleUpdate} className="space-y-6">

          {/* Name */}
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

          {/* Price */}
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

          {/* Current Image Preview */}
          {imageUrl && (
            <div>
              <label className="block mb-2 font-medium">
                Current Image
              </label>
              <img
                src={imageUrl}
                alt="Current"
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
            </div>
          )}

          {/* New Image Upload */}
          <div>
            <label className="block mb-2 font-medium">
              Change Image (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setNewImage(e.target.files[0])}
              className="w-full"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            {loading ? "Updating..." : "Update Dish"}
          </button>

        </form>
      </div>
    </div>
  );
}
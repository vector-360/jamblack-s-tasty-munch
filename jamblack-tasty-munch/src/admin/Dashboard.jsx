import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [menuItems, setMenuItems] = useState([]);

  const fetchMenu = async () => {
    const querySnapshot = await getDocs(collection(db, "menu"));

    const items = querySnapshot.docs.map((docItem) => ({
      id: docItem.id,
      ...docItem.data(),
    }));

    setMenuItems(items);
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this dish?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "menu", id));
      fetchMenu();
      alert("Dish deleted successfully.");
    } catch (error) {
      console.error(error);
      alert("Failed to delete dish.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("jamblack_admin");
    localStorage.removeItem("jamblack_login_time");

    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">

          <h1 className="text-3xl font-bold">
            Admin Dashboard
          </h1>

          <div className="flex gap-3">

            <Link
              to="/jamblack-admin-portal"
              className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-lg transition"
            >
              + Add Dish
            </Link>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
            >
              Logout
            </button>

          </div>

        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border">

          <table className="w-full">

            <thead className="bg-black text-white">

              <tr>
                <th className="p-4 text-left">Image</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Category</th>
                <th className="p-4 text-left">Sub Category</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-center">Actions</th>
              </tr>

            </thead>

            <tbody>

              {menuItems.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-8 text-gray-500"
                  >
                    No menu items found.
                  </td>
                </tr>
              ) : (
                menuItems.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    </td>

                    <td className="p-4 font-medium">
                      {item.name}
                    </td>

                    <td className="p-4">
                      {item.category}
                    </td>

                    <td className="p-4">
                      {item.subCategory}
                    </td>

                    <td className="p-4 font-semibold text-green-700">
                      ₦{Number(item.price).toLocaleString()}
                    </td>

                    <td className="p-4">
                      <div className="flex justify-center gap-2">

                        <Link
                          to={`/edit-dish/${item.id}`}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Delete
                        </button>

                      </div>
                    </td>
                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}
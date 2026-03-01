import { useState } from "react";

export default function AdminAuth({ children }) {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(
    localStorage.getItem("jamblack_admin") === "true"
  );

  const handleLogin = (e) => {
    e.preventDefault();

    if (password === "jamblack123") {
      localStorage.setItem("jamblack_admin", "true");
      setAuthenticated(true);
    } else {
      alert("Incorrect password");
    }
  };

  if (authenticated) return children;

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-xl w-80"
      >
        <h2 className="text-xl font-bold mb-6 text-center">
          Admin Login
        </h2>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border px-4 py-2 rounded-lg mb-4"
        />

        <button className="w-full bg-black text-white py-2 rounded-lg">
          Login
        </button>
      </form>
    </div>
  );
}
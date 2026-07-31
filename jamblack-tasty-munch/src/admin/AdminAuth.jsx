import { useState, useEffect } from "react";

const PASSWORD = "DolapoLekan95@";
const SESSION_DURATION = 10 * 60 * 1000; // 10 Minutes

export default function AdminAuth({ children }) {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("jamblack_admin");
    const loginTime = localStorage.getItem("jamblack_login_time");

    if (isLoggedIn === "true" && loginTime) {
      const elapsed = Date.now() - Number(loginTime);

      if (elapsed < SESSION_DURATION) {
        setAuthenticated(true);
      } else {
        localStorage.removeItem("jamblack_admin");
        localStorage.removeItem("jamblack_login_time");
      }
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    if (password === PASSWORD) {
      localStorage.setItem("jamblack_admin", "true");
      localStorage.setItem("jamblack_login_time", Date.now());

      setAuthenticated(true);
    } else {
      alert("Incorrect Password");
    }
  };

  if (authenticated) {
    return children;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <form
        onSubmit={handleLogin}
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center mb-2">
          Admin Login
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Jamblack's Tasty Munch
        </p>

        <input
          type="password"
          placeholder="Enter Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded-lg px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-yellow-500"
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
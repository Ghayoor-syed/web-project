import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);

  const handleLogout = () => {
    logout();            // clear auth
    navigate("/login");  // redirect to login
  };

  return (
    <nav
      className={`sticky top-0 p-4 flex justify-between ${
        dark ? "bg-gray-900 text-white" : "bg-blue-600 text-white"
      }`}
    >
      <h1 className="font-bold text-xl">UniConnect</h1>

      <div className="space-x-3">
        <button
          onClick={() => setDark(!dark)}
          className="bg-black px-3 py-1 rounded"
        >
          {dark ? "Light" : "Dark"}
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

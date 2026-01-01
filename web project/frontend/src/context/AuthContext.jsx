// src/context/AuthContext.jsx
import { createContext, useState } from "react";
import axios from "axios";

// Named export
export const AuthContext = createContext();

// Default export
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // ✅ LOGIN FUNCTION
  const login = async (email, password) => {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    setUser(res.data.user);
    localStorage.setItem("token", res.data.token);

    return res.data;
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login }}>
      {children}
    </AuthContext.Provider>
  );
}

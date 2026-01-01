import axios from "axios";

const API_URL = "http://localhost:5000/api/auth"; // your backend URL

export const loginUser = async (email, password) => {
  try {
    const res = await axios.post(`${API_URL}/login`, { email, password });
    
    const { token, user } = res.data;

    // Save token and user info in localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return res.data; // { token, user }
  } catch (err) {
    throw err.response?.data || { message: "Server Error" };
  }
};

import axios from "axios";

const API_URL = "http://localhost:5000/api/assignments";

export const uploadAssignment = async (formData, token) => {
  const res = await axios.post(`${API_URL}`, formData, {
    headers: { 
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data"
    },
  });
  return res.data;
};

export const getAssignments = async (token) => {
  const res = await axios.get(`${API_URL}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

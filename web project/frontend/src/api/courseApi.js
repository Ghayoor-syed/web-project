import axios from "axios";

const API_URL = "http://localhost:5000/api/courses";

export const getCourses = async (token) => {
  const res = await axios.get(`${API_URL}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const addCourse = async (courseData, token) => {
  const res = await axios.post(`${API_URL}`, courseData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

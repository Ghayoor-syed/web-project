import axios from "axios";

const API_URL = "http://localhost:5000/api/attendance";

export const markAttendance = async (attendanceData, token) => {
  const res = await axios.post(`${API_URL}`, attendanceData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getAttendance = async (token) => {
  const res = await axios.get(`${API_URL}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

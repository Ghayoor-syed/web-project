import axios from "axios";

const API_URL = "http://localhost:5000/api/admin"; // Change to your backend URL

// ================= TEACHERS =================
export const getTeachers = async () => {
  const res = await axios.get(`${API_URL}/teachers`);
  return res.data;
};

// ================= STUDENTS =================
export const getStudents = async () => {
  const res = await axios.get(`${API_URL}/students`);
  return res.data;
};

// ================= UPDATE USER STATUS =================
export const updateUserStatus = async (role, id) => {
  const res = await axios.post(`${API_URL}/${role}s/${id}/toggleStatus`);
  return res.data;
};

// ================= TIMETABLE =================
export const getTimetable = async () => {
  const res = await axios.get(`${API_URL}/timetable`);
  return res.data;
};

export const addTimetableEntry = async (cls, entry) => {
  const res = await axios.post(`${API_URL}/timetable/${cls}/add`, entry);
  return res.data;
};

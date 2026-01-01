import axios from "axios";

// Base URL for student API
const BASE_URL = "http://localhost:5000/api";

// Helper to get token from localStorage
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// ================= PROFILE =================
export const getStudentProfile = async () => {
  const res = await axios.get(`${BASE_URL}/student/profile`, {
    headers: getAuthHeaders(),
  });
  return res.data;
};

// ================= COURSES =================
// Note the correct route matches backend: /api/courses/student/my
export const getStudentCourses = async () => {
  const res = await axios.get(`${BASE_URL}/courses/student/my`, {
    headers: getAuthHeaders(),
  });
  return res.data;
};

// ================= ATTENDANCE =================
export const getAttendance = async () => {
  const res = await axios.get(`${BASE_URL}/student/attendance`, {
    headers: getAuthHeaders(),
  });
  return res.data;
};

// ================= MARKS =================
export const getMarks = async () => {
  const res = await axios.get(`${BASE_URL}/student/marks`, {
    headers: getAuthHeaders(),
  });
  return res.data;
};

// ================= TIMETABLE =================
export const getTimetable = async () => {
  const res = await axios.get(`${BASE_URL}/student/timetable`, {
    headers: getAuthHeaders(),
  });
  return res.data;
};

// ================= FILE UPLOAD =================
export const submitFile = async (courseId, type, index, file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.post(
    `${BASE_URL}/student/courses/${courseId}/${type}/${index}/submit`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        ...getAuthHeaders(),
      },
    }
  );
  return res.data;
};

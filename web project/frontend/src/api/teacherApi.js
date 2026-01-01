import axios from "axios";

const API_URL = "http://localhost:5000/api/teacher"; // Change to your backend URL

// ================= TEACHER PROFILE =================
export const getTeacherProfile = async () => {
  const res = await axios.get(`${API_URL}/profile`);
  return res.data;
};

// ================= CLASSES =================
export const getClasses = async () => {
  const res = await axios.get(`${API_URL}/classes`);
  return res.data;
};

// ================= STUDENTS =================
export const getStudents = async (cls) => {
  const res = await axios.get(`${API_URL}/classes/${cls}/students`);
  return res.data;
};

// ================= ATTENDANCE =================
export const submitAttendance = async (cls, rollNo, data) => {
  const res = await axios.post(`${API_URL}/classes/${cls}/students/${rollNo}/attendance`, data);
  return res.data;
};

// ================= MARKS =================
export const submitMarks = async (cls, rollNo, data) => {
  const res = await axios.post(`${API_URL}/classes/${cls}/students/${rollNo}/marks`, data);
  return res.data;
};

// ================= TASKS =================
export const createTask = async (cls, taskData) => {
  const res = await axios.post(`${API_URL}/classes/${cls}/tasks`, taskData);
  return res.data;
};

export const getStudentWork = async (cls) => {
  const res = await axios.get(`${API_URL}/classes/${cls}/work`);
  return res.data;
};

export const gradeStudentWork = async (cls, rollNo, index, obtained) => {
  const res = await axios.post(`${API_URL}/classes/${cls}/students/${rollNo}/grade`, {
    index,
    obtained,
  });
  return res.data;
};

// ================= TIMETABLE =================
export const getTimetable = async (cls) => {
  const res = await axios.get(`${API_URL}/classes/${cls}/timetable`);
  return res.data;
};

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import {
  getTeacherProfile,
  getClasses,
  getStudents,
  submitAttendance,
  submitMarks,
  createTask,
  getStudentWork,
  gradeStudentWork,
  getTimetable,
} from "../api/teacherApi";

export default function TeacherDashboard() {
  const [activeSection, setActiveSection] = useState(""); 
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [teacherProfile, setTeacherProfile] = useState({});
  const [classes, setClasses] = useState({});
  const [students, setStudents] = useState([]);
  const [studentWork, setStudentWork] = useState([]);
  const [timetable, setTimetable] = useState({});

  const [attendanceData, setAttendanceData] = useState({ subject: "", status: "Present" });
  const [marksData, setMarksData] = useState({ subject: "", marks: "" });
  const [taskData, setTaskData] = useState({ title: "", subject: "", dueDate: "", type: "Assignment" });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const profile = await getTeacherProfile();
      const classData = await getClasses();
      setTeacherProfile(profile);
      setClasses(classData);

      if (selectedClass) {
        const studentData = await getStudents(selectedClass);
        setStudents(studentData);
        const workData = await getStudentWork(selectedClass);
        setStudentWork(workData);
        const timetableData = await getTimetable(selectedClass);
        setTimetable(prev => ({ ...prev, [selectedClass]: timetableData }));
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to fetch data");
    } finally { setLoading(false); }
  };

  const handleClassSelect = async (cls) => {
    setSelectedClass(cls);
    setSelectedStudent(null);
    setActiveSection("");
    try {
      const studentData = await getStudents(cls);
      setStudents(studentData);
      const workData = await getStudentWork(cls);
      setStudentWork(workData);
      const timetableData = await getTimetable(cls);
      setTimetable(prev => ({ ...prev, [cls]: timetableData }));
    } catch (err) {
      console.error(err);
      setError("Failed to fetch class data");
    }
  };

  const handleAttendanceSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitAttendance(selectedClass, selectedStudent.rollNo, attendanceData);
      setSuccessMsg("✅ Attendance submitted!");
      setTimeout(() => setSuccessMsg(""), 2000);
      setAttendanceData({ subject: "", status: "Present" });
    } catch (err) {
      console.error(err);
      setError("Failed to submit attendance");
    }
  };

  const handleMarksSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitMarks(selectedClass, selectedStudent.rollNo, marksData);
      setSuccessMsg("✅ Marks submitted!");
      setTimeout(() => setSuccessMsg(""), 2000);
      setMarksData({ subject: "", marks: "" });
    } catch (err) {
      console.error(err);
      setError("Failed to submit marks");
    }
  };

  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTask(selectedClass, taskData);
      setSuccessMsg("✅ Task created!");
      setTimeout(() => setSuccessMsg(""), 2000);
      setTaskData({ title: "", subject: "", dueDate: "", type: "Assignment" });
    } catch (err) {
      console.error(err);
      setError("Failed to create task");
    }
  };

  const handleGrade = async (rollNo, index, obtained) => {
    try {
      await gradeStudentWork(selectedClass, rollNo, index, obtained);
      setStudentWork(prev => prev.map(s => {
        if (s.rollNo === rollNo) {
          const updatedItems = [...s.items];
          updatedItems[index] = { ...updatedItems[index], marks: { ...updatedItems[index].marks, obtained }, gradedBy: teacherProfile.name };
          return { ...s, items: updatedItems };
        }
        return s;
      }));
      setSuccessMsg("✅ Marks uploaded successfully!");
      setTimeout(() => setSuccessMsg(""), 2000);
    } catch (err) {
      console.error(err);
      setError("Failed to upload marks");
    }
  };

  // ================= RENDER HELPERS =================
  const renderClasses = () => (
    <div>
      <h3 className="font-semibold mb-2">Classes</h3>
      {Object.keys(classes).map((cls) => (
        <button
          key={cls}
          onClick={() => handleClassSelect(cls)}
          className={`w-full mb-2 py-2 rounded ${selectedClass === cls ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-blue-100"}`}
        >
          {cls}
        </button>
      ))}
    </div>
  );

  const renderStudents = () =>
    selectedClass && (
      <div>
        <h3 className="font-semibold mb-2">Students</h3>
        {students.map((s) => (
          <button
            key={s.rollNo}
            onClick={() => setSelectedStudent(s)}
            className={`w-full mb-2 py-2 rounded ${selectedStudent?.rollNo === s.rollNo ? "bg-green-600 text-white" : "bg-gray-100 hover:bg-green-100"}`}
          >
            {s.name} ({s.rollNo})
          </button>
        ))}
      </div>
    );

  // Render forms for Attendance, Marks, Tasks, Grading, Timetable
  // (Same as your original code)

  return (
    <>
      <Navbar />
      {loading && <p className="text-blue-600 text-center mt-3">Loading...</p>}
      {error && <p className="text-red-600 text-center mt-3">{error}</p>}
      <div className="flex p-6 space-x-6">
        <div className="w-1/4 bg-white p-6 rounded-lg shadow space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-bold">{teacherProfile.name}</h2>
            <p className="text-gray-600">{teacherProfile.email}</p>
            <p className="text-gray-600">Subject: {teacherProfile.subject}</p>
          </div>
          {renderClasses()}
          {renderStudents()}
        </div>

        <div className="flex-1">
          {selectedStudent ? (
            <>
              <h2 className="text-2xl font-bold mb-4">{selectedStudent.name} — {selectedClass}</h2>
              <div className="mb-6 grid grid-cols-2 md:grid-cols-5 gap-3">
                {["attendance", "marks", "tasks", "grading", "timetable"].map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveSection(key)}
                    className="py-2 px-4 rounded-lg font-semibold text-white transition transform duration-200 bg-blue-600 hover:bg-blue-700 shadow-md"
                  >
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </button>
                ))}
              </div>
              {/* Render the forms */}
            </>
          ) : (
            <div className="text-center text-gray-500 py-20">
              Select a class and student to manage dashboard.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

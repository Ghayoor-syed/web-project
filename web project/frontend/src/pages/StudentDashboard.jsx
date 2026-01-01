import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import {
  getStudentProfile,
  getStudentCourses,
  getAttendance,
  getMarks,
  getTimetable,
  submitFile,
} from "../api/studentApi"; // Axios API calls

export default function StudentDashboard() {
  const [activeSection, setActiveSection] = useState("");
  const [activeCourse, setActiveCourse] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [studentProfile, setStudentProfile] = useState({});
  const [courses, setCourses] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [subjectMarks, setSubjectMarks] = useState([]);
  const [timetable, setTimetable] = useState([]);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const profile = await getStudentProfile();
      const courseData = await getStudentCourses();
      const attendanceData = await getAttendance();
      const marksData = await getMarks();
      const timetableData = await getTimetable();

      setStudentProfile(profile);
      setCourses(courseData);
      setAttendance(attendanceData);
      setSubjectMarks(marksData);
      setTimetable(timetableData);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FILE UPLOAD ================= */
  const handleUpload = async (type, index, file) => {
    if (!activeCourse) return;
    try {
      setLoading(true);
      const updatedFile = await submitFile(activeCourse._id, type, index, file);
      const updatedCourses = [...courses];
      const courseIndex = updatedCourses.findIndex(c => c._id === activeCourse._id);
      updatedCourses[courseIndex][type][index].file = updatedFile.fileName;
      setCourses(updatedCourses);
      setActiveCourse(updatedCourses[courseIndex]);
      setSuccessMsg("✅ Uploaded successfully!");
      setTimeout(() => setSuccessMsg(""), 2000);
    } catch (err) {
      console.error(err);
      setError("Failed to upload file");
    } finally {
      setLoading(false);
    }
  };

  /* ================= CALCULATE GRADE ================= */
  const average =
    subjectMarks.length > 0
      ? subjectMarks.reduce((a, b) => a + b.marks, 0) / subjectMarks.length
      : 0;
  const semesterGrade =
    average >= 85 ? "A" : average >= 75 ? "B" : average >= 65 ? "C" : "D";

  return (
    <>
      <Navbar />

      {loading && <p className="text-blue-600 text-center mt-3">Loading...</p>}
      {error && <p className="text-red-600 text-center mt-3">{error}</p>}

      {/* ================= DASHBOARD BUTTONS ================= */}
      <div className="p-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {[
          ["profile", "My Profile"],
          ["courses", "My Courses"],
          ["attendance", "Attendance"],
          ["marks", "Marks"],
          ["semester", "Semester Grade"],
          ["timetable", "Timetable"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => {
              setActiveSection(key);
              setActiveCourse(null);
            }}
            className="p-4 bg-white rounded-xl shadow hover:bg-blue-100"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="p-6">
        {/* ================= PROFILE ================= */}
        {activeSection === "profile" && (
          <Card title="Student Profile">
            <p><b>Name:</b> {studentProfile.name}</p>
            <p><b>Father Name:</b> {studentProfile.fatherName}</p>
            <p><b>Roll No:</b> {studentProfile.rollNo}</p>
            <p><b>Email:</b> {studentProfile.email}</p>
            <p><b>Semester:</b> {studentProfile.semester}</p>
          </Card>
        )}

        {/* ================= COURSES ================= */}
        {activeSection === "courses" && (
          <Card title="My Courses">
            {!activeCourse ? (
              courses.map((c) => (
                <div
                  key={c._id}
                  onClick={() => setActiveCourse(c)}
                  className="p-3 border rounded mb-3 cursor-pointer hover:bg-blue-100"
                >
                  📘 {c.name}
                </div>
              ))
            ) : (
              <>
                <button
                  onClick={() => setActiveCourse(null)}
                  className="text-blue-600 underline mb-4"
                >
                  ← Back
                </button>

                <h3 className="text-xl font-bold mb-3 text-blue-600">
                  {activeCourse.name}
                </h3>

                {successMsg && (
                  <div className="bg-green-100 text-green-700 p-2 rounded mb-3">
                    {successMsg}
                  </div>
                )}

                <CourseSection
                  title="Assignments"
                  items={activeCourse.assignments}
                  type="assignments"
                  onUpload={handleUpload}
                />

                <CourseSection
                  title="Quizzes"
                  items={activeCourse.quizzes}
                  type="quizzes"
                  onUpload={handleUpload}
                />
              </>
            )}
          </Card>
        )}

        {/* ================= ATTENDANCE ================= */}
        {activeSection === "attendance" && (
          <Card title="Attendance">
            {attendance.length === 0 && <p>No attendance data</p>}
            {attendance.map((a, i) => (
              <p key={i}>
                {a.subject}: <b>{a.percent}%</b>
              </p>
            ))}
          </Card>
        )}

        {/* ================= MARKS ================= */}
        {activeSection === "marks" && (
          <Card title="Marks">
            {subjectMarks.length === 0 && <p>No marks data</p>}
            {subjectMarks.map((m, i) => (
              <p key={i}>
                {m.subject}: <b>{m.marks}</b>
              </p>
            ))}
          </Card>
        )}

        {/* ================= SEMESTER GRADE ================= */}
        {activeSection === "semester" && (
          <Card title="Semester Result">
            <p><b>Average:</b> {average.toFixed(2)}</p>
            <p className="text-xl font-bold text-blue-600">
              Grade: {semesterGrade}
            </p>
          </Card>
        )}

        {/* ================= TIMETABLE ================= */}
        {activeSection === "timetable" && (
          <Card title="Timetable">
            {timetable.length === 0 && <p>No timetable data</p>}
            {timetable.map((t, i) => (
              <p key={i}>
                {t.day} — {t.subject} ({t.time})
              </p>
            ))}
          </Card>
        )}
      </div>
    </>
  );
}

/* ================= COURSE SECTION ================= */
function CourseSection({ title, items, type, onUpload }) {
  return (
    <div className="mb-6">
      <h4 className="font-semibold mb-2">{title}</h4>

      {items.length === 0 && <p className="text-gray-500">No data</p>}

      {items.map((item, i) => (
        <div key={i} className="border rounded p-3 mb-3">
          <p className="font-semibold">{item.title}</p>
          <p>Status: {item.file ? "Submitted" : "Pending"}</p>
          <p>Graded: {item.gradedBy}</p>
          <p>
            Marks: {item.marks.obtained}/{item.marks.total}
          </p>

          {item.file && <p className="text-blue-600">File: {item.file}</p>}

          <input
            type="file"
            className="mt-2"
            onChange={(e) => onUpload(type, i, e.target.files[0])}
          />
        </div>
      ))}
    </div>
  );
}

/* ================= CARD ================= */
function Card({ title, children }) {
  return (
    <div className="bg-white shadow rounded-xl p-6 max-w-3xl mx-auto mb-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">{title}</h2>
      {children}
    </div>
  );
}

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import {
  getTeachers,
  getStudents,
  updateUserStatus,
  getTimetable,
  addTimetableEntry,
} from "../api/adminApi";

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("");
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [timetable, setTimetable] = useState({});
  const [selectedClass, setSelectedClass] = useState("");
  const [newTimetableEntry, setNewTimetableEntry] = useState({
    day: "",
    subject: "",
    time: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [teacherData, studentData, timetableData] = await Promise.all([
        getTeachers(),
        getStudents(),
        getTimetable(),
      ]);
      setTeachers(teacherData);
      setStudents(studentData);
      setTimetable(timetableData);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (role, id) => {
    try {
      const updatedUser = await updateUserStatus(role, id);
      if (role === "teacher") {
        setTeachers((prev) =>
          prev.map((t) => (t._id === id ? updatedUser : t))
        );
      } else {
        setStudents((prev) =>
          prev.map((s) => (s._id === id ? updatedUser : s))
        );
      }
    } catch (err) {
      console.error(err);
      setError("Failed to update status");
    }
  };

  const handleAddTimetable = async (e) => {
    e.preventDefault();
    if (!selectedClass) return alert("Select a class first!");
    try {
      const newEntry = await addTimetableEntry(selectedClass, newTimetableEntry);
      setTimetable((prev) => ({
        ...prev,
        [selectedClass]: [...(prev[selectedClass] || []), newEntry],
      }));
      setNewTimetableEntry({ day: "", subject: "", time: "" });
    } catch (err) {
      console.error(err);
      setError("Failed to add timetable entry");
    }
  };

  return (
    <>
      <Navbar />

      {/* BUTTON GRID */}
      <div className="p-6 grid md:grid-cols-4 gap-4">
        <button onClick={() => setActiveSection("teachers")} className="btn bg-blue-600 text-white">
          Manage Teachers
        </button>
        <button onClick={() => setActiveSection("students")} className="btn bg-green-600 text-white">
          Manage Students
        </button>
        <button onClick={() => setActiveSection("access")} className="btn bg-gray-600 text-white">
          Block / Allow Access
        </button>
        <button onClick={() => setActiveSection("timetable")} className="btn bg-orange-600 text-white">
          Upload Timetable
        </button>
      </div>

      {/* DETAILS SECTION */}
      <div className="p-6 space-y-6">
        {error && <p className="text-red-600">{error}</p>}
        {loading && <p className="text-blue-600">Loading...</p>}

        {/* TEACHERS TABLE */}
        {activeSection === "teachers" && (
          <div className="card">
            <h2 className="text-xl font-bold mb-3">Teachers</h2>
            <table className="w-full text-center border">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher) => (
                  <tr key={teacher._id} className="border-t">
                    <td className="p-2">{teacher.name}</td>
                    <td className="p-2">{teacher.email}</td>
                    <td className="p-2">{teacher.status}</td>
                    <td className="p-2">
                      <button
                        className="btn bg-blue-500 text-white"
                        onClick={() => toggleStatus("teacher", teacher._id)}
                      >
                        {teacher.status === "Allowed" ? "Deny" : "Allow"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* STUDENTS TABLE */}
        {activeSection === "students" && (
          <div className="card">
            <h2 className="text-xl font-bold mb-3">Students</h2>
            <table className="w-full text-center border">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id} className="border-t">
                    <td className="p-2">{student.name}</td>
                    <td className="p-2">{student.email}</td>
                    <td className="p-2">{student.status}</td>
                    <td className="p-2">
                      <button
                        className="btn bg-green-500 text-white"
                        onClick={() => toggleStatus("student", student._id)}
                      >
                        {student.status === "Allowed" ? "Deny" : "Allow"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TIMETABLE */}
        {activeSection === "timetable" && (
          <div className="card space-y-6">
            <h2 className="text-xl font-bold mb-3">Upload Timetable</h2>

            <div>
              <label className="font-semibold mr-2">Select Class:</label>
              <select
                className="border p-2 rounded"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                <option value="">--Select--</option>
                {Object.keys(timetable).map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            {selectedClass && (
              <form onSubmit={handleAddTimetable} className="space-y-3 bg-gray-50 p-4 rounded">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Day"
                    className="border p-2 rounded flex-1"
                    value={newTimetableEntry.day}
                    onChange={(e) =>
                      setNewTimetableEntry({ ...newTimetableEntry, day: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Subject"
                    className="border p-2 rounded flex-1"
                    value={newTimetableEntry.subject}
                    onChange={(e) =>
                      setNewTimetableEntry({ ...newTimetableEntry, subject: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Time (e.g., 9:00-10:30)"
                    className="border p-2 rounded flex-1"
                    value={newTimetableEntry.time}
                    onChange={(e) =>
                      setNewTimetableEntry({ ...newTimetableEntry, time: e.target.value })
                    }
                  />
                </div>
                <button type="submit" className="btn bg-orange-600 hover:bg-orange-700 text-white w-full">
                  Add Timetable Entry
                </button>
              </form>
            )}

            {selectedClass && timetable[selectedClass]?.length > 0 && (
              <table className="w-full text-center border mt-4">
                <thead className="bg-orange-600 text-white">
                  <tr>
                    <th className="p-2">Day</th>
                    <th className="p-2">Subject</th>
                    <th className="p-2">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {timetable[selectedClass].map((entry, index) => (
                    <tr key={index} className="border-t">
                      <td className="p-2">{entry.day}</td>
                      <td className="p-2">{entry.subject}</td>
                      <td className="p-2">{entry.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </>
  );
}

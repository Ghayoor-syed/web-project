// attendanceController.js
import Attendance from "../models/Attendance.js";
import Course from "../models/Course.js";

/* =========================================
   TEACHER: Mark Attendance
========================================= */
export const markAttendance = async (req, res) => {
  try {
    const { studentId, courseId, status } = req.body;

    // Validation
    if (!studentId || !courseId || !status) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // Prevent duplicate attendance for same day
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const alreadyMarked = await Attendance.findOne({
      student: studentId,
      course: courseId,
      date: today,
    });

    if (alreadyMarked) {
      return res.status(400).json({
        success: false,
        message: "Attendance already marked for today",
      });
    }

    const attendance = await Attendance.create({
      student: studentId,
      course: courseId,
      status, // Present | Absent
      date: today,
      markedBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to mark attendance",
      error: error.message,
    });
  }
};

/* =========================================
   STUDENT: View My Attendance + Percentage
========================================= */
export const getStudentAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({
      student: req.user._id,
    }).populate("course", "title");

    const summary = {};

    records.forEach((rec) => {
      const courseId = rec.course._id.toString();

      if (!summary[courseId]) {
        summary[courseId] = {
          course: rec.course.title,
          total: 0,
          present: 0,
          percentage: 0,
        };
      }

      summary[courseId].total += 1;
      if (rec.status === "Present") summary[courseId].present += 1;
    });

    Object.keys(summary).forEach((key) => {
      summary[key].percentage = (
        (summary[key].present / summary[key].total) *
        100
      ).toFixed(2);
    });

    res.json({
      success: true,
      attendance: records,
      summary: Object.values(summary),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch attendance",
      error: error.message,
    });
  }
};

/* =========================================
   TEACHER: View Course Attendance
========================================= */
export const getCourseAttendance = async (req, res) => {
  try {
    const { courseId } = req.params;

    const attendance = await Attendance.find({ course: courseId })
      .populate("student", "name rollNo")
      .sort({ date: -1 });

    res.json({
      success: true,
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch course attendance",
      error: error.message,
    });
  }
};

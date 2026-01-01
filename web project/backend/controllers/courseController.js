import Course from "../models/Course.js";
import User from "../models/User.js";

/* =========================================
   ADMIN: Create Course
========================================= */
export const createCourse = async (req, res) => {
  try {
    const { title, code, teacherId, semester, className } = req.body;

    if (!title || !code || !teacherId || !semester || !className) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const teacher = await User.findById(teacherId);
    if (!teacher || teacher.role !== "teacher") {
      return res.status(400).json({
        success: false,
        message: "Invalid teacher",
      });
    }

    const course = await Course.create({
      title,
      code,
      teacher: teacherId,
      semester,
      className,
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Course creation failed",
      error: error.message,
    });
  }
};

/* =========================================
   ADMIN: Enroll Student to Course
   (exported as enrollStudent to match routes)
========================================= */
export const enrollStudent = async (req, res) => {
  try {
    const { courseId, studentId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const student = await User.findById(studentId);
    if (!student || student.role !== "student") {
      return res.status(400).json({
        success: false,
        message: "Invalid student",
      });
    }

    if (course.students.includes(studentId)) {
      return res.status(400).json({
        success: false,
        message: "Student already enrolled",
      });
    }

    course.students.push(studentId);
    await course.save();

    res.json({
      success: true,
      message: "Student enrolled successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to enroll student",
      error: error.message,
    });
  }
};

/* =========================================
   TEACHER: View My Courses
========================================= */
export const getTeacherCourses = async (req, res) => {
  try {
    const courses = await Course.find({ teacher: req.user._id })
      .populate("students", "name rollNo")
      .sort({ createdAt: -1 });

    res.json({ success: true, courses });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch courses", error: error.message });
  }
};

/* =========================================
   STUDENT: View My Courses
========================================= */
export const getStudentCourses = async (req, res) => {
  try {
    const courses = await Course.find({ students: req.user._id })
      .populate("teacher", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, courses });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch courses", error: error.message });
  }
};

/* =========================================
   ADMIN: Get All Courses
========================================= */
export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("teacher", "name email")
      .populate("students", "name rollNo");

    res.json({ success: true, courses });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch all courses", error: error.message });
  }
};

/* =========================================
   ADMIN: Get Course by ID
========================================= */
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("teacher", "name email")
      .populate("students", "name rollNo");

    if (!course) return res.status(404).json({ success: false, message: "Course not found" });

    res.json({ success: true, course });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch course", error: error.message });
  }
};

/* =========================================
   ADMIN: Update Course
========================================= */
export const updateCourse = async (req, res) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate("teacher", "name email")
      .populate("students", "name rollNo");

    if (!updatedCourse) return res.status(404).json({ success: false, message: "Course not found" });

    res.json({ success: true, message: "Course updated successfully", course: updatedCourse });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update course", error: error.message });
  }
};

/* =========================================
   ADMIN: Delete Course
========================================= */
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) return res.status(404).json({ success: false, message: "Course not found" });

    res.json({ success: true, message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to delete course", error: error.message });
  }
};

/* =========================================
   ADMIN: Add Timetable Entry
========================================= */
export const addTimetable = async (req, res) => {
  try {
    const { courseId, day, time } = req.body;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ success: false, message: "Course not found" });

    if (!course.timetable) course.timetable = [];
    course.timetable.push({ day, time });
    await course.save();

    res.json({ success: true, message: "Timetable updated", timetable: course.timetable });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update timetable", error: error.message });
  }
};

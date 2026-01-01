import express from "express";
import {
  createCourse,
  getAllCourses,
  getCourseById,
  enrollStudent,
  getTeacherCourses,
  getStudentCourses,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ===============================
   COURSE ROUTES
================================ */

/**
 * @route   POST /api/courses
 * @desc    Create new course
 * @access  Admin
 */
router.post("/", protect, authorizeRoles("admin"), createCourse);

/**
 * @route   GET /api/courses
 * @desc    Get all courses
 * @access  Admin
 */
router.get("/", protect, authorizeRoles("admin"), getAllCourses);

/**
 * @route   GET /api/courses/:id
 * @desc    Get course by ID
 * @access  Admin | Teacher
 */
router.get("/:id", protect, authorizeRoles("admin", "teacher"), getCourseById);

/**
 * @route   PUT /api/courses/enroll
 * @desc    Enroll student in a course
 * @access  Admin
 */
router.put("/enroll", protect, authorizeRoles("admin"), enrollStudent);

/**
 * @route   GET /api/courses/teacher/my
 * @desc    Get courses assigned to logged-in teacher
 * @access  Teacher
 */
router.get("/teacher/my", protect, authorizeRoles("teacher"), getTeacherCourses);

/**
 * @route   GET /api/courses/student/my
 * @desc    Get courses enrolled by logged-in student
 * @access  Student
 */
router.get("/student/my", protect, authorizeRoles("student"), getStudentCourses);

/**
 * @route   PUT /api/courses/:id
 * @desc    Update course
 * @access  Admin
 */
router.put("/:id", protect, authorizeRoles("admin"), updateCourse);

/**
 * @route   DELETE /api/courses/:id
 * @desc    Delete course
 * @access  Admin
 */
router.delete("/:id", protect, authorizeRoles("admin"), deleteCourse);

export default router;

import express from "express";
import {
  markAttendance,
  getStudentAttendance,
  getCourseAttendance,
} from "../controllers/attendanceController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ===============================
   ROUTES
================================ */

/**
 * @route   POST /api/attendance/mark
 * @desc    Teacher marks attendance for a course
 * @access  Teacher
 */
router.post("/mark", protect, authorizeRoles("teacher"), markAttendance);

/**
 * @route   GET /api/attendance/student
 * @desc    Student views own attendance
 * @access  Student
 */
router.get("/student", protect, authorizeRoles("student"), getStudentAttendance);

/**
 * @route   GET /api/attendance/course/:courseId
 * @desc    Teacher views attendance of a course
 * @access  Teacher
 */
router.get(
  "/course/:courseId",
  protect,
  authorizeRoles("teacher"),
  getCourseAttendance
);

export default router;

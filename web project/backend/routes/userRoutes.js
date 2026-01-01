import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getTeachers,
  getStudents,
} from "../controllers/userController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ===============================
   USER ROUTES
================================ */

/**
 * @route   GET /api/users
 * @desc    Get all users
 * @access  Admin
 */
router.get("/", protect, authorizeRoles("admin"), getAllUsers);

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Admin
 */
router.get("/:id", protect, authorizeRoles("admin"), getUserById);

/**
 * @route   PUT /api/users/:id
 * @desc    Update user
 * @access  Admin
 */
router.put("/:id", protect, authorizeRoles("admin"), updateUser);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user
 * @access  Admin
 */
router.delete("/:id", protect, authorizeRoles("admin"), deleteUser);

/**
 * @route   GET /api/users/teachers
 * @desc    Get all teachers
 * @access  Admin
 */
router.get("/teachers", protect, authorizeRoles("admin"), getTeachers);

/**
 * @route   GET /api/users/students
 * @desc    Get all students
 * @access  Admin
 */
router.get("/students", protect, authorizeRoles("admin"), getStudents);

export default router;

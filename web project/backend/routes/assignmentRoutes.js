import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

import {
  uploadAssignment,
  updateAssignmentFile,
  gradeAssignment,
  getStudentAssignments,
  getTeacherAssignments,
  getAssignmentById,   // ✅ NEW
} from "../controllers/assignmentController.js";

import {
  protect,
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/* ===============================
   PATH FIX FOR ES MODULES
================================ */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ===============================
   MULTER FILE UPLOAD CONFIG
================================ */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(
      null,
      `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(
        file.originalname
      )}`
    );
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /pdf|doc|docx/;
  const extName = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  if (extName) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF / DOC / DOCX files are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: Number(process.env.MAX_FILE_SIZE || 5000000), // 5MB
  },
});

/* ===============================
   ROUTES
================================ */

/**
 * @route   POST /api/assignments/upload
 * @desc    Student uploads assignment / quiz
 * @access  Student
 */
router.post(
  "/upload",
  protect,
  authorizeRoles("student"),
  upload.single("file"),
  uploadAssignment
);

/**
 * @route   PUT /api/assignments/update/:id
 * @desc    Student replaces assignment file
 * @access  Student
 */
router.put(
  "/update/:id",
  protect,
  authorizeRoles("student"),
  upload.single("file"),
  updateAssignmentFile
);

/**
 * @route   PUT /api/assignments/grade/:id
 * @desc    Teacher grades assignment / quiz
 * @access  Teacher
 */
router.put(
  "/grade/:id",
  protect,
  authorizeRoles("teacher"),
  gradeAssignment
);

/**
 * @route   GET /api/assignments/student
 * @desc    Student views own assignments + marks
 * @access  Student
 */
router.get(
  "/student",
  protect,
  authorizeRoles("student"),
  getStudentAssignments
);

/**
 * @route   GET /api/assignments/teacher
 * @desc    Teacher views all assignments to grade
 * @access  Teacher
 */
router.get(
  "/teacher",
  protect,
  authorizeRoles("teacher"),
  getTeacherAssignments
);

/**
 * ✅ NEW ROUTE
 * @route   GET /api/assignments/:id
 * @desc    View single assignment submission
 * @access  Student / Teacher
 */
router.get(
  "/:id",
  protect,
  authorizeRoles("student", "teacher"),
  getAssignmentById
);

export default router;

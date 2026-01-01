import express from "express";
import asyncHandler from "express-async-handler";
import { protect } from "../middleware/authMiddleware.js";
import Attendance from "../models/Attendance.js"; // your model
import Marks from "../models/Marks.js"; // your model
import Timetable from "../models/Timetable.js"; // your model

const router = express.Router();

// ================= PROFILE =================
router.get(
  "/profile",
  protect,
  asyncHandler(async (req, res) => {
    res.json(req.user); // already excludes password
  })
);

// ================= ATTENDANCE =================
router.get(
  "/attendance",
  protect,
  asyncHandler(async (req, res) => {
    const attendance = await Attendance.find({ student: req.user._id });
    res.json(attendance);
  })
);

// ================= MARKS =================
router.get(
  "/marks",
  protect,
  asyncHandler(async (req, res) => {
    const marks = await Marks.find({ student: req.user._id });
    res.json(marks);
  })
);

// ================= SEMESTER INFO =================
router.get(
  "/semester",
  protect,
  asyncHandler(async (req, res) => {
    res.json({ semester: req.user.semester });
  })
);

// ================= TIMETABLE =================
router.get(
  "/timetable",
  protect,
  asyncHandler(async (req, res) => {
    const timetable = await Timetable.find({ semester: req.user.semester });
    res.json(timetable);
  })
);

export default router;

import Assignment from "../models/Assignment.js";
import Course from "../models/Course.js";
import fs from "fs";

/* ======================================
   TEACHER: Create Assignment / Quiz
====================================== */
export const createAssignment = async (req, res) => {
  try {
    const { title, courseId, dueDate, type, totalMarks } = req.body;

    const assignment = await Assignment.create({
      title,
      course: courseId,
      dueDate,
      type, // Assignment | Quiz
      totalMarks,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Assignment / Quiz created successfully",
      assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create assignment",
      error: error.message,
    });
  }
};

/* ======================================
   STUDENT: Upload Assignment
====================================== */
export const uploadAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.params;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    assignment.submission = {
      student: req.user._id,
      filePath: req.file.path,
      submittedAt: new Date(),
      status: "Submitted",
    };

    await assignment.save();

    res.json({
      success: true,
      message: "Assignment uploaded successfully",
      assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Assignment upload failed",
      error: error.message,
    });
  }
};

/* ======================================
   STUDENT: Replace Assignment File
====================================== */
export const updateAssignmentFile = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment || !assignment.submission) {
      return res.status(404).json({
        success: false,
        message: "Assignment submission not found",
      });
    }

    // Remove old file
    if (fs.existsSync(assignment.submission.filePath)) {
      fs.unlinkSync(assignment.submission.filePath);
    }

    assignment.submission.filePath = req.file.path;
    assignment.submission.submittedAt = new Date();
    assignment.submission.status = "Resubmitted";

    await assignment.save();

    res.json({
      success: true,
      message: "Assignment updated successfully",
      assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update assignment",
      error: error.message,
    });
  }
};

/* ======================================
   TEACHER: Grade Assignment
====================================== */
export const gradeAssignment = async (req, res) => {
  try {
    const { marks, feedback } = req.body;

    const assignment = await Assignment.findById(req.params.id);

    if (!assignment || !assignment.submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found",
      });
    }

    assignment.submission.marks = marks;
    assignment.submission.feedback = feedback;
    assignment.submission.gradedBy = req.user._id;
    assignment.submission.gradedAt = new Date();
    assignment.submission.status = "Graded";

    await assignment.save();

    res.json({
      success: true,
      message: "Assignment graded successfully",
      assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to grade assignment",
      error: error.message,
    });
  }
};

/* ======================================
   STUDENT: View Own Assignments
====================================== */
export const getStudentAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({
      "submission.student": req.user._id,
    })
      .populate("course", "title")
      .populate("createdBy", "name");

    res.json({
      success: true,
      assignments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch student assignments",
      error: error.message,
    });
  }
};

/* ======================================
   TEACHER: View Assignments to Grade
====================================== */
export const getTeacherAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({
      createdBy: req.user._id,
    })
      .populate("course", "title")
      .populate("submission.student", "name rollNo");

    res.json({
      success: true,
      assignments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch teacher assignments",
      error: error.message,
    });
  }
};

/* ======================================
   COMMON: Get Assignment by ID
====================================== */
export const getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate("course", "title")
      .populate("submission.student", "name email")
      .populate("createdBy", "name");

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.json({
      success: true,
      assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch assignment",
      error: error.message,
    });
  }
};

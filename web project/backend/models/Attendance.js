import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    semester: { type: Number, required: true }, // optional but useful
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ["Present", "Absent"], default: "Present" },
  },
  { timestamps: true }
);

// Optional: Create a compound index to prevent duplicate attendance for same student/course/date
attendanceSchema.index({ student: 1, course: 1, date: 1 }, { unique: true });

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;

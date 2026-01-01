import mongoose from "mongoose";

const marksSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  course: { type: String, required: true },
  marksObtained: { type: Number, required: true },
  totalMarks: { type: Number, required: true },
});

const Marks = mongoose.model("Marks", marksSchema);

export default Marks;

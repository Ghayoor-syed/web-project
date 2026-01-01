import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema({
  semester: { type: Number, required: true },
  day: { type: String, required: true },
  course: { type: String, required: true },
  time: { type: String, required: true },
});

const Timetable = mongoose.model("Timetable", timetableSchema);

export default Timetable;

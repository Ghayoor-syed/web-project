import User from "../models/User.js";

/* =========================================
   ADMIN: Get All Users
========================================= */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch users", error: error.message });
  }
};

/* =========================================
   ADMIN: Get User By ID
========================================= */
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch user", error: error.message });
  }
};

/* =========================================
   ADMIN: Update User
========================================= */
export const updateUser = async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, role },
      { new: true }
    ).select("-password");

    res.json({ success: true, message: "User updated successfully", user: updatedUser });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update user", error: error.message });
  }
};

/* =========================================
   ADMIN: Delete User
========================================= */
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to delete user", error: error.message });
  }
};

/* =========================================
   ADMIN: Get Teachers
========================================= */
export const getTeachers = async (req, res) => {
  try {
    const teachers = await User.find({ role: "teacher" }).select("-password");
    res.json({ success: true, users: teachers });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch teachers", error: err.message });
  }
};

/* =========================================
   ADMIN: Get Students
========================================= */
export const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("-password");
    res.json({ success: true, users: students });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch students", error: err.message });
  }
};

/* =========================================
   ADMIN: Assign Teacher Role (optional)
========================================= */
export const assignTeacherRole = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.role = "teacher";
    await user.save();

    res.json({ success: true, message: "User role updated to teacher", user });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to assign teacher role", error: err.message });
  }
};

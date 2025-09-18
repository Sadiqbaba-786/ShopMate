import express from "express";
import { login, register } from "../controllers/authcontrollers.js";
import verifyToken from "../middlewares/verifyToken.js";
import User from "../models/users.js";
import { isAdmin } from "../middlewares/isAdmin.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Get current user profile
router.get("/me", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Logout endpoint
router.post("/logout", verifyToken, (req, res) => {
  // In a real app, you might want to blacklist the token
  // For now, we'll just return success since the client will clear the token
  res.json({ message: "Logged out successfully" });
});
// router.post("/getallUsers", verifyToken,isAdmin ,getalluser);

export default router;

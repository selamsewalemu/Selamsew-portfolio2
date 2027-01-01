import express from "express";
import { getProfile, updateProfile, changePassword } from "../controllers/userController.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";

const router = express.Router();

// All user routes require authentication
router.use(protect);

// GET  /api/user/profile
router.get("/profile", getProfile);

// PUT  /api/user/profile
router.put("/profile", updateProfile);

// PUT  /api/user/password
router.put("/password", changePassword);

export default router;

import bcrypt from "bcryptjs";
import User from "../models/User.js";

/**
 * GET /api/user/profile
 * Get the current user's profile.
 */
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }
    return res.status(200).json({ success: true, user });
  } catch (err) {
    console.error("GetProfile error:", err.message);
    return res.status(500).json({ error: "Could not retrieve profile." });
  }
};

/**
 * PUT /api/user/profile
 * Update the current user's name or email.
 */
export const updateProfile = async (req, res) => {
  const { name, email } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }

    if (name)  user.name  = name.trim();
    if (email) user.email = email.toLowerCase().trim();

    const updated = await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated.",
      user: {
        id: updated._id,
        name: updated.name,
        email: updated.email,
        role: updated.role,
      },
    });
  } catch (err) {
    console.error("UpdateProfile error:", err.message);
    return res.status(500).json({ error: "Could not update profile." });
  }
};

/**
 * PUT /api/user/password
 * Change the current user's password.
 */
export const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: "Current and new password are required." });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ error: "New password must be at least 6 characters." });
  }

  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Current password is incorrect." });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    return res.status(200).json({ success: true, message: "Password changed successfully." });
  } catch (err) {
    console.error("ChangePassword error:", err.message);
    return res.status(500).json({ error: "Could not change password." });
  }
};

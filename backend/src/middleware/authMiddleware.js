import { verifyToken } from "../config/jwt.js";

/**
 * Protect routes — verifies JWT from Authorization header.
 * Usage: router.get("/profile", protect, handler)
 */
export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Not authorized. No token provided." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Not authorized. Token invalid or expired." });
  }
};

/**
 * Restrict to specific roles.
 * Usage: router.delete("/user/:id", protect, restrictTo("admin"), handler)
 */
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Access denied. Insufficient permissions." });
    }
    next();
  };
};

/**
 * Role-based access control middleware
 * Usage: authorizeRoles("admin", "teacher")
 */

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // req.user is set in authMiddleware after JWT verification
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: user role not found",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied for role: ${req.user.role}`,
      });
    }

    next();
  };
};

module.exports = authorizeRoles;

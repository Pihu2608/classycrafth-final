module.exports = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      if (!req.user || !req.user.role) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized"
        });
      }

      const userRole = req.user.role;

      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: "Access denied"
        });
      }

      next();
    } catch (err) {
      console.error("ROLE MIDDLEWARE ERROR:", err);
      res.status(500).json({
        success: false,
        message: "Role authorization failed"
      });
    }
  };
};

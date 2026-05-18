const jwt = require("jsonwebtoken");

const roleCheackeMidleware = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "No authorized token",
      });
    }

    const decoded = jwt.verify(token, "myscretkey");
    req.user = decoded;

    // ✅ Only ADMIN allowed
    if (decoded.role !== "admin") {
      return res.status(403).json({
        message: "Access denied: Admin only",
      });
    }

    next(); // ✅ Admin → allow controller

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = roleCheackeMidleware;

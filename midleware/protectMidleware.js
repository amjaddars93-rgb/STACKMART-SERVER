const jwt = require("jsonwebtoken");

const protectMidleware = (req, res, next) => {
  try {
    const token = req.cookies.token;
    console.log("token:", token);

    if (!token) {
      return res.status(401).json({
        message: "No authorized token",
      });
    }

    const decoded = jwt.verify(token, "myscretkey");
    req.user = decoded;

    next(); // ✅ continue

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = { protectMidleware };

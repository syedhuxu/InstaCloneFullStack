const jwt = require("jsonwebtoken");
const identifyUserMiddleware = async (req, res, next) => {
  const token = req.cookies.Token;

  if (!token) {
    return res.status(404).json({
      message: "Token not found ",
    });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(403).json({
      message: "Invalid Token",
    });
  }

  req.user = decoded;

  next();
};

module.exports = identifyUserMiddleware;

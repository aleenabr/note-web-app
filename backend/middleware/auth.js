import user from "../models/User.js";
import jwt from "jsonwebtoken"; //jsonwebtoken is a library for creating and verifying JSON Web Tokens

export const protect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    //Bearer is the type of token we are using
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await user.findById(decoded.id).select("-password"); //select is used to select the fields we want to return
      return next();
    } catch (error) {
      console.error("token verification failed:", error, message);
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }
  return res.status(401).json({ message: "Not authorized, token failed" });
};

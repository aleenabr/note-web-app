import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
import jwt from "jsonwebtoken";

const router = express.Router(); //express router is a middleware that allows us to create a router object that can be used to handle requests
//register
router.post("/register", async (req, res) => {
  //register user route
  const { username, email, password } = req.body;
  try {
    if (!username || !email || !password) {
      return res.status(400).json({ message: "please fill all fields" });
    }
    const userExists = await User.findOne({ email }); //check if user already exists
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }
    const user = await User.create({ username, email, password }); //create user
    const token = generateToken(user._id);
    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
});

//login
router.post("/login", async (req, res) => {
  const { email, password } = req.body; //get email and password from request body

  try {
    const user = await User.findOne({ email }); //find user by email
    if (!user || !(await user.matchPassword(password))) {
      //check if user exists and password is correct
      return res.status(401).json({ message: "Invalid email or password" }); //if user does not exist or password is incorrect, return error
    }
    const token = generateToken(user._id);
    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
}); //login user route

//get user profile
router.get("/me", protect, async (req, res) => {
  res.status(200).json(req.user);
});

//generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" }); //jwt.sign is used to sign the token
};

export default router; //export the router object

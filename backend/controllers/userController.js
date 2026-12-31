
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// User Registration
const registerUser = async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;

    // Check required fields
    if (!fullName || !email || !phone || !password) {
      return res.status(400).json({
        message: "All fields are required!"
      });
    }

    // Check existing email
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered!"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = await User.create({
      fullName,
      email: email.toLowerCase().trim(),
      phone,
      password: hashedPassword
    });

    return res.status(201).json({
      message: "User registered successfully!",
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role
      }
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already registered!"
      });
    }

    return res.status(500).json({
      message: "Registration failed!",
      error: error.message
    });
  }
};

// Get All Registered Users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    return res.status(200).json({
      message: "Users fetched successfully!",
      totalUsers: users.length,
      users
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch users!",
      error: error.message
    });
  }
};

module.exports = {
  registerUser,
  getAllUsers
};


const express = require("express");

const router = express.Router();

const {
  registerUser,
  getAllUsers
} = require("../controllers/userController");

// POST - Register New User
router.post("/register", registerUser);

// GET - Get All Registered Users
router.get("/", getAllUsers);

module.exports = router;

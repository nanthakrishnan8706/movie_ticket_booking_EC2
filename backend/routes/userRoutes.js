const express = require('express');
const router = express.Router();
const User = require('../models/User');



// Register API
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const newUser = new User({
      name,
      email,
      password
    });

    await newUser.save();

    res.status(201).json({ message: "User registered ✅" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

// LOGIN USER
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // check user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found ❌" });
    }

    // check password
    if (user.password !== password) {
      return res.status(400).json({ message: "Wrong password ❌" });
    }

    res.status(200).json({ message: "Login successful ✅" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
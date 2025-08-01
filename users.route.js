const express = require('express');
const UserController = require('../controllers/users.controler');


const userRouter = express.Router();

// Signup endpoint
userRouter.post('/signup', async (req, res) => {
  try {
    const user = await UserController.signup(req.body);

    res.status(201).json({ message: 'User signed up successfully', user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Login endpoint
userRouter.post('/login', async (req, res) => {
  try {
    const user = await UserController.login(req.body);

    res.status(200).json({ message: 'User logged in successfully', user });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

module.exports = userRouter;
const bcrypt = require('bcrypt');
const User = require('../models/users.model');



const SALT_ROUNDS = 10;

class UserController {
  // Signup: create user with hashed password
  static async signup(data) {
    const { username, email, password, role } = data;

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      throw new Error('User with given email or username already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: role || 'user',
    });

    const savedUser = await newUser.save();

    // Return user without password
    const userObj = savedUser.toObject();
    delete userObj.password;
    return userObj;
  }

  // Login: verify email/username and password
  static async login(data) {
    const { emailOrUsername, password } = data;

    // Find user by email or username
    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }],
    });

    if (!user) {
      throw new Error('Invalid email/username or password');
    }

    // Compare password
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw new Error('Invalid email/username or password');
    }

    // Return user without password
    const userObj = user.toObject();
    delete userObj.password;
    return userObj;
  }
}

module.exports = UserController;
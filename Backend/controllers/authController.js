import User from '../models/User.js';

// @desc    Register a new platform member
// @route   POST /api/auth/register
export const registerUser = async (req, res) => {
  try {
    const { email, password, role, phone } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "This email entity is already registered." });
    }

    const newUser = new User({ email, password, role, phone });
    await newUser.save();

    res.status(201).json({
      message: "Registration successful.",
      user: { id: newUser._id, email: newUser.email, role: newUser.role, phone: newUser.phone }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Authenticate credentials
// @route   POST /api/auth/login
export const loginUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email, role });

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials or unauthorized role assignment." });
    }

    res.status(200).json({
      message: "Authentication successful.",
      user: { id: user._id, email: user.email, role: user.role, phone: user.phone }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
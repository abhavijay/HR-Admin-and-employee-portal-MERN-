const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { DEMO_MODE } = require('../config/db');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret_key_123', {
    expiresIn: '30d',
  });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // DEMO mode: no database needed. Any valid email works with a 6+ char password.
  // Emails containing "admin" or "hr" get the HR/Admin dashboard, others get Employee.
  if (DEMO_MODE) {
    const normalized = String(email || '').toLowerCase();
    const isHR = normalized.includes('admin') || normalized.includes('hr');
    const demoUser = {
      _id: isHR ? 'demo_hr_admin' : 'demo_employee',
      name: isHR ? 'Pooja Sharma (HR Lead)' : normalized.split('@')[0] || 'Demo Employee',
      email: normalized,
      role: isHR ? 'hr' : 'employee',
      department: isHR ? 'Human Resources' : 'Engineering',
      designation: isHR ? 'Head of People & Culture' : 'Senior React Developer',
      token: generateToken(isHR ? 'demo_hr_admin' : 'demo_employee'),
    };
    return res.json(demoUser);
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        designation: user.designation,
        phone: user.phone,
        salary: user.salary,
        status: user.status,
        joiningDate: user.joiningDate,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update password or profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name || user.name;
      user.phone = req.body.phone || user.phone;

      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        department: updatedUser.department,
        designation: updatedUser.designation,
        phone: updatedUser.phone,
        token: generateToken(updatedUser._id),
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  loginUser,
  getMe,
  updateProfile,
};

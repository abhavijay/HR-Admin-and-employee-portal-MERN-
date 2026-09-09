const Attendance = require('../models/Attendance');

// Helper to get formatted date YYYY-MM-DD
const getTodayString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// @desc    Punch in for today
// @route   POST /api/attendance/punch-in
// @access  Private
const punchIn = async (req, res) => {
  try {
    const today = getTodayString();

    const existingRecord = await Attendance.findOne({
      employee: req.user._id,
      date: today,
    });

    if (existingRecord) {
      return res.status(400).json({ message: 'You have already punched in for today!' });
    }

    const now = new Date();
    // Mark late if punched in after 10:00 AM
    let status = 'Present';
    if (now.getHours() > 10 || (now.getHours() === 10 && now.getMinutes() > 15)) {
      status = 'Late';
    }

    const attendance = await Attendance.create({
      employee: req.user._id,
      date: today,
      punchIn: now,
      status,
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Punch out for today
// @route   POST /api/attendance/punch-out
// @access  Private
const punchOut = async (req, res) => {
  try {
    const today = getTodayString();

    const attendance = await Attendance.findOne({
      employee: req.user._id,
      date: today,
    });

    if (!attendance) {
      return res.status(400).json({ message: 'Please punch in first before punching out!' });
    }

    if (attendance.punchOut) {
      return res.status(400).json({ message: 'You have already punched out for today!' });
    }

    const now = new Date();
    attendance.punchOut = now;

    // Calculate total hours
    const diffMs = now - new Date(attendance.punchIn);
    const diffHours = Number((diffMs / (1000 * 60 * 60)).toFixed(2));
    attendance.workHours = diffHours;

    if (diffHours < 4) {
      attendance.status = 'Half-Day';
    }

    await attendance.save();
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get today's punch status for current user
// @route   GET /api/attendance/today-status
// @access  Private
const getTodayStatus = async (req, res) => {
  try {
    const today = getTodayString();
    const record = await Attendance.findOne({
      employee: req.user._id,
      date: today,
    });

    res.json(record || null);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my attendance history
// @route   GET /api/attendance/my-history
// @access  Private
const getMyAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({ employee: req.user._id })
      .sort({ date: -1 })
      .limit(60);
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all attendance records for a specific date (HR)
// @route   GET /api/attendance/all
// @access  Private/HR
const getAllAttendance = async (req, res) => {
  try {
    const { date } = req.query;
    const targetDate = date || getTodayString();

    const records = await Attendance.find({ date: targetDate })
      .populate('employee', 'name email department designation')
      .sort({ createdAt: -1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  punchIn,
  punchOut,
  getTodayStatus,
  getMyAttendance,
  getAllAttendance,
};

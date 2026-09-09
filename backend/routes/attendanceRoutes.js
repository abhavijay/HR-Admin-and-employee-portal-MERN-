const express = require('express');
const router = express.Router();
const {
  punchIn,
  punchOut,
  getTodayStatus,
  getMyAttendance,
  getAllAttendance,
} = require('../controllers/attendanceController');
const { protect, hrOnly } = require('../middleware/authMiddleware');

router.post('/punch-in', protect, punchIn);
router.post('/punch-out', protect, punchOut);
router.get('/today-status', protect, getTodayStatus);
router.get('/my-history', protect, getMyAttendance);
router.get('/all', protect, hrOnly, getAllAttendance);

module.exports = router;

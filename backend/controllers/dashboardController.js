const User = require('../models/User');
const Attendance = require('../models/Attendance');
const Leave = require('../models/Leave');
const Notice = require('../models/Notice');

const getTodayString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// @desc    Get HR Dashboard Stats
// @route   GET /api/dashboard/hr-stats
// @access  Private/HR
const getHRStats = async (req, res) => {
  try {
    const today = getTodayString();

    const [
      totalEmployees,
      totalHRs,
      todayAttendance,
      pendingLeaves,
      recentNotices,
      departmentStats,
    ] = await Promise.all([
      User.countDocuments({ role: 'employee' }),
      User.countDocuments({ role: 'hr' }),
      Attendance.find({ date: today }).populate('employee', 'name department designation'),
      Leave.find({ status: 'Pending' }).populate('employee', 'name department designation').sort({ createdAt: -1 }),
      Notice.find().sort({ createdAt: -1 }).limit(5),
      User.aggregate([
        { $match: { role: 'employee' } },
        { $group: { _id: '$department', count: { $sum: 1 } } },
      ]),
    ]);

    const presentCount = todayAttendance.filter((a) => a.status === 'Present' || a.status === 'Late').length;
    const lateCount = todayAttendance.filter((a) => a.status === 'Late').length;
    const absentCount = Math.max(0, totalEmployees - presentCount);

    res.json({
      totalEmployees,
      totalHRs,
      todayPresent: presentCount,
      todayLate: lateCount,
      todayAbsent: absentCount,
      pendingLeavesCount: pendingLeaves.length,
      pendingLeavesList: pendingLeaves.slice(0, 5),
      todayAttendanceList: todayAttendance.slice(0, 5),
      recentNotices,
      departmentStats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Employee Dashboard Stats
// @route   GET /api/dashboard/employee-stats
// @access  Private
const getEmployeeStats = async (req, res) => {
  try {
    const today = getTodayString();
    const userId = req.user._id;

    const [
      todayRecord,
      myLeaves,
      totalPresentDays,
      recentNotices,
    ] = await Promise.all([
      Attendance.findOne({ employee: userId, date: today }),
      Leave.find({ employee: userId }).sort({ createdAt: -1 }).limit(5),
      Attendance.countDocuments({ employee: userId, status: { $in: ['Present', 'Late'] } }),
      Notice.find().sort({ createdAt: -1 }).limit(4),
    ]);

    res.json({
      todayRecord,
      myLeaves,
      totalPresentDays,
      recentNotices,
      userProfile: {
        name: req.user.name,
        email: req.user.email,
        department: req.user.department,
        designation: req.user.designation,
        salary: req.user.salary,
        joiningDate: req.user.joiningDate,
        phone: req.user.phone,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getHRStats,
  getEmployeeStats,
};

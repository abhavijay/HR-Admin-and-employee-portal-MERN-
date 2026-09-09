const Leave = require('../models/Leave');

// @desc    Apply for a leave
// @route   POST /api/leaves/apply
// @access  Private
const applyLeave = async (req, res) => {
  const { leaveType, startDate, endDate, reason } = req.body;

  try {
    if (!startDate || !endDate || !reason) {
      return res.status(400).json({ message: 'Please provide start date, end date and reason' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    const days = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;

    if (days <= 0) {
      return res.status(400).json({ message: 'End date must be after or same as start date' });
    }

    const leave = await Leave.create({
      employee: req.user._id,
      leaveType: leaveType || 'Casual Leave',
      startDate,
      endDate,
      totalDays: days,
      reason,
    });

    res.status(201).json(leave);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user leaves
// @route   GET /api/leaves/my-leaves
// @access  Private
const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ employee: req.user._id })
      .populate('reviewedBy', 'name')
      .sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all leave applications (HR)
// @route   GET /api/leaves/all
// @access  Private/HR
const getAllLeaves = async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    if (status && status !== 'All') {
      query.status = status;
    }

    const leaves = await Leave.find(query)
      .populate('employee', 'name email department designation')
      .populate('reviewedBy', 'name')
      .sort({ createdAt: -1 });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve or Reject Leave (HR)
// @route   PUT /api/leaves/:id/status
// @access  Private/HR
const updateLeaveStatus = async (req, res) => {
  const { status, adminComment } = req.body;

  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({ message: 'Leave request not found' });
    }

    leave.status = status; // 'Approved' or 'Rejected'
    leave.reviewedBy = req.user._id;
    if (adminComment !== undefined) {
      leave.adminComment = adminComment;
    }

    const updatedLeave = await leave.save();
    const populated = await Leave.findById(updatedLeave._id)
      .populate('employee', 'name email department designation')
      .populate('reviewedBy', 'name');

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
};

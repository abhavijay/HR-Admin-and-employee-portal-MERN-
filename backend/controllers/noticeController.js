const Notice = require('../models/Notice');

// @desc    Get all notices
// @route   GET /api/notices
// @access  Private
const getNotices = async (req, res) => {
  try {
    const notices = await Notice.find()
      .populate('postedBy', 'name role')
      .sort({ createdAt: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new notice (HR)
// @route   POST /api/notices
// @access  Private/HR
const createNotice = async (req, res) => {
  const { title, content, priority } = req.body;

  try {
    const notice = await Notice.create({
      title,
      content,
      priority: priority || 'Normal',
      postedBy: req.user._id,
    });

    const populated = await Notice.findById(notice._id).populate('postedBy', 'name role');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete notice (HR)
// @route   DELETE /api/notices/:id
// @access  Private/HR
const deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (notice) {
      await Notice.findByIdAndDelete(req.params.id);
      res.json({ message: 'Notice deleted successfully' });
    } else {
      res.status(404).json({ message: 'Notice not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getNotices,
  createNotice,
  deleteNotice,
};

const express = require('express');
const router = express.Router();
const {
  getNotices,
  createNotice,
  deleteNotice,
} = require('../controllers/noticeController');
const { protect, hrOnly } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getNotices)
  .post(protect, hrOnly, createNotice);

router.delete('/:id', protect, hrOnly, deleteNotice);

module.exports = router;

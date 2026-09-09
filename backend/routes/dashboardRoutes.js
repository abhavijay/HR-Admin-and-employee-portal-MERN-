const express = require('express');
const router = express.Router();
const { getHRStats, getEmployeeStats } = require('../controllers/dashboardController');
const { protect, hrOnly } = require('../middleware/authMiddleware');

router.get('/hr-stats', protect, hrOnly, getHRStats);
router.get('/employee-stats', protect, getEmployeeStats);

module.exports = router;

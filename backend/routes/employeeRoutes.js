const express = require('express');
const router = express.Router();
const {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const { protect, hrOnly } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, hrOnly, getEmployees)
  .post(protect, hrOnly, createEmployee);

router.route('/:id')
  .get(protect, hrOnly, getEmployeeById)
  .put(protect, hrOnly, updateEmployee)
  .delete(protect, hrOnly, deleteEmployee);

module.exports = router;

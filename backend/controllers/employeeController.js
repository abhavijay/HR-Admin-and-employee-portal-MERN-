const User = require('../models/User');

// @desc    Get all employees with search & filter
// @route   GET /api/employees
// @access  Private/HR
const getEmployees = async (req, res) => {
  try {
    const { search, department, status, role } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { designation: { $regex: search, $options: 'i' } },
      ];
    }

    if (department && department !== 'All') {
      query.department = department;
    }

    if (status && status !== 'All') {
      query.status = status;
    }

    if (role) {
      query.role = role;
    }

    const employees = await User.find(query).select('-password').sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single employee
// @route   GET /api/employees/:id
// @access  Private/HR
const getEmployeeById = async (req, res) => {
  try {
    const employee = await User.findById(req.params.id).select('-password');
    if (employee) {
      res.json(employee);
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new employee
// @route   POST /api/employees
// @access  Private/HR
const createEmployee = async (req, res) => {
  const { name, email, password, role, department, designation, salary, phone, joiningDate, status } = req.body;

  try {
    const userExists = await User.findOne({ email: email.toLowerCase() });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    const employee = await User.create({
      name,
      email: email.toLowerCase(),
      password: password || '123456', // default fallback password
      role: role || 'employee',
      department: department || 'General',
      designation: designation || 'Staff',
      salary: salary || 30000,
      phone: phone || '',
      joiningDate: joiningDate || Date.now(),
      status: status || 'Active',
    });

    res.status(201).json({
      _id: employee._id,
      name: employee.name,
      email: employee.email,
      role: employee.role,
      department: employee.department,
      designation: employee.designation,
      salary: employee.salary,
      phone: employee.phone,
      status: employee.status,
      joiningDate: employee.joiningDate,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update employee details
// @route   PUT /api/employees/:id
// @access  Private/HR
const updateEmployee = async (req, res) => {
  try {
    const employee = await User.findById(req.params.id);

    if (employee) {
      employee.name = req.body.name || employee.name;
      employee.department = req.body.department || employee.department;
      employee.designation = req.body.designation || employee.designation;
      employee.salary = req.body.salary !== undefined ? req.body.salary : employee.salary;
      employee.phone = req.body.phone !== undefined ? req.body.phone : employee.phone;
      employee.role = req.body.role || employee.role;
      employee.status = req.body.status || employee.status;

      if (req.body.password && req.body.password.trim().length > 0) {
        employee.password = req.body.password;
      }

      const updatedEmployee = await employee.save();
      res.json({
        _id: updatedEmployee._id,
        name: updatedEmployee.name,
        email: updatedEmployee.email,
        role: updatedEmployee.role,
        department: updatedEmployee.department,
        designation: updatedEmployee.designation,
        salary: updatedEmployee.salary,
        phone: updatedEmployee.phone,
        status: updatedEmployee.status,
      });
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete employee
// @route   DELETE /api/employees/:id
// @access  Private/HR
const deleteEmployee = async (req, res) => {
  try {
    const employee = await User.findById(req.params.id);

    if (employee) {
      if (employee._id.toString() === req.user._id.toString()) {
        return res.status(400).json({ message: 'You cannot delete your own account' });
      }
      await User.findByIdAndDelete(req.params.id);
      res.json({ message: 'Employee removed successfully' });
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};

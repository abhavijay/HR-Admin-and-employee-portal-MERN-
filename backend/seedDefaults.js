const User = require('./models/User');

const DEFAULT_USERS = [
  {
    name: 'Pooja Sharma (HR Lead)',
    email: 'admin@company.com',
    password: 'admin123',
    role: 'hr',
    department: 'Human Resources',
    designation: 'Head of People & Culture',
    salary: 95000,
    phone: '+91 98765 43210',
    status: 'Active',
  },
  {
    name: 'Rahul Verma',
    email: 'rahul@company.com',
    password: 'password123',
    role: 'employee',
    department: 'Engineering',
    designation: 'Senior Frontend Developer',
    salary: 65000,
    phone: '+91 98111 22334',
    status: 'Active',
    joiningDate: '2023-04-15',
  },
  {
    name: 'Priya Singh',
    email: 'priya@company.com',
    password: 'password123',
    role: 'employee',
    department: 'Engineering',
    designation: 'Node.js Backend Specialist',
    salary: 58000,
    phone: '+91 98222 33445',
    status: 'Active',
    joiningDate: '2023-08-01',
  },
  {
    name: 'Amit Patel',
    email: 'amit@company.com',
    password: 'password123',
    role: 'employee',
    department: 'Marketing',
    designation: 'Growth & SEO Lead',
    salary: 48000,
    phone: '+91 98333 44556',
    status: 'Active',
    joiningDate: '2024-01-10',
  },
];

async function seedDefaultsIfEmpty() {
  const count = await User.countDocuments();
  if (count > 0) {
    console.log(`[HR Portal] Users already exist (${count}) - skipping auto-seed.`);
    return;
  }
  for (const u of DEFAULT_USERS) {
    await User.create(u);
  }
  console.log('[HR Portal] Default users created (admin@company.com / admin123, rahul@company.com / password123).');
}

module.exports = seedDefaultsIfEmpty;

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Attendance = require('./models/Attendance');
const Leave = require('./models/Leave');
const Notice = require('./models/Notice');

dotenv.config();

const getTodayString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const seedData = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not set. Add the MongoDB Atlas connection string to backend/.env');
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Attendance.deleteMany();
    await Leave.deleteMany();
    await Notice.deleteMany();

    console.log('🧹 Purged old records.');

    // 1. Create Admin / HR Lead
    const admin = await User.create({
      name: 'Pooja Sharma (HR Lead)',
      email: 'admin@company.com',
      password: 'admin123',
      role: 'hr',
      department: 'Human Resources',
      designation: 'Head of People & Culture',
      salary: 95000,
      phone: '+91 98765 43210',
      status: 'Active',
      achievements: [
        {
          title: '🌟 Outstanding HR Leadership 2025',
          desc: 'Recognized for building top-tier workplace culture and employee retention.',
          date: 'Dec 2025',
        },
      ],
      certifications: [
        {
          title: 'Senior Professional in Human Resources (SPHR)',
          issuer: 'HRCI Institute',
          issueDate: 'Jan 2024',
          credentialId: 'SPHR-98214',
          verified: true,
        },
      ],
    });

    // 2. Create Employees with Achievements, Certifications & Learning
    const emp1 = await User.create({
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
      achievements: [
        {
          title: '🌟 Star Performer of Q2',
          desc: 'Awarded for exceptional delivery on core React portal architecture.',
          date: 'June 2026',
          badgeColor: 'from-amber-400 to-amber-600',
        },
        {
          title: '🐛 Bug Buster Champion',
          desc: 'Resolved 35+ critical performance tickets with zero regressions.',
          date: 'May 2026',
          badgeColor: 'from-blue-500 to-indigo-600',
        },
        {
          title: '🤝 Team Mentor MVP',
          desc: 'Successfully onboarded and guided 3 junior engineering interns.',
          date: 'March 2026',
          badgeColor: 'from-emerald-400 to-teal-600',
        },
      ],
      certifications: [
        {
          title: 'AWS Certified Cloud Practitioner',
          issuer: 'Amazon Web Services',
          issueDate: 'April 2026',
          credentialId: 'AWS-89234-EXP',
          verified: true,
        },
        {
          title: 'Meta Senior React Developer',
          issuer: 'Meta / Coursera',
          issueDate: 'Jan 2026',
          credentialId: 'META-REACT-991',
          verified: true,
        },
      ],
      learningCourses: [
        {
          title: 'Full Stack Microservices with Node.js & Docker',
          platform: 'Company Learning Track',
          progress: 75,
          totalModules: 12,
          completedModules: 9,
        },
        {
          title: 'Clean Architecture & Advanced JavaScript',
          platform: 'Udemy for Business',
          progress: 40,
          totalModules: 10,
          completedModules: 4,
        },
      ],
    });

    const emp2 = await User.create({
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
      achievements: [
        {
          title: '🚀 High-Scale Architecture MVP',
          desc: 'Optimized MongoDB aggregation pipeline resulting in 4x faster API responses.',
          date: 'July 2026',
        },
      ],
      certifications: [
        {
          title: 'MongoDB Certified Node.js Developer',
          issuer: 'MongoDB Inc',
          issueDate: 'Feb 2026',
          credentialId: 'MDB-NODE-321',
          verified: true,
        },
      ],
    });

    const emp3 = await User.create({
      name: 'Amit Patel',
      email: 'amit@company.com',
      password: 'password123',
      role: 'employee',
      department: 'Marketing',
      designation: 'Growth & SEO Lead',
      salary: 48000,
      phone: '+91 98333 44556',
      status: 'On Leave',
      joiningDate: '2024-01-10',
      achievements: [
        {
          title: '📈 100k Organic Traffic Milestone',
          desc: 'Achieved 200% growth in portal organic user signups within 6 months.',
          date: 'April 2026',
        },
      ],
      certifications: [
        {
          title: 'Google Analytics 4 Certified Professional',
          issuer: 'Google Skillshop',
          issueDate: 'March 2026',
          credentialId: 'GA4-GROWTH-77',
          verified: true,
        },
      ],
    });

    console.log('👥 1 HR Admin & 3 Employees created.');

    // 3. Create Today's Attendance
    const today = getTodayString();
    await Attendance.create([
      {
        employee: emp1._id,
        date: today,
        punchIn: new Date(Date.now() - 4 * 60 * 60 * 1000),
        status: 'Present',
      },
      {
        employee: emp2._id,
        date: today,
        punchIn: new Date(Date.now() - 3.5 * 60 * 60 * 1000),
        status: 'Present',
      },
    ]);

    // 4. Create Sample Leaves
    await Leave.create([
      {
        employee: emp1._id,
        leaveType: 'Casual Leave',
        startDate: '2026-09-05',
        endDate: '2026-09-06',
        totalDays: 2,
        reason: 'Family wedding out of station.',
        status: 'Pending',
      },
      {
        employee: emp3._id,
        leaveType: 'Sick Leave',
        startDate: '2026-09-02',
        endDate: '2026-09-03',
        totalDays: 2,
        reason: 'Viral fever and prescribed medical rest.',
        status: 'Approved',
        reviewedBy: admin._id,
        adminComment: 'Approved. Take proper rest!',
      },
    ]);

    // 5. Create Company Announcements
    await Notice.create([
      {
        title: '🚀 Q3 All-Hands Company Meeting',
        content: 'Join us this Friday at 4:30 PM for our quarterly performance update and new learning roadmap reveal.',
        priority: 'High',
        postedBy: admin._id,
      },
      {
        title: '🎓 Free Access to Cloud & AI Certifications',
        content: 'All engineers can now enroll in sponsored AWS and React certification tracks from the learning tab.',
        priority: 'Normal',
        postedBy: admin._id,
      },
    ]);

    console.log('🎉 Seeding successfully completed!\n');
    console.log('=====================================================');
    console.log('  HR Admin Login:  admin@company.com  |  admin123');
    console.log('  Employee Login:  rahul@company.com  |  password123');
    console.log('=====================================================\n');

    process.exit();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedData();

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

const seedDefaultsIfEmpty = require('./seedDefaults');

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.error('❌ JWT_SECRET is not set.');
  process.exit(1);
}

const app = express();

// Connect to Database
connectDB().then(async () => {
  try {
    await seedDefaultsIfEmpty();
  } catch (err) {
    console.error('[HR Portal] Auto-seed failed:', err.message);
  }
});

// Middlewares
const allowedOrigins = [
  'https://hr-admin-and-employee-portal-mern.vercel.app',
  'http://localhost:5173',
];
if (process.env.CLIENT_ORIGIN && !allowedOrigins.includes(process.env.CLIENT_ORIGIN)) {
  allowedOrigins.push(process.env.CLIENT_ORIGIN);
}
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/employees', require('./routes/employeeRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/leaves', require('./routes/leaveRoutes'));
app.use('/api/notices', require('./routes/noticeRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ service: 'HR Portal API', status: 'ok', mode: 'mongo' });
});

app.get('/', (req, res) => {
  res.json({ message: 'Employee & HR Management Portal API is running...' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

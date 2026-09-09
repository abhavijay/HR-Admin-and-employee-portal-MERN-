const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
    },
    role: {
      type: String,
      enum: ['hr', 'employee'],
      default: 'employee',
    },
    department: {
      type: String,
      default: 'Engineering',
    },
    designation: {
      type: String,
      default: 'Software Engineer',
    },
    phone: {
      type: String,
      default: '',
    },
    salary: {
      type: Number,
      default: 50000,
    },
    joiningDate: {
      type: String,
      default: () => new Date().toISOString().split('T')[0],
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive', 'On Leave'],
      default: 'Active',
    },
    avatar: {
      type: String,
      default: '',
    },
    // New Feature Arrays
    achievements: [
      {
        title: String,
        desc: String,
        date: String,
        badgeColor: String,
      },
    ],
    certifications: [
      {
        title: String,
        issuer: String,
        issueDate: String,
        credentialId: String,
        verified: { type: Boolean, default: true },
      },
    ],
    learningCourses: [
      {
        title: String,
        platform: String,
        progress: { type: Number, default: 0 },
        totalModules: { type: Number, default: 10 },
        completedModules: { type: Number, default: 0 },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Encrypt password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);

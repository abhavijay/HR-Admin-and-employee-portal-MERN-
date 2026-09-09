import React, { useState, useEffect } from 'react';
import {
  Users,
  CalendarCheck2,
  Clock,
  FileText,
  UserPlus,
  Bell,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Building,
  Briefcase,
  LogOut,
  ChevronRight,
  Shield,
  Plus,
  Award,
  GraduationCap
} from 'lucide-react';

const HRDashboard = ({ user, onLogout }) => {
  // State variables
  const [activeTab, setActiveTab] = useState('overview'); // overview, employees, leaves, attendance, notices
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  
  // Modals state
  const [showAddEmpModal, setShowAddEmpModal] = useState(false);
  const [showAddNoticeModal, setShowAddNoticeModal] = useState(false);

  // New Employee Form State
  const [newEmp, setNewEmp] = useState({
    name: '',
    email: '',
    role: 'employee',
    department: 'Engineering',
    designation: '',
    salary: '',
    phone: '',
  });

  // New Notice Form State
  const [newNotice, setNewNotice] = useState({
    title: '',
    content: '',
    priority: 'Normal',
  });

  // Dummy / Initial Demo Data for instant UI preview
  const [employees, setEmployees] = useState([
    {
      _id: '1',
      name: 'Rahul Verma',
      email: 'rahul@company.com',
      department: 'Engineering',
      designation: 'Senior React Developer',
      salary: 65000,
      phone: '+91 98111 22334',
      status: 'Active',
      joiningDate: '2023-04-15',
      achievements: ['Top Performer Q2', 'Bug Buster 2025'],
      certifications: ['AWS Cloud Practitioner', 'Meta Frontend Specialist'],
    },
    {
      _id: '2',
      name: 'Priya Singh',
      email: 'priya@company.com',
      department: 'Engineering',
      designation: 'Node.js Backend Lead',
      salary: 58000,
      phone: '+91 98222 33445',
      status: 'Active',
      joiningDate: '2023-08-01',
      achievements: ['System Architect MVP'],
      certifications: ['MongoDB Certified Developer'],
    },
    {
      _id: '3',
      name: 'Amit Patel',
      email: 'amit@company.com',
      department: 'Marketing',
      designation: 'Growth & SEO Lead',
      salary: 48000,
      phone: '+91 98333 44556',
      status: 'On Leave',
      joiningDate: '2024-01-10',
      achievements: ['100k Organic Traffic Milestone'],
      certifications: ['Google Analytics Certified'],
    },
    {
      _id: '4',
      name: 'Sneha Kapur',
      email: 'sneha@company.com',
      department: 'Human Resources',
      designation: 'Talent Acquisition HR',
      salary: 45000,
      phone: '+91 98444 55667',
      status: 'Active',
      joiningDate: '2024-03-20',
      achievements: ['Fastest Onboarding Award'],
      certifications: ['SHRM Certified Professional'],
    },
  ]);

  const [leaves, setLeaves] = useState([
    {
      _id: 'l1',
      employeeName: 'Rahul Verma',
      department: 'Engineering',
      leaveType: 'Casual Leave',
      startDate: '2026-09-05',
      endDate: '2026-09-06',
      days: 2,
      reason: 'Attending cousin sister wedding out of station.',
      status: 'Pending',
    },
    {
      _id: 'l2',
      employeeName: 'Amit Patel',
      department: 'Marketing',
      leaveType: 'Sick Leave',
      startDate: '2026-09-02',
      endDate: '2026-09-03',
      days: 2,
      reason: 'Viral fever and prescribed medical rest.',
      status: 'Approved',
    },
  ]);

  const [notices, setNotices] = useState([
    {
      _id: 'n1',
      title: '🚀 Q3 All-Hands Company Meeting',
      content: 'Join us this Friday at 4:30 PM for our quarterly performance update and new learning roadmap reveal.',
      priority: 'High',
      date: 'Today',
    },
    {
      _id: 'n2',
      title: '🎓 Free Access to Cloud & AI Certifications',
      content: 'All engineers can now enroll in sponsored AWS and React certification tracks from the learning tab.',
      priority: 'Normal',
      date: 'Yesterday',
    },
  ]);

  const [attendanceToday, setAttendanceToday] = useState([
    { id: 1, name: 'Rahul Verma', dept: 'Engineering', time: '09:42 AM', status: 'Present' },
    { id: 2, name: 'Priya Singh', dept: 'Engineering', time: '09:58 AM', status: 'Present' },
    { id: 3, name: 'Sneha Kapur', dept: 'HR', time: '10:18 AM', status: 'Late' },
  ]);

  // Add Employee Handler
  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!newEmp.name || !newEmp.email) {
      alert('Please fill all required fields');
      return;
    }

    const created = {
      _id: Date.now().toString(),
      ...newEmp,
      status: 'Active',
      joiningDate: new Date().toISOString().split('T')[0],
      achievements: ['Newly Joined'],
      certifications: [],
    };

    setEmployees([created, ...employees]);
    setShowAddEmpModal(false);
    setNewEmp({
      name: '',
      email: '',
      role: 'employee',
      department: 'Engineering',
      designation: '',
      salary: '',
      phone: '',
    });
  };

  // Add Notice Handler
  const handleAddNotice = (e) => {
    e.preventDefault();
    if (!newNotice.title || !newNotice.content) return;

    const noticeObj = {
      _id: Date.now().toString(),
      ...newNotice,
      date: 'Just now',
    };

    setNotices([noticeObj, ...notices]);
    setShowAddNoticeModal(false);
    setNewNotice({ title: '', content: '', priority: 'Normal' });
  };

  // Leave Actions
  const handleLeaveAction = (id, newStatus) => {
    setLeaves(
      leaves.map((l) => (l._id === id ? { ...l, status: newStatus } : l))
    );
  };

  // Filtered employees
  const filteredEmployees = employees.filter((emp) => {
    const matchSearch =
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDept = selectedDept === 'All' || emp.department === selectedDept;
    return matchSearch && matchDept;
  });

  const pendingLeavesCount = leaves.filter((l) => l.status === 'Pending').length;

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-800 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Top Transition Accent Line */}
      <div className="w-full h-1 bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600" />

      {/* Top Navbar */}
      <header className="bg-white border-b border-[#ece6dc] sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Portal Badge */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">NexHRMS</span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  ADMIN PORTAL
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Enterprise HR & People Management</p>
            </div>
          </div>

          {/* Navigation Tabs (Top) */}
          <nav className="hidden md:flex items-center gap-1 bg-[#f5f1e9] p-1 rounded-xl border border-[#e8e2d6]">
            {[
              { id: 'overview', label: 'Dashboard Overview', icon: TrendingUp },
              { id: 'employees', label: 'Employees & Skills', icon: Users },
              { id: 'leaves', label: `Leaves (${pendingLeavesCount})`, icon: CalendarCheck2 },
              { id: 'attendance', label: 'Attendance Log', icon: Clock },
              { id: 'notices', label: 'Notices', icon: Bell },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-[#eae4d8]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action buttons & Profile */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddEmpModal(true)}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Employee</span>
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-9 h-9 rounded-full bg-[#f1ebe0] border border-[#ded7cc] flex items-center justify-center text-blue-700 font-bold text-xs">
                HR
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-slate-800 leading-tight">
                  {user?.name || 'Pooja Sharma'}
                </p>
                <p className="text-[10px] text-blue-600 font-medium">HR Administrator</p>
              </div>
              
              <button
                onClick={onLogout}
                title="Logout"
                className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer ml-1"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </header>

      {/* Main Content Area in Warm Beige */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7">
        
        {/* ================= VIEW: OVERVIEW ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Top Welcome Banner */}
            <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-600/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold backdrop-blur-md">
                  ✨ Daily HR Executive Briefing
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
                  Welcome back, {user?.name?.split(' ')[0] || 'Admin'}! 👋
                </h1>
                <p className="text-blue-100 text-sm mt-1 max-w-xl">
                  Here is your workplace summary for today. You have{' '}
                  <span className="font-bold underline">{pendingLeavesCount} pending leave requests</span>{' '}
                  awaiting review.
                </p>
              </div>

              <div className="flex items-center gap-2 self-stretch sm:self-auto">
                <button
                  onClick={() => setShowAddEmpModal(true)}
                  className="flex-1 sm:flex-initial px-4 py-2.5 bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Staff</span>
                </button>
                <button
                  onClick={() => setShowAddNoticeModal(true)}
                  className="flex-1 sm:flex-initial px-4 py-2.5 bg-blue-500/40 hover:bg-blue-500/60 border border-white/20 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Bell className="w-4 h-4" />
                  <span>Post Notice</span>
                </button>
              </div>
            </div>

            {/* 4 Core Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              
              {/* Card 1: Total Employees */}
              <div className="bg-white border border-[#ece6dc] rounded-2xl p-5 shadow-xs hover:border-blue-400 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Headcount</span>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-slate-900">{employees.length}</div>
                <div className="flex items-center gap-2 mt-2 text-xs text-slate-500 font-medium">
                  <span className="text-emerald-600 font-bold">● {employees.filter(e => e.status === 'Active').length} Active</span>
                  <span>&bull;</span>
                  <span className="text-amber-600 font-bold">{employees.filter(e => e.status === 'On Leave').length} On Leave</span>
                </div>
              </div>

              {/* Card 2: Today's Present */}
              <div className="bg-white border border-[#ece6dc] rounded-2xl p-5 shadow-xs hover:border-blue-400 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Today's Attendance</span>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <CalendarCheck2 className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-slate-900">{attendanceToday.length} <span className="text-sm font-semibold text-slate-400">/ {employees.length}</span></div>
                <div className="flex items-center gap-2 mt-2 text-xs text-slate-500 font-medium">
                  <span className="text-emerald-600 font-bold">95% On-Time</span>
                  <span>&bull;</span>
                  <span className="text-amber-600 font-bold">1 Marked Late</span>
                </div>
              </div>

              {/* Card 3: Pending Leaves */}
              <div className="bg-white border border-[#ece6dc] rounded-2xl p-5 shadow-xs hover:border-blue-400 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Leave Applications</span>
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-amber-600">{pendingLeavesCount}</div>
                <div className="flex items-center gap-1 mt-2 text-xs text-slate-500 font-medium">
                  <span>Awaiting your review & approval</span>
                </div>
              </div>

              {/* Card 4: Learning & Certifications */}
              <div className="bg-white border border-[#ece6dc] rounded-2xl p-5 shadow-xs hover:border-blue-400 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Skills & Certs</span>
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-slate-900">12+</div>
                <div className="flex items-center gap-1 mt-2 text-xs text-indigo-600 font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  <span>5 New Certifications this month</span>
                </div>
              </div>

            </div>

            {/* 2-Column Grid: Leaves & Live Attendance */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left 2 Cols: Pending Leave Approvals */}
              <div className="lg:col-span-2 bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Pending Leave Approvals</h2>
                    <p className="text-xs text-slate-500">Employee vacation and medical time-off requests</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('leaves')}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>View All</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {leaves.filter(l => l.status === 'Pending').length === 0 ? (
                  <div className="text-center py-10 border border-dashed border-[#e6dfd3] rounded-2xl bg-[#fdfbf8]">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                    <p className="text-sm font-bold text-slate-800">All clear!</p>
                    <p className="text-xs text-slate-400">No pending leave requests at the moment.</p>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {leaves.filter(l => l.status === 'Pending').map((leave) => (
                      <div
                        key={leave._id}
                        className="bg-[#fdfbf8] border border-[#ece4d8] rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-blue-300 transition-all"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-slate-900">{leave.employeeName}</span>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                              {leave.department}
                            </span>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                              {leave.leaveType}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 font-medium italic">"{leave.reason}"</p>
                          <p className="text-[11px] text-slate-400">
                            📅 {leave.startDate} to {leave.endDate} ({leave.days} Day{leave.days > 1 ? 's' : ''})
                          </p>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-center">
                          <button
                            onClick={() => handleLeaveAction(leave._id, 'Approved')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => handleLeaveAction(leave._id, 'Rejected')}
                            className="px-3 py-1.5 bg-white hover:bg-red-50 text-red-600 border border-red-200 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Col: Today's Punch-In Stream */}
              <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900">Today's Punches</h2>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Live
                    </span>
                  </div>

                  <div className="space-y-3">
                    {attendanceToday.map((att) => (
                      <div
                        key={att.id}
                        className="flex items-center justify-between p-3 rounded-xl bg-[#fdfbf8] border border-[#ece4d8]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">
                            {att.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">{att.name}</p>
                            <p className="text-[10px] text-slate-400">{att.dept}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-mono font-bold text-slate-700">{att.time}</p>
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                              att.status === 'Present'
                                ? 'text-emerald-700 bg-emerald-50'
                                : 'text-amber-700 bg-amber-50'
                            }`}
                          >
                            {att.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('attendance')}
                  className="w-full mt-4 py-2 bg-[#f5f0e6] hover:bg-[#ede7da] text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer text-center"
                >
                  View Full Attendance Sheet
                </button>
              </div>

            </div>

            {/* Announcements Notice Board */}
            <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-bold text-slate-900">Organization Announcements</h2>
                </div>
                <button
                  onClick={() => setShowAddNoticeModal(true)}
                  className="text-xs font-bold px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl border border-blue-200 transition-colors cursor-pointer"
                >
                  + Create Notice
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {notices.map((n) => (
                  <div key={n._id} className="p-4 rounded-2xl bg-[#fdfbf8] border border-[#ece4d8]">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-sm text-slate-900">{n.title}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        n.priority === 'High' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {n.priority}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{n.content}</p>
                    <p className="text-[10px] text-slate-400 mt-2">Posted {n.date}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: EMPLOYEES & SKILLS ================= */}
        {activeTab === 'employees' && (
          <div className="space-y-6">
            
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-[#ece6dc]">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Employee Directory</h2>
                <p className="text-xs text-slate-500">Manage team records, achievements, certifications & learning</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by name, role..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-3 py-2 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-48 sm:w-60"
                  />
                </div>

                {/* Department Filter */}
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="py-2 px-3 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Departments</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Human Resources">Human Resources</option>
                </select>

                <button
                  onClick={() => setShowAddEmpModal(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Add Staff</span>
                </button>
              </div>
            </div>

            {/* Employee Cards Grid with Achievements & Certifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
              {filteredEmployees.map((emp) => (
                <div
                  key={emp._id}
                  className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Top Info */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-500 text-white font-bold text-base flex items-center justify-center shadow-md shadow-blue-500/15">
                          {emp.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h3 className="font-extrabold text-base text-slate-900">{emp.name}</h3>
                          <p className="text-xs font-semibold text-blue-600">{emp.designation}</p>
                          <p className="text-[11px] text-slate-400">{emp.email}</p>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                          emp.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {emp.status}
                      </span>
                    </div>

                    {/* Department & Salary Pills */}
                    <div className="flex flex-wrap gap-2 py-2 border-y border-[#f1ebe0] my-3">
                      <div className="px-2.5 py-1 rounded-lg bg-[#faf6ef] text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-blue-600" />
                        <span>{emp.department}</span>
                      </div>
                      <div className="px-2.5 py-1 rounded-lg bg-[#faf6ef] text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
                        <span>₹{emp.salary.toLocaleString()}/mo</span>
                      </div>
                    </div>

                    {/* Achievements Section */}
                    <div className="mt-3">
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-amber-500" />
                        <span>Achievements:</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {emp.achievements?.length > 0 ? (
                          emp.achievements.map((ach, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200"
                            >
                              🏆 {ach}
                            </span>
                          ))
                        ) : (
                          <span className="text-[10px] text-slate-400 italic">No achievements recorded yet</span>
                        )}
                      </div>
                    </div>

                    {/* Certifications & Learning */}
                    <div className="mt-3">
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                        <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                        <span>Certifications:</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {emp.certifications?.length > 0 ? (
                          emp.certifications.map((cert, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200"
                            >
                              🎓 {cert}
                            </span>
                          ))
                        ) : (
                          <span className="text-[10px] text-slate-400 italic">No certifications registered</span>
                        )}
                      </div>
                    </div>

                  </div>

                  <div className="mt-4 pt-3 border-t border-[#f1ebe0] flex items-center justify-between text-xs text-slate-400">
                    <span>Joined: {emp.joiningDate}</span>
                    <button className="text-blue-600 font-bold hover:underline cursor-pointer">
                      Edit Profile &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ================= VIEW: LEAVES ================= */}
        {activeTab === 'leaves' && (
          <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Leave Management & History</h2>
              <p className="text-xs text-slate-500">Review, filter and track all vacation and emergency requests</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-[#f7f3eb] text-slate-600 uppercase font-bold text-[10px] tracking-wider border-b border-[#ece4d8]">
                  <tr>
                    <th className="py-3.5 px-4 rounded-l-xl">Employee</th>
                    <th className="py-3.5 px-4">Leave Type</th>
                    <th className="py-3.5 px-4">Duration</th>
                    <th className="py-3.5 px-4">Reason</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 rounded-r-xl text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1ebe0]">
                  {leaves.map((l) => (
                    <tr key={l._id} className="hover:bg-[#faf7f2] transition-colors">
                      <td className="py-4 px-4 font-bold text-slate-900">
                        {l.employeeName}
                        <span className="block text-[10px] font-normal text-slate-400">{l.department}</span>
                      </td>
                      <td className="py-4 px-4 font-semibold">{l.leaveType}</td>
                      <td className="py-4 px-4 text-slate-600 font-medium">
                        {l.startDate} to {l.endDate} ({l.days}d)
                      </td>
                      <td className="py-4 px-4 text-slate-600 max-w-xs">{l.reason}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          l.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          l.status === 'Rejected' ? 'bg-red-50 text-red-700 border border-red-200' :
                          'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {l.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        {l.status === 'Pending' ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleLeaveAction(l._id, 'Approved')}
                              className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleLeaveAction(l._id, 'Rejected')}
                              className="px-2.5 py-1 bg-red-50 text-red-600 border border-red-200 rounded-lg font-bold hover:bg-red-100"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-slate-400 font-medium">Completed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= VIEW: ATTENDANCE ================= */}
        {activeTab === 'attendance' && (
          <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Attendance Monitoring Log</h2>
                <p className="text-xs text-slate-500">Live punch records and daily work hours</p>
              </div>
              <span className="px-3 py-1 bg-[#f5f1e9] border border-[#e8e2d6] rounded-xl text-xs font-bold text-slate-700">
                📅 Today: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-[#f7f3eb] text-slate-600 uppercase font-bold text-[10px] tracking-wider border-b border-[#ece4d8]">
                  <tr>
                    <th className="py-3.5 px-4 rounded-l-xl">Employee</th>
                    <th className="py-3.5 px-4">Department</th>
                    <th className="py-3.5 px-4">Punch In Time</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 rounded-r-xl">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1ebe0]">
                  {attendanceToday.map((att) => (
                    <tr key={att.id} className="hover:bg-[#faf7f2]">
                      <td className="py-4 px-4 font-bold text-slate-900">{att.name}</td>
                      <td className="py-4 px-4">{att.dept}</td>
                      <td className="py-4 px-4 font-mono font-bold text-blue-700">{att.time}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          att.status === 'Present' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {att.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-emerald-600 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Biometric Verified</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* ================= MODAL: ADD EMPLOYEE ================= */}
      {showAddEmpModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#f1ebe0]">
              <h3 className="font-extrabold text-lg text-slate-900">Add New Team Member</h3>
              <button
                onClick={() => setShowAddEmpModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddEmployee} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newEmp.name}
                    onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })}
                    placeholder="e.g. Ankit Sharma"
                    className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={newEmp.email}
                    onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
                    placeholder="ankit@company.com"
                    className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Department</label>
                  <select
                    value={newEmp.department}
                    onChange={(e) => setNewEmp({ ...newEmp, department: e.target.value })}
                    className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Designation</label>
                  <input
                    type="text"
                    value={newEmp.designation}
                    onChange={(e) => setNewEmp({ ...newEmp, designation: e.target.value })}
                    placeholder="e.g. Junior Developer"
                    className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Monthly Salary (₹)</label>
                  <input
                    type="number"
                    value={newEmp.salary}
                    onChange={(e) => setNewEmp({ ...newEmp, salary: Number(e.target.value) })}
                    placeholder="50000"
                    className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={newEmp.phone}
                    onChange={(e) => setNewEmp({ ...newEmp, phone: e.target.value })}
                    placeholder="+91 98000 00000"
                    className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#f1ebe0]">
                <button
                  type="button"
                  onClick={() => setShowAddEmpModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Create Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD NOTICE ================= */}
      {showAddNoticeModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#f1ebe0]">
              <h3 className="font-extrabold text-lg text-slate-900">Post Announcement</h3>
              <button
                onClick={() => setShowAddNoticeModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddNotice} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Notice Title *</label>
                <input
                  type="text"
                  required
                  value={newNotice.title}
                  onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                  placeholder="e.g. Office Closed on Monday"
                  className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Priority Level</label>
                <select
                  value={newNotice.priority}
                  onChange={(e) => setNewNotice({ ...newNotice, priority: e.target.value })}
                  className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Message Content *</label>
                <textarea
                  rows={3}
                  required
                  value={newNotice.content}
                  onChange={(e) => setNewNotice({ ...newNotice, content: e.target.value })}
                  placeholder="Type your notice description here..."
                  className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#f1ebe0]">
                <button
                  type="button"
                  onClick={() => setShowAddNoticeModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default HRDashboard;

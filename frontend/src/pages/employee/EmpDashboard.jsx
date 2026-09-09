import React, { useState, useEffect } from 'react';
import {
  Clock,
  CalendarCheck2,
  Award,
  GraduationCap,
  BookOpen,
  Send,
  CheckCircle2,
  AlertCircle,
  Building,
  User,
  LogOut,
  TrendingUp,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Briefcase
} from 'lucide-react';

const EmpDashboard = ({ user, onLogout }) => {
  // Navigation tab state
  const [activeTab, setActiveTab] = useState('home'); // home, learning, leaves, attendance

  // Live Digital Clock state
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Attendance Punch State
  const [punchStatus, setPunchStatus] = useState('not_punched'); // not_punched, punched_in, punched_out
  const [punchInTime, setPunchInTime] = useState(null);
  const [punchOutTime, setPunchOutTime] = useState(null);

  const handlePunchIn = () => {
    const now = new Date();
    setPunchInTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    setPunchStatus('punched_in');
  };

  const handlePunchOut = () => {
    const now = new Date();
    setPunchOutTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    setPunchStatus('punched_out');
  };

  // Leave Form State
  const [leaveForm, setLeaveForm] = useState({
    leaveType: 'Casual Leave',
    startDate: '',
    endDate: '',
    reason: '',
  });

  const [leaveSuccessMsg, setLeaveSuccessMsg] = useState('');

  const [myLeaves, setMyLeaves] = useState([
    {
      id: '1',
      type: 'Casual Leave',
      dates: '2026-09-05 to 2026-09-06',
      days: 2,
      reason: 'Family wedding out of town',
      status: 'Pending',
    },
    {
      id: '2',
      type: 'Sick Leave',
      dates: '2026-08-14 to 2026-08-15',
      days: 2,
      reason: 'Doctor checkup and recovery',
      status: 'Approved',
    },
  ]);

  const handleApplyLeave = (e) => {
    e.preventDefault();
    if (!leaveForm.startDate || !leaveForm.endDate || !leaveForm.reason) return;

    const newLeave = {
      id: Date.now().toString(),
      type: leaveForm.leaveType,
      dates: `${leaveForm.startDate} to ${leaveForm.endDate}`,
      days: 1,
      reason: leaveForm.reason,
      status: 'Pending',
    };

    setMyLeaves([newLeave, ...myLeaves]);
    setLeaveSuccessMsg('🎉 Leave request submitted successfully to HR!');
    setLeaveForm({ leaveType: 'Casual Leave', startDate: '', endDate: '', reason: '' });
    setTimeout(() => setLeaveSuccessMsg(''), 4000);
  };

  // Employee Achievements Data
  const achievements = [
    {
      id: 'a1',
      title: '🌟 Star Performer of Q2',
      desc: 'Awarded for exceptional delivery on core React portal architecture.',
      date: 'June 2026',
      badgeColor: 'from-amber-400 to-amber-600',
    },
    {
      id: 'a2',
      title: '🐛 Bug Buster Champion',
      desc: 'Resolved 35+ critical performance tickets with zero regressions.',
      date: 'May 2026',
      badgeColor: 'from-blue-500 to-indigo-600',
    },
    {
      id: 'a3',
      title: '🤝 Team Mentor MVP',
      desc: 'Successfully onboarded and guided 3 junior engineering interns.',
      date: 'March 2026',
      badgeColor: 'from-emerald-400 to-teal-600',
    },
  ];

  // Certifications & Learning Courses Data
  const certifications = [
    {
      id: 'c1',
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      issueDate: 'April 2026',
      credentialId: 'AWS-89234-EXP',
      verified: true,
    },
    {
      id: 'c2',
      title: 'Meta Senior React Developer',
      issuer: 'Meta / Coursera',
      issueDate: 'Jan 2026',
      credentialId: 'META-REACT-991',
      verified: true,
    },
  ];

  const activeCourses = [
    {
      id: 'crs1',
      title: 'Full Stack Microservices with Node.js & Docker',
      platform: 'Company Learning Track',
      progress: 75,
      totalModules: 12,
      completedModules: 9,
    },
    {
      id: 'crs2',
      title: 'Clean Architecture & TypeScript Mastery',
      platform: 'Udemy for Business',
      progress: 40,
      totalModules: 10,
      completedModules: 4,
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-800 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Top Transition Accent Line */}
      <div className="w-full h-1 bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600" />

      {/* Top Navbar */}
      <header className="bg-white border-b border-[#ece6dc] sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">NexHRMS</span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  EMPLOYEE PORTAL
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Employee Self-Service & Growth Hub</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-[#f5f1e9] p-1 rounded-xl border border-[#e8e2d6]">
            {[
              { id: 'home', label: 'My Dashboard', icon: TrendingUp },
              { id: 'learning', label: 'Learning & Certifications', icon: GraduationCap },
              { id: 'leaves', label: 'Leaves & Time Off', icon: CalendarCheck2 },
              { id: 'attendance', label: 'Punch Log', icon: Clock },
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

          {/* Profile & Logout */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center border border-blue-200">
                {user?.name?.charAt(0) || 'R'}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-slate-800 leading-tight">
                  {user?.name || 'Rahul Verma'}
                </p>
                <p className="text-[10px] text-blue-600 font-medium">{user?.department || 'Engineering'}</p>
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

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7">
        
        {/* ================= TAB 1: HOME DASHBOARD ================= */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            
            {/* Top Hero Section with Live Punch Card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left 2 Cols: Greeting & Summary */}
              <div className="lg:col-span-2 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-600/10 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold backdrop-blur-md mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Welcome back to work!</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold">
                    Hello, {user?.name || 'Rahul Verma'}! 👋
                  </h1>
                  <p className="text-blue-100 text-sm mt-1.5 max-w-lg leading-relaxed">
                    Senior React Developer &bull; Engineering Dept. You have earned 3 prestigious badges and 2 verified certifications this year!
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/15">
                  <div>
                    <span className="text-[11px] text-blue-200">Monthly Attendance</span>
                    <p className="text-xl font-extrabold text-white">96%</p>
                  </div>
                  <div>
                    <span className="text-[11px] text-blue-200">Remaining Leaves</span>
                    <p className="text-xl font-extrabold text-white">14 Days</p>
                  </div>
                  <div>
                    <span className="text-[11px] text-blue-200">Active Courses</span>
                    <p className="text-xl font-extrabold text-white">2 Enrolled</p>
                  </div>
                </div>
              </div>

              {/* Right Col: Live Attendance Punch Card */}
              <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs flex flex-col justify-between items-center text-center">
                <div className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Daily Attendance</span>
                    <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                      {currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                  </div>

                  {/* Live Clock Display */}
                  <div className="my-4 py-3 bg-[#fbf9f5] rounded-2xl border border-[#ece4d8]">
                    <p className="text-3xl font-extrabold font-mono text-slate-900 tracking-wider">
                      {currentTime.toLocaleTimeString()}
                    </p>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase mt-1">Live Server Time</p>
                  </div>
                </div>

                {/* Punch In / Out Actions */}
                <div className="w-full space-y-2">
                  {punchStatus === 'not_punched' && (
                    <button
                      onClick={handlePunchIn}
                      className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm rounded-2xl shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Punch In for Today</span>
                    </button>
                  )}

                  {punchStatus === 'punched_in' && (
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                        ✅ Punched In at <span className="font-mono font-bold">{punchInTime}</span>
                      </div>
                      <button
                        onClick={handlePunchOut}
                        className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Clock className="w-4 h-4" />
                        <span>Punch Out (End Day)</span>
                      </button>
                    </div>
                  )}

                  {punchStatus === 'punched_out' && (
                    <div className="p-3 rounded-2xl bg-[#fdfbf8] border border-[#ece4d8] text-xs text-slate-600">
                      <p className="font-bold text-slate-800">🎉 Shift Completed Today!</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        In: {punchInTime} &bull; Out: {punchOutTime}
                      </p>
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* Achievements & Certifications Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Achievements Showcase Card */}
              <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-extrabold text-slate-900">My Achievements & Honors</h2>
                      <p className="text-xs text-slate-400">Recognitions awarded by management</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                    3 Badges
                  </span>
                </div>

                <div className="space-y-3">
                  {achievements.map((ach) => (
                    <div
                      key={ach.id}
                      className="p-3.5 rounded-2xl bg-[#fdfbf8] border border-[#ece4d8] flex items-start gap-3.5 hover:border-amber-300 transition-all"
                    >
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${ach.badgeColor} text-white flex items-center justify-center font-bold text-base shrink-0 shadow-sm`}>
                        🏆
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-xs text-slate-900">{ach.title}</h3>
                          <span className="text-[10px] font-semibold text-slate-400">{ach.date}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{ach.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Certifications Card */}
              <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-base font-extrabold text-slate-900">Verified Certifications</h2>
                        <p className="text-xs text-slate-400">Industry credentials and qualifications</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTab('learning')}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      View All &rarr;
                    </button>
                  </div>

                  <div className="space-y-3">
                    {certifications.map((cert) => (
                      <div
                        key={cert.id}
                        className="p-3.5 rounded-2xl bg-[#fdfbf8] border border-[#ece4d8] flex items-center justify-between"
                      >
                        <div className="space-y-0.5">
                          <h3 className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                            <span>{cert.title}</span>
                            <span className="text-blue-600 text-[11px]">✓</span>
                          </h3>
                          <p className="text-[11px] text-slate-500">{cert.issuer} &bull; Issued {cert.issueDate}</p>
                          <p className="text-[10px] font-mono text-slate-400">ID: {cert.credentialId}</p>
                        </div>
                        <span className="px-2 py-1 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Verified
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#f1ebe0] bg-[#fbf9f5] -mx-6 -mb-6 p-4 rounded-b-3xl flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    <span>2 courses currently in progress</span>
                  </div>
                  <button
                    onClick={() => setActiveTab('learning')}
                    className="text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                  >
                    Continue Learning
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ================= TAB 2: LEARNING & CERTIFICATIONS ================= */}
        {activeTab === 'learning' && (
          <div className="space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-[#ece6dc] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Learning, Upskilling & Certifications</h2>
                <p className="text-xs text-slate-500">Track your company sponsored career progression courses</p>
              </div>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>Add External Certificate</span>
              </button>
            </div>

            {/* Active Courses List */}
            <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="text-base font-extrabold text-slate-900">In-Progress Learning Tracks</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeCourses.map((crs) => (
                  <div key={crs.id} className="p-5 rounded-2xl bg-[#fdfbf8] border border-[#ece4d8] space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{crs.platform}</span>
                        <h4 className="font-bold text-sm text-slate-900 mt-0.5">{crs.title}</h4>
                      </div>
                      <span className="text-xs font-bold font-mono text-slate-700">{crs.progress}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full transition-all duration-500"
                        style={{ width: `${crs.progress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                      <span>{crs.completedModules} of {crs.totalModules} modules finished</span>
                      <button className="text-blue-600 font-bold hover:underline flex items-center gap-1 cursor-pointer">
                        <span>Resume</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Earned Certificates */}
            <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="text-base font-extrabold text-slate-900">Completed & Verified Certificates</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <div key={cert.id} className="p-5 rounded-2xl bg-[#fdfbf8] border border-[#ece4d8] flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        Official Credential
                      </span>
                      <h4 className="font-extrabold text-sm text-slate-900 mt-2">{cert.title}</h4>
                      <p className="text-xs text-slate-500">{cert.issuer} &bull; Issued {cert.issueDate}</p>
                      <p className="text-[11px] font-mono text-slate-400 mt-1">License: {cert.credentialId}</p>
                    </div>
                    <button className="px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl shadow-xs cursor-pointer">
                      Download PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 3: LEAVES & TIME OFF ================= */}
        {activeTab === 'leaves' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left 1 Col: Apply Leave Form */}
            <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs space-y-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Apply for Time Off</h2>
                <p className="text-xs text-slate-500">Submit requests for HR review</p>
              </div>

              {leaveSuccessMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                  {leaveSuccessMsg}
                </div>
              )}

              <form onSubmit={handleApplyLeave} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Leave Category</label>
                  <select
                    value={leaveForm.leaveType}
                    onChange={(e) => setLeaveForm({ ...leaveForm, leaveType: e.target.value })}
                    className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl font-semibold"
                  >
                    <option value="Casual Leave">Casual Leave (14 left)</option>
                    <option value="Sick Leave">Sick / Medical Leave (10 left)</option>
                    <option value="Paid Vacation">Paid Vacation (8 left)</option>
                    <option value="Emergency Leave">Emergency Leave</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Start Date *</label>
                    <input
                      type="date"
                      required
                      value={leaveForm.startDate}
                      onChange={(e) => setLeaveForm({ ...leaveForm, startDate: e.target.value })}
                      className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">End Date *</label>
                    <input
                      type="date"
                      required
                      value={leaveForm.endDate}
                      onChange={(e) => setLeaveForm({ ...leaveForm, endDate: e.target.value })}
                      className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Reason for Leave *</label>
                  <textarea
                    rows={3}
                    required
                    value={leaveForm.reason}
                    onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                    placeholder="Briefly state your purpose..."
                    className="w-full p-2.5 bg-[#fdfbf8] border border-[#ded7cc] rounded-xl font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Leave Application</span>
                </button>
              </form>
            </div>

            {/* Right 2 Cols: My Leaves History */}
            <div className="lg:col-span-2 bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs space-y-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">My Leave Applications History</h2>
                <p className="text-xs text-slate-500">Track real-time approval status from HR</p>
              </div>

              <div className="space-y-3">
                {myLeaves.map((l) => (
                  <div
                    key={l.id}
                    className="p-4 rounded-2xl bg-[#fdfbf8] border border-[#ece4d8] flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">{l.type}</span>
                        <span className="text-xs text-slate-400 font-mono">({l.dates})</span>
                      </div>
                      <p className="text-xs text-slate-600 italic">"{l.reason}"</p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                        l.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : l.status === 'Rejected'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {l.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 4: ATTENDANCE LOG ================= */}
        {activeTab === 'attendance' && (
          <div className="bg-white border border-[#ece6dc] rounded-3xl p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">My Monthly Punch Records</h2>
              <p className="text-xs text-slate-500">Summary of timestamps and recorded work hours</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-[#f7f3eb] text-slate-600 uppercase font-bold text-[10px] tracking-wider border-b border-[#ece4d8]">
                  <tr>
                    <th className="py-3.5 px-4 rounded-l-xl">Date</th>
                    <th className="py-3.5 px-4">Punch In</th>
                    <th className="py-3.5 px-4">Punch Out</th>
                    <th className="py-3.5 px-4">Total Hours</th>
                    <th className="py-3.5 px-4 rounded-r-xl">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1ebe0]">
                  <tr className="hover:bg-[#faf7f2]">
                    <td className="py-4 px-4 font-bold text-slate-900">Today (Sep 2)</td>
                    <td className="py-4 px-4 font-mono text-blue-700 font-bold">
                      {punchInTime || '09:45 AM'}
                    </td>
                    <td className="py-4 px-4 font-mono text-slate-500">
                      {punchOutTime || 'Active Shift'}
                    </td>
                    <td className="py-4 px-4 font-semibold">In Progress</td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Present
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-[#faf7f2]">
                    <td className="py-4 px-4 font-bold text-slate-900">Yesterday (Sep 1)</td>
                    <td className="py-4 px-4 font-mono text-slate-700">09:30 AM</td>
                    <td className="py-4 px-4 font-mono text-slate-700">06:35 PM</td>
                    <td className="py-4 px-4 font-semibold">9.08 hrs</td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Present
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

    </div>
  );
};

export default EmpDashboard;

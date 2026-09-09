# 🏢 MERN Stack HRMS & Employee Portal

A modern, full-stack **Human Resource Management System (HRMS)** and **Employee Self-Service Portal** built with MongoDB, Express.js, React.js, and Node.js, styled with Tailwind CSS in an elegant **White & Beige with Blue Accents** aesthetic.

---

## 🌟 Key Features

### 👔 HR & Admin Dashboard
- **Executive Analytics:** Live counts for total headcount, active vs on-leave staff, and attendance percentage.
- **Leave Management:** 1-Click Approve/Reject workflow with real-time status updates.
- **Staff Directory:** Comprehensive employee management with integrated **🏆 Achievements** and **🎓 Certifications & Learning tracks**.
- **Organization Notices:** Broadcast urgent and normal announcements across the company.

### 👨‍💼 Employee Self-Service Hub
- **Daily Attendance:** Real-time digital clock with **Punch In** & **Punch Out** recording.
- **Achievements & Badges:** Showcase of management honors and recognitions.
- **Learning & Upskilling:** Live progress bars on active courses + verified license credentials.
- **Leave Applications:** Apply for casual, medical, or emergency leaves with history tracker.

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express.js, JSON Web Tokens (JWT), bcryptjs
- **Database:** MongoDB (Mongoose ODM)

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/mern-employee-portal.git
cd mern-employee-portal
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env     # (On Windows: copy .env.example .env)
npm run seed             # Seeds initial demo data (Admin & Employees)
npm start                # Runs backend on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev              # Runs frontend on http://localhost:3000
```

---

## 🔑 Default Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **HR Admin** | `admin@company.com` | `admin123` |
| **Employee** | `rahul@company.com` | `password123` |

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).

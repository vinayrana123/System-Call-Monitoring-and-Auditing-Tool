# 🖥️ System Call Monitor

A Node.js + Express + MongoDB security dashboard for real-time system call monitoring, process auditing, and threat detection.

---

## 📁 Project Structure

```
system-call-monitor/
├── index.js                    ← Entry point (npm start runs this)
├── server.js                   ← Alias of index.js
├── package.json
├── .env
├── README.md
│
├── config/
│   └── db.js
│
├── routes/
│   ├── auth.js
│   ├── alerts.js
│   ├── dashboard.js
│   ├── logs.js
│   ├── monitoring.js
│   ├── processes.js
│   ├── reports.js
│   ├── settings.js
│   ├── simulation.js
│   └── syscalls.js
│
├── controllers/
│   ├── authController.js
│   ├── boardController.js
│   ├── logController.js
│   ├── monitoringController.js
│   ├── reportController.js
│   └── simulationController.js
│
├── models/
│   ├── Alert.js
│   ├── Log.js
│   ├── Process.js
│   └── User.js
│
├── middleware/
│   └── authMiddleware.js
│
└── public/
    ├── index.html
    ├── login.html
    ├── register.html
    ├── dashboard.html
    ├── logs.html
    ├── monitoring.html
    ├── reports.html
    ├── settings.html
    ├── css/style.css
    └── js/script.js
```

---

## Prerequisites

- Node.js >= 18  (https://nodejs.org)
- MongoDB >= 6   (https://www.mongodb.com/try/download/community)

---

## Setup & Run on Windows

### 1. Start MongoDB

```
net start MongoDB
```

Or manually:

```
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath C:\data\db
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Server

```bash
npm start
```

Expected output:

```
✅ Server running on http://localhost:5000
MongoDB connected: 127.0.0.1
```

### 4. Open the App

http://localhost:5000

---

## Environment Variables (.env)

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/syscallmonitor
JWT_SECRET=secret123
```

Change JWT_SECRET to something strong in production.

---

## API Quick Reference

All routes except /api/auth/register and /api/auth/login require:
  Authorization: Bearer <token>

Auth
  POST  /api/auth/register
  POST  /api/auth/login
  GET   /api/auth/profile

Logs
  GET   /api/logs
  GET   /api/logs/export/csv

Processes
  GET   /api/processes
  GET   /api/processes/suspicious
  DELETE /api/processes/:pid

Alerts
  GET   /api/alerts
  GET   /api/alerts/count
  PUT   /api/alerts/:id/acknowledge
  PUT   /api/alerts/acknowledge-all
  DELETE /api/alerts/:id

Syscalls
  GET   /api/syscalls/stats
  GET   /api/syscalls/recent
  GET   /api/syscalls/threats

Simulation
  GET   /api/simulation/scenarios
  POST  /api/simulation/run
  DELETE /api/simulation/reset

Dashboard
  GET   /api/dashboard/stats

Reports
  GET   /api/reports

Settings
  GET   /api/settings
  PUT   /api/settings/password

---

## Development Mode

```bash
npm run dev
```

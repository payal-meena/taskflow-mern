# TaskFlow — Collaborative Sprint & Task Management Workspace

A full-stack Kanban task management application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js) featuring JWT authentication, Role-Based Access Control (Admin/Member), and server-side query filtering.

## Live Links
- **Live Frontend (Vercel):** `[https://your-vercel-app.vercel.app](https://taskflow-mern-ashy.vercel.app/)`
- **Backend API (Render):** `[https://your-render-api.onrender.com](https://taskflow-api-r3he.onrender.com)`

---

## Key Features
- **Secure Authentication:** User registration and login using **JWT (JSON Web Tokens)** and **bcrypt** password hashing.
- **Role-Based Access Control (RBAC):** Supports `Admin` and `Member` roles—only admins or task creators can delete tasks.
- **Interactive Kanban Board:** Organize tasks across **To-Do**, **In-Progress**, and **Completed** workflows with instant status updates.
- **Server-Side Search & Filtering:** Filter tasks by priority (`High`, `Medium`, `Low`) and search by title via MongoDB regex queries backed by compound indexing (`createdBy`, `status`, `priority`).
- **Team Assignment:** Assign tasks to registered workspace members with due dates and real-time sprint progress metrics.

---

## Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, React Router, Axios, Lucide Icons
- **Backend:** Node.js, Express.js (ES Modules), Mongoose ODM
- **Database:** MongoDB Atlas
- **Security:** JWT Bearer Authentication, Bcryptjs, CORS

---

## Project Structure
```text
taskflow-mern/
├── backend/
│   ├── config/         # MongoDB connection
│   ├── controllers/    # Auth & Task business logic
│   ├── middleware/     # JWT verification & RBAC
│   ├── models/         # Mongoose schemas & compound indexes
│   ├── routes/         # REST API routes
│   └── server.js       # Express app entry point
├── frontend/
│   ├── src/
│   │   ├── api/        # Axios instance with token interceptor
│   │   ├── components/ # Navbar, TaskCard, TaskModal
│   │   ├── context/    # Global Auth state
│   │   └── pages/      # Login, Register, Kanban Dashboard
└── README.md
```

---

## API Endpoints

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user (`member` or `admin`) | Public |
| `POST` | `/api/auth/login` | Authenticate user & return JWT | Public |
| `GET` | `/api/auth/users` | Fetch all workspace members | Protected |
| `GET` | `/api/tasks` | Get tasks (supports `?search=&status=&priority=`) | Protected |
| `POST` | `/api/tasks` | Create a new task | Protected |
| `PUT` | `/api/tasks/:id` | Update task details or status | Protected |
| `DELETE` | `/api/tasks/:id` | Delete a task | Admin / Creator |

---

## Local Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/payal-meena/taskflow-mern.git
cd taskflow-mern
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/`:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal in the root directory:
```bash
cd frontend
npm install
npm run dev
```

---

## Author
**Payal Meena**
- GitHub: https://github.com/payal-meena
- LinkedIn: https://linkedin.com/in/payal-meena17

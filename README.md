# 🎓 Student Task Manager API

A complete REST API built with **Node.js**, **Express**, **MongoDB**, and **JWT Authentication**.
Perfect for learning backend development and showcasing in internship interviews!

---

## 📁 Project Structure

```
task-manager-api/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── authController.js      # Register, Login, Profile logic
│   └── taskController.js      # CRUD task logic
├── middleware/
│   └── authMiddleware.js      # JWT token verification
├── models/
│   ├── User.js                # User schema (MongoDB)
│   └── Task.js                # Task schema (MongoDB)
├── routes/
│   ├── authRoutes.js          # Auth endpoints
│   └── taskRoutes.js          # Task endpoints
├── .env                       # Environment variables (edit this!)
├── .env.example               # Sample env file
├── .gitignore
├── package.json
└── server.js                  # Entry point
```

---

## ⚙️ Setup Instructions

### Step 1: Install Node.js
Download from https://nodejs.org (LTS version)

### Step 2: Create MongoDB Atlas Account (Free)
1. Go to https://cloud.mongodb.com
2. Sign up for free
3. Create a new Project → Create a Cluster (free tier M0)
4. Click **Connect** → **Connect your application**
5. Copy the connection string — it looks like:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/taskmanagerdb
   ```

### Step 3: Configure Environment Variables
Open the `.env` file and replace with your values:
```
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/taskmanagerdb
JWT_SECRET=any_random_long_string_here
PORT=5000
```

### Step 4: Install Dependencies
```bash
npm install
```

### Step 5: Run the Server
```bash
# Development (auto-restarts on file changes)
npm run dev

# Production
npm start
```

You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
```

---

## 📡 API Endpoints

### 🔐 Auth Routes (Public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login and get token |
| GET | `/api/auth/me` | Get my profile *(Protected)* |

### ✅ Task Routes (All Protected — need JWT token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Get all my tasks |
| GET | `/api/tasks/:id` | Get one task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

---

## 🧪 Testing the API (using Postman or Thunder Client)

### 1. Register a User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

### 2. Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "123456"
}
```
📌 Copy the `token` from the response — you need it for task routes.

### 3. Create a Task (add token in header)
```
POST http://localhost:5000/api/tasks
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "title": "Complete Node.js assignment",
  "description": "Build the task manager project",
  "priority": "high",
  "status": "in-progress",
  "dueDate": "2024-08-01"
}
```

### 4. Get All Tasks
```
GET http://localhost:5000/api/tasks
Authorization: Bearer YOUR_TOKEN_HERE
```

### 5. Update a Task
```
PUT http://localhost:5000/api/tasks/TASK_ID_HERE
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "status": "completed"
}
```

### 6. Delete a Task
```
DELETE http://localhost:5000/api/tasks/TASK_ID_HERE
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 🛠️ Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Atlas)
- **ODM**: Mongoose
- **Auth**: JWT (jsonwebtoken)
- **Security**: bcryptjs (password hashing)
- **Config**: dotenv

---

## 📌 Key Concepts You'll Learn
- REST API design
- MongoDB Atlas setup and Mongoose schemas
- Password hashing with bcrypt
- JWT authentication flow
- Protected routes with middleware
- MVC architecture (Models, Controllers, Routes)

---

## 🚀 Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Student Task Manager API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/task-manager-api.git
git push -u origin main
```

---

Built for internship portfolio 💼 | Good luck! 🎯

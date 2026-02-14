# 🎓 Grading System

A modern, full-stack grading system with a seamless backend experience and beautiful React-based UI.

## ✨ Features

### Backend
- **RESTful API** with standardized endpoints
- **JWT Authentication** with role-based access control (Admin, Professor, Student)
- **Sequelize ORM** for database operations
- **Input Validation** with consistent error handling
- **Modular Architecture** - Controllers, Services, Routes pattern
- **Environment Configuration** for secure deployment

### Frontend
- **Modern React SPA** with Vite
- **Tailwind CSS** for beautiful, responsive design
- **Role-Based UI** showing relevant options per user type
- **Real-time Updates** with toast notifications
- **Responsive Layout** with sidebar navigation
- **Interactive Components** - Modals, Cards, Tables

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MySQL database
- npm or yarn

### Backend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

3. **Set up database:**
   Create a MySQL database named `grading_sys` (or update the name in `.env`).

4. **Start the backend server:**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

The API will be available at `http://localhost:3000`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   npm run frontend:install
   cd frontend
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run frontend
   # or from frontend directory
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

### Production Build

1. **Build the frontend:**
   ```bash
   npm run frontend:build
   ```

2. **Start the backend** (serves both API and frontend):
   ```bash
   NODE_ENV=production npm start
   ```

## 📁 Project Structure

```
Grading-System/
├── backend/
│   ├── controllers/          # Request handlers
│   ├── services/             # Business logic
│   ├── routes/               # API routes
│   ├── middleware/           # Auth, validation, error handling
│   └── ...
├── frontend/                 # React + Vite SPA
│   ├── src/
│   │   ├── api/              # API client
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── contexts/         # React contexts (Auth)
│   │   └── styles/           # Theme & styles
│   └── ...
├── connections.js            # Database connection
├── classes.js                # Sequelize models
└── web_server.js             # Express server
```

## 🔐 API Endpoints

Base URL: `/api/v1`

### Authentication
- `POST /auth/login` - Login and get JWT token
- `GET /users/me` - Get current user info

### Users (Admin only)
- `GET /users/students` - Get all students
- `GET /users/professors` - Get all professors
- `GET /users/admins` - Get all admins
- `GET /users/:user_id` - Get user by ID
- `POST /users` - Create new user
- `DELETE /users/:user_id` - Delete user

### Courses
- `GET /courses` - Get all courses
- `GET /courses/:course_id` - Get course details
- `GET /courses/:course_id/rating` - Get course rating
- `POST /courses` - Create course (Admin)
- `DELETE /courses/:course_id` - Delete course (Admin)

### Students
- `GET /students/:user_id/grades` - Get student grades
- `PATCH /students/grades` - Assign grade (Professor)
- `PATCH /students/ratings` - Rate course (Student)
- `PUT /students/courses` - Register for course (Student)
- `DELETE /students/courses` - Unregister from course

## 👤 User Roles

### Admin
- Manage all users (create, delete)
- Manage all courses (create, delete)
- View all student grades
- System-wide statistics

### Professor
- View assigned courses
- Assign and update student grades
- View student information

### Student
- Browse and enroll in courses
- View own grades
- Rate courses
- Unregister from ungraded courses

## 🎨 UI Features

- **Dashboard** with role-based statistics
- **Course Management** with search and filtering
- **Gradebook** for professors
- **User Management** for admins
- **Responsive Design** - works on desktop, tablet, and mobile
- **Toast Notifications** for feedback
- **Modal Dialogs** for forms
- **Loading States** for better UX

## 🛠️ Tech Stack

### Backend
- Node.js with Express.js
- Sequelize ORM
- MySQL database
- JWT for authentication
- Morgan for logging
- CORS for cross-origin support

### Frontend
- React 18
- React Router 6
- Vite (build tool)
- Tailwind CSS
- Axios for API calls
- Lucide React (icons)

## 📝 Environment Variables

See `.env.example` for required variables:
- `DB_NAME` - Database name
- `DB_USER` - Database username
- `DB_PASSWORD` - Database password
- `DB_HOST` - Database host
- `ACCESS_SECRET` - JWT secret key
- `PORT` - Server port
- `NODE_ENV` - Environment (development/production)

## 🔒 Security

- Passwords stored securely (consider bcrypt in production)
- JWT token-based authentication
- Role-based access control (RBAC)
- Input validation on all endpoints
- CORS configuration
- Error handling without exposing sensitive data

## 📄 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

For support, please open an issue in the repository.
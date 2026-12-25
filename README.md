# Employee Management System (EMS)

## 📋 Overview
A comprehensive web application for managing employee data, departmental information, and various HR processes within an organization. This full-stack solution features a React-based frontend and Node.js backend with MySQL database support.

**Live demo:** [ems.shayannoorullah.tech](https://ems.shayannoorullah.tech)

The hosted demo runs entirely in the browser with sample company data, so you can sign in and try every screen without installing anything. Changes you make are saved in your own browser only.

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@northwind.demo | demo1234 |
| Employee | ayesha.khan@northwind.demo | demo1234 |

![EMS1](https://github.com/user-attachments/assets/bb4843ee-e0ed-4735-ab01-1bcddd7d8990)


![EMS2](https://github.com/user-attachments/assets/4ccfe7d2-9ef9-4f0a-9835-abdc25308550)

## ✨ Features
- **User Authentication**
  - Separate login portals for administrators and employees
  - JWT-based authentication and authorization

- **Employee Management**
  - Add, view, edit, and delete employee records
  - Employee profile management with personal and professional details
  - Employee search and filtering capabilities

- **Department & Position Management**
  - Create and manage departments and job positions
  - Assign employees to departments and positions

- **HR Functions**
  - **Attendance Tracking**: Record and monitor employee attendance
  - **Leave Management**: Apply for, approve, and track employee leaves
  - **Payroll Management**: Process and manage employee salaries and benefits
  - **Performance Reviews**: Conduct and store employee performance evaluations
  - **Training Management**: Schedule and track employee training programs
  - **Benefits Administration**: Manage employee benefits packages

- **Project Management**
  - Create and assign projects to employees
  - Manage project tasks and deadlines
  - Track project progress

- **Meetings Management**
  - Schedule and manage company meetings
  - Track attendance and meeting outcomes

- **Disciplinary Actions**
  - Record and track disciplinary incidents
  - Manage follow-up actions and resolutions

## 🏗️ Architecture

### Frontend
- Built with React (v18.3.1) using Vite as the build tool
- Utilizes React Router for navigation
- Bootstrap for responsive UI components
- Axios for API communication

### Backend
- Node.js with Express framework
- JWT for authentication
- MySQL database for data persistence
- RESTful API architecture
- CORS support for cross-origin requests

### Database
- MySQL relational database
- Structured schema for all system entities

## ⚙️ Installation

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm (v6 or higher)

### Setup Instructions

#### 1. Clone the repository
```bash
git clone https://github.com/ShayanNoorullah/EmployeeManagementSystemWebApp.git
cd EmployeeManagementSystemWebApp
```

#### 2. Set up the Database
- Import the SQL schema from the `SQL Schema/employeems.sql` file to your MySQL server

#### 3. Set up the Backend
```bash
cd Server
npm install
# Optional settings: DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET,
# CLIENT_ORIGIN (comma-separated allowed origins) and PORT
npm start
```

#### 4. Set up the Frontend
```bash
cd ../EmployeeMS
npm install
npm run dev
```
Set `VITE_API_URL` if the API runs somewhere other than `http://localhost:3000`. To run the frontend on its own with sample data, start it with `VITE_DEMO=true npm run dev`.

#### 5. Access the Application
- The backend server will run on http://localhost:3000
- The frontend development server will run on http://localhost:5173

## 🖥️ Usage
1. Navigate to the application URL in your browser
2. Use the admin login portal (http://localhost:5173/adminlogin) to access administrative functions
3. Use the employee login portal (http://localhost:5173/employee_login) for employee access

## 📊 API Endpoints
- `/auth`: Authentication routes
- `/employee`: Employee management routes

## 🔒 Security
- JWT token-based authentication
- Password hashing using bcrypt
- Role-based access control

## 👥 Contributors
- [Shayan Noorullah](https://github.com/ShayanNoorullah)

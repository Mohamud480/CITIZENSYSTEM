# Citizen Registration System

## Project Title
**Online Citizen Registration and Management System**

A comprehensive web-based application for citizen registration and administration, built with PHP and MySQL as part of the Web Application Development course.

---

## Project Description

This system provides a complete solution for managing citizen registrations online. It features separate interfaces for citizens and administrators, allowing citizens to register and manage their profiles, while administrators can view, edit, and manage all citizen records. The system includes secure authentication, session management, profile picture uploads, and comprehensive reporting features.

---

## Technologies Used

### Frontend Technologies
- **HTML5** - Structure and markup
- **CSS3** - Styling and layout (External CSS file included)
- **JavaScript (ES6+)** - Client-side interactivity
- **React 18** - Modern UI framework with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing

### Backend Technologies
- **PHP 7.4+** - Server-side scripting
- **MySQL** - Relational database management
- **RESTful API** - API architecture

### Development Tools
- **Vite** - Build tool and dev server
- **npm** - Package manager
- **Git** - Version control

---

## Group Members

**Course Project - Web Application Development**

*Note: Update this section with actual group member names*

---

## Features Implemented

### 1. Authentication & Security
- ✅ User login system (Citizen/Admin)
- ✅ Secure password hashing (bcrypt)
- ✅ **Session management with 5-minute timeout**
- ✅ **Cookie implementation with "Remember Me" feature**
- ✅ Protected routes based on user roles
- ✅ **Forgot Password functionality**

### 2. Registration System
- ✅ Complete citizen registration form
- ✅ Email verification workflow
- ✅ **Profile picture upload** (JPEG, PNG, GIF - max 5MB)
- ✅ Duplicate prevention (ID number & email)
- ✅ Form validation

### 3. User Dashboard
- ✅ View personal profile
- ✅ Edit profile information
- ✅ View registration status
- ✅ Display profile picture

### 4. Admin Dashboard
- ✅ View all registered citizens
- ✅ Edit citizen records
- ✅ Delete citizen records
- ✅ Generate reports (All, Active, Pending, Date Range)
- ✅ View detailed citizen information

### 5. Database Features
- ✅ MySQL database with proper schema
- ✅ Foreign key relationships
- ✅ Indexed fields for performance
- ✅ Data integrity constraints

### 6. Code Quality
- ✅ **External CSS file** (`assets/css/style.css`)
- ✅ **Public Home Page** (`index.php`) with:
  - Header
  - Horizontal navigation menu
  - Left sidebar
  - Content area
  - Footer
- ✅ **PHP comments** throughout codebase
- ✅ Proper use of variables, loops, and functions
- ✅ Include/require files for code organization

---

## Project Structure

```
citizenapp/
├── api/                          # PHP Backend API
│   ├── auth/                    # Authentication endpoints
│   │   ├── login.php
│   │   ├── register.php
│   │   ├── logout.php
│   │   ├── check_session.php
│   │   └── forgot_password.php
│   ├── citizens/                # Citizen management
│   │   ├── get_all.php
│   │   ├── get_one.php
│   │   ├── update.php
│   │   ├── delete.php
│   │   └── reports.php
│   ├── user/                    # User profile
│   │   └── profile.php
│   ├── upload/                  # File upload
│   │   └── upload_image.php
│   ├── config/                  # Configuration
│   │   └── database.php
│   ├── database/                # Database schema
│   │   └── schema.sql
│   └── uploads/                 # Uploaded files
│       └── profile_pictures/
├── assets/                      # Static assets
│   └── css/
│       └── style.css           # External CSS file
├── src/                         # React Frontend
│   ├── components/             # React components
│   ├── context/                # Context providers
│   ├── utils/                  # Utility functions
│   └── main.jsx                # Entry point
├── index.php                    # Public home page
├── package.json                 # Node dependencies
├── vite.config.js              # Vite configuration
└── README.md                    # This file
```

---

## Installation & Setup Instructions

### Prerequisites
1. **XAMPP, WAMP, or MAMP** (PHP 7.4+ and MySQL)
2. **Node.js** (v16 or higher)
3. **npm** (comes with Node.js)

### Step 1: Clone or Download Project
```bash
# If using Git
git clone <repository-url>
cd citizenapp

# Or extract the project folder to your web server directory
# For XAMPP: C:\xampp\htdocs\citizenapp
# For WAMP: C:\wamp64\www\citizenapp
```

### Step 2: Database Setup

1. **Start MySQL Server** (via XAMPP/WAMP/MAMP control panel)

2. **Create Database:**
   - Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
   - Click on "Import" tab
   - Select file: `api/database/schema.sql`
   - Click "Go" to import

   **OR** manually run the SQL commands in `api/database/schema.sql`

3. **Configure Database Connection:**
   - Open `api/config/database.php`
   - Update database credentials if needed:
     ```php
     define('DB_HOST', 'localhost');
     define('DB_USER', 'root');
     define('DB_PASS', '');  // Your MySQL password
     define('DB_NAME', 'citizen_registration');
     ```

### Step 3: Configure API URL

1. Open `src/utils/api.js`
2. Update `API_BASE_URL` to match your server setup:
   ```javascript
   const API_BASE_URL = 'http://localhost/citizenapp/api';
   ```
   - For XAMPP: `http://localhost/citizenapp/api`
   - Adjust path according to your setup

### Step 4: Install Frontend Dependencies

```bash
# Navigate to project directory
cd citizenapp

# Install npm packages
npm install
```

### Step 5: Start Servers

1. **Start Apache** (from XAMPP/WAMP/MAMP control panel)
2. **Start MySQL** (from XAMPP/WAMP/MAMP control panel)
3. **Start Frontend Dev Server:**
   ```bash
   npm run dev
   ```

### Step 6: Access the Application

- **React Frontend:** `http://localhost:5173` (or port shown in terminal)
- **Public PHP Home Page:** `http://localhost/citizenapp/index.php`
- **API Endpoints:** `http://localhost/citizenapp/api/`

---

## Default Login Credentials

### Administrator
- **Username:** `admin`
- **Password:** `admin123`
- **User Type:** Admin

### Citizen Users
- Register a new account through the registration form
- Default password is your ID number (as set during registration)

---

## Usage Instructions

### For Citizens

1. **Registration:**
   - Click "Register" on the home page
   - Fill in all required fields
   - Upload a profile picture (optional)
   - Complete email verification
   - Submit registration

2. **Login:**
   - Click "Login" on the home page
   - Enter username and password
   - Select "Citizen" as user type
   - Optionally check "Remember Me" to stay logged in
   - Click "Login"

3. **Dashboard:**
   - View your profile information
   - Check registration status
   - Edit your profile (name, email, phone, address)
   - View your profile picture

### For Administrators

1. **Login:**
   - Click "Login" on the home page
   - Enter admin credentials
   - Select "Admin" as user type
   - Click "Login"

2. **Admin Dashboard:**
   - View all registered citizens
   - Edit citizen information
   - Delete citizen records
   - Generate reports
   - Filter by status or date range

### Session Management

- Sessions automatically expire after **5 minutes of inactivity**
- Users are redirected to login page when session expires
- "Remember Me" option stores login in cookies for 30 days

---

## API Endpoints

### Authentication
- `POST /api/auth/login.php` - User login
- `POST /api/auth/register.php` - Citizen registration
- `POST /api/auth/logout.php` - User logout
- `GET /api/auth/check_session.php` - Check session validity
- `POST /api/auth/forgot_password.php` - Password reset request

### Citizens (Admin)
- `GET /api/citizens/get_all.php` - Get all citizens
- `GET /api/citizens/get_one.php?id={id}` - Get single citizen
- `PUT /api/citizens/update.php` - Update citizen
- `DELETE /api/citizens/delete.php` - Delete citizen
- `POST /api/citizens/reports.php` - Generate reports

### User Profile
- `GET /api/user/profile.php?userId={id}` - Get user profile
- `PUT /api/user/profile.php` - Update user profile

### File Upload
- `POST /api/upload/upload_image.php` - Upload profile picture

---

## Key Features Demonstrated

### PHP Concepts
- ✅ Variables and data types
- ✅ Loops (foreach, while)
- ✅ Functions (user-defined and built-in)
- ✅ Conditional statements (if-else, switch)
- ✅ Arrays and array functions
- ✅ String manipulation
- ✅ File handling
- ✅ Session management
- ✅ Cookie handling
- ✅ Database operations (mysqli)
- ✅ Prepared statements (SQL injection prevention)
- ✅ Error handling

### MySQL Concepts
- ✅ Database creation
- ✅ Table creation with constraints
- ✅ Foreign keys
- ✅ Indexes
- ✅ Data types
- ✅ INSERT, SELECT, UPDATE, DELETE queries
- ✅ Prepared statements

### Web Development Concepts
- ✅ HTML5 structure
- ✅ External CSS file
- ✅ Form handling
- ✅ File uploads
- ✅ RESTful API design
- ✅ JSON data format
- ✅ CORS handling
- ✅ Responsive design

---

## Security Features

1. **Password Hashing:** Uses bcrypt algorithm
2. **SQL Injection Prevention:** Prepared statements throughout
3. **Session Security:** HttpOnly cookies, session timeout
4. **Input Validation:** Server-side validation for all inputs
5. **File Upload Security:** Type and size validation
6. **CORS Configuration:** Proper cross-origin resource sharing

---

## Troubleshooting

### Database Connection Errors
- Verify MySQL is running
- Check database credentials in `api/config/database.php`
- Ensure database `citizen_registration` exists

### API Not Found (404)
- Verify Apache is running
- Check file paths match your server setup
- Verify `.htaccess` file exists in `api/` directory

### CORS Errors
- Check `API_BASE_URL` in `src/utils/api.js`
- Verify CORS headers in `api/config/database.php`
- Check browser console for specific errors

### Session Issues
- Check PHP session configuration
- Verify session directory is writable
- Clear browser cookies and try again

---

## Future Enhancements

- Email service integration for verification
- Password reset via email
- Advanced search and filtering
- Bulk operations
- Audit logs
- Two-factor authentication
- PDF report generation
- Data export (CSV/Excel)

---

## Course Requirements Checklist

- ✅ PHP backend with MySQL database
- ✅ **Cookies implementation** (Remember Me feature)
- ✅ **Session management** (5-minute timeout)
- ✅ **Forgot Password page**
- ✅ **Profile picture upload**
- ✅ **External CSS file**
- ✅ **Public index.php** with required layout
- ✅ **README.md** documentation
- ✅ **PHP comments** throughout code
- ✅ Use of variables, loops, and functions
- ✅ Include/require files
- ✅ Proper code structure

---

## License

This project is developed for educational purposes as part of the Web Application Development course.

---

## Contact & Support

For issues or questions:
- Review the troubleshooting section
- Check error logs (Apache and MySQL)
- Review browser console for frontend errors

---

## Acknowledgments

- Built for Web Application Development Course
- Technologies: PHP, MySQL, React, HTML, CSS, JavaScript
- Course: Web Application Development - PHP & MySQL

---

**Last Updated:** 2024

**Version:** 1.0
# CITIZENSYSTEM
#   C I T I Z E N S Y S T E M  
 
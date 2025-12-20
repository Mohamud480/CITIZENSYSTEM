# Online Citizen Registration System

A modern, responsive frontend application for an Online Citizen Registration System built with React and Tailwind CSS.

## Features

- **User Authentication**: Separate login for citizens and admins with role-based access
- **Citizen Registration**: Complete registration form with email verification
- **User Dashboard**: Personal dashboard for citizens to view and update their information
- **Admin Dashboard**: Full admin panel with sidebar navigation, icons, and management tools
- **Email Verification**: Email verification process during registration
- **Notification System**: Real-time notifications for account changes and updates
- **Profile Settings**: Comprehensive profile settings for both users and admins
- **Fully Responsive**: Mobile-friendly design that adapts to all screen sizes
- **Modern UI**: Built with Tailwind CSS with beautiful, intuitive interface

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
citizenapp/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header with navigation
│   │   ├── HomePage.jsx        # Landing page
│   │   ├── LoginPage.jsx       # Login form
│   │   ├── RegistrationForm.jsx # Citizen registration
│   │   └── AdminDashboard.jsx  # Admin dashboard with sidebar
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind CSS imports
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## Technologies Used

- React 18
- React Router DOM
- Tailwind CSS 3
- Vite

## Design Specifications

All components follow the specified design guidelines:
- Blue primary color (#2563eb - blue-600)
- White text on blue backgrounds
- Rounded corners and shadows for modern look
- Full responsive design with mobile-first approach
- Flexbox and Grid layouts for proper alignment


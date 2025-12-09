# 🩹 VaxManage Portal - Vaccine Management System

A comprehensive web-based vaccination management system that enables users to book vaccination slots and allows administrators to manage vaccination drives efficiently. Built with Node.js, Express.js, and modern web technologies.

## 📋 Overview

VaxManage Portal is a full-stack web application designed to streamline the vaccination booking process. The system provides separate interfaces for regular users and administrators, making it easy to manage vaccination drives and appointments.

## ✨ Features

### 👤 User Features
- **User Registration & Authentication**: Secure registration and login system
- **Browse Vaccination Drives**: View available vaccination drives created by administrators
- **Book Vaccination Slots**: Select a drive and book your vaccination appointment
- **Manage Appointments**: View, edit, and delete your booked appointments
- **Dashboard Statistics**: See overview of available vaccines, booked slots, and nearby centers
- **Duplicate Prevention**: System prevents duplicate bookings for the same person and vaccine

### 🔐 Admin Features
- **Admin Authentication**: Secure admin login (Username: `admin`, Password: `admin123`)
- **Manage Vaccination Drives**: Add, edit, and delete vaccination drives
- **View All Bookings**: Monitor all user bookings across the system
- **Dashboard Analytics**: Track total drives, bookings, and active centers
- **Drive Management**: Set vaccine name, date, and center location for each drive

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **UI Framework**: Bootstrap 5.3.2
- **Icons**: Font Awesome 6.4.2
- **Data Storage**: Browser LocalStorage (client-side persistence)
- **Server**: Express.js RESTful API

## 📁 Project Structure

```
vaccine-management/
├── server.js              # Express.js server and API endpoints
├── package.json           # Project dependencies and scripts
├── login.html             # User/Admin login page
├── register.html          # User registration page
├── user_dashboard.html    # User dashboard interface
├── admin_dashboard.html   # Admin dashboard interface
├── admin_login.html       # Admin login page
├── script.js              # Frontend JavaScript logic
├── style.css              # Custom styles
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/vaccine-management.git
   cd vaccine-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3000`

4. **Access the application**
   - Open your browser and navigate to `http://localhost:3000`
   - You'll be redirected to the login page

## 🔑 Default Credentials

### Admin Login
- **Username**: `admin`
- **Password**: `admin123`

### User Registration
- Users need to register first before they can log in
- Click "New user? Register here" on the login page

## 📖 Usage Guide

### For Users:
1. Register a new account or login with existing credentials
2. Browse available vaccination drives on the dashboard
3. Click "Book Slot" to select a drive
4. Fill in your details and confirm the booking
5. View and manage your appointments from "My Appointments" section

### For Administrators:
1. Login with admin credentials
2. Navigate to "Add Drive" to create new vaccination drives
3. Fill in vaccine name, date, and center location
4. View all user bookings in "View Bookings" section
5. Monitor system statistics on the dashboard

## 🔌 API Endpoints

The Express.js server provides the following REST API endpoints:

- `GET /` - Serves the login page
- `GET /api/appointments` - Retrieve all appointments
- `POST /api/appointments` - Create a new appointment
- `DELETE /api/appointments/:id` - Delete an appointment by ID

## 💾 Data Storage

Currently, the application uses browser LocalStorage for data persistence:
- User accounts are stored in `localStorage.users`
- Vaccination drives are stored in `localStorage.drives`
- User appointments are stored in `localStorage.appointments_{username}`

**Note**: Data is stored locally in the browser and will be cleared if browser data is cleared.

## 🎨 Features in Detail

### User Dashboard
- **Home Section**: Overview with statistics cards
- **Book Slot Section**: Browse and select from available drives
- **My Appointments Section**: Manage personal bookings

### Admin Dashboard
- **Home Section**: System-wide statistics
- **Add Drive Section**: Create and manage vaccination drives
- **View Bookings Section**: Monitor all user bookings

## 🔒 Security Notes

- This is a demonstration project using client-side storage
- For production use, implement:
  - Server-side authentication
  - Database integration (MongoDB, PostgreSQL, etc.)
  - Password hashing (bcrypt)
  - Session management
  - HTTPS encryption
  - Input validation and sanitization

## 🚧 Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Email notifications for appointments
- [ ] SMS reminders
- [ ] Calendar integration
- [ ] Multi-language support
- [ ] Advanced search and filtering
- [ ] Export booking reports
- [ ] User profile management
- [ ] Password reset functionality
- [ ] Appointment cancellation with reasons

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Vaccine Management System - Developed for efficient vaccination drive management

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📞 Support

For support, please open an issue in the GitHub repository.

---

**Made with ❤️ for better vaccination management**


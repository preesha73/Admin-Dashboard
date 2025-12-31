# Admin Dashboard

A comprehensive MEAN stack admin dashboard with analytics, user management, and modern UI design.

## 🚀 Features

- **User Authentication**: JWT-based login and registration system
- **Role-Based Access**: Admin and user roles with different permissions
- **Analytics Dashboard**: Interactive charts showing active users, sign-ups, and sales data
- **User Management**: Admin panel for managing users and their roles
- **Modern UI**: Dark theme with responsive design using Angular Material
- **Real-time Charts**: Chart.js integration for data visualization
- **Responsive Design**: Mobile-friendly interface

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

### Frontend
- **Angular** - Framework
- **Angular Material** - UI component library
- **Chart.js** - Chart library
- **ng2-charts** - Angular Chart.js wrapper
- **SCSS** - Styling with CSS variables for theming

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/preesha73/Admin-Dashboard.git
cd Admin-Dashboard
```

### 2. Backend Setup
```bash
cd backend
npm install

# Seed the database with sample data
node seed.js

# Start the backend server
npm start
```
The backend will run on `http://localhost:5000`

### 3. Frontend Setup
```bash
cd frontend
npm install

# Start the Angular development server
ng serve
```
The frontend will run on `http://localhost:4200`

### 4. Access the Application
Open your browser and navigate to `http://localhost:4200`

## 👤 Default Admin Credentials

- **Email**: `admin@example.com`
- **Password**: `admin123`

## 📊 Sample Data

The application includes sample analytics data:
- **Active Users**: Trending from 150 to 280 over 5 days
- **Sign-ups**: Growing from 20 to 40
- **Sales**: Increasing from $750 to $1,400

## 🏗️ Project Structure

```
Admin-Dashboard/
├── backend/                 # Node.js/Express backend
│   ├── middleware/         # Authentication middleware
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── seed.js            # Database seeding script
│   └── server.js          # Main server file
├── frontend/               # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── admin/     # Admin panel component
│   │   │   ├── auth.ts    # Authentication service
│   │   │   ├── charts/    # Charts component
│   │   │   ├── dashboard/ # Dashboard component
│   │   │   ├── login/     # Login component
│   │   │   └── ...
│   │   └── styles.scss    # Global styles
└── README.md
```

## 🎨 Features Overview

### Authentication
- Secure JWT-based authentication
- Password hashing with bcrypt
- Protected routes with role-based access

### Dashboard
- Real-time analytics charts
- User activity metrics
- Sales performance visualization

### Admin Panel
- User management interface
- Role assignment (admin/user)
- User deletion capabilities

### UI/UX
- Modern dark theme
- Responsive design for all devices
- Smooth animations and transitions
- Material Design components

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Admin (Protected)
- `GET /api/admin/analytics` - Get analytics data
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user role

### Public
- `GET /api/analytics` - Get sample analytics data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

If you have any questions or issues, please open an issue on GitHub.

---

**Built with ❤️ using MEAN Stack**
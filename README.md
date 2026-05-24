# KSR COLLEGE Event Management System

A modern, full-stack event management system built for KSR College of Engineering with beautiful UI and comprehensive features.

## 🌟 Features

### For Students
- **Browse Events**: View events with beautiful category-based images
- **Event Registration**: Register for events with detailed forms
- **Sports Selection**: Choose specific sports for sports events (Cricket, Football, Volleyball, etc.)
- **Personal Dashboard**: Track registered events and attendance status
- **Responsive Design**: Works perfectly on all devices

### For Administrators
- **Complete CRUD Operations**: Create, Read, Update, Delete events
- **Event Management**: Full control over event details, categories, and images
- **Registration Tracking**: View all student registrations with detailed information
- **Category Management**: Organize events by Sports, Cultural, Technical, Academic categories
- **Advanced Dashboard**: Professional admin interface with analytics

## 🚀 Tech Stack

### Frontend
- **React 19** - Modern UI library
- **Vite** - Fast build tool
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client
- **React Router** - Navigation

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (with in-memory option for development)
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 🎨 Design Features

- **Light Theme**: Beautiful gradient backgrounds and glass morphism
- **Category Images**: Automatic image selection based on event categories
- **Responsive Layout**: Mobile-first design approach
- **Modern UI**: Glass cards, smooth animations, and professional styling
- **Accessibility**: WCAG compliant design patterns

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/ksr-college-events.git
cd ksr-college-events
```

### 2. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 3. Environment Setup

Create a `.env` file in the backend directory (optional - uses in-memory DB by default):
```env
MONGO_URI=mongodb://localhost:27017/ksr-events
JWT_SECRET=your-secret-key
PORT=5000
```

### 4. Run the Application

**Start Backend (Terminal 1):**
```bash
cd backend
npm start
```

**Start Frontend (Terminal 2):**
```bash
cd frontend
npm run dev
```

### 5. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## 👤 Default Admin Account

**Email**: `sanjeev15229@gmail.com`  
**Password**: `12345678`

## 🏗️ Project 
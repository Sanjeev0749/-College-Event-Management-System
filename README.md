# KSR College Event Management System

A comprehensive event management system for KSR College of Engineering with full CRUD operations, user authentication, and beautiful UI.

## 🎯 Features

### Admin Dashboard
- **Full CRUD Operations**: Create, Read, Update, Delete events
- **Event Management**: Categories (Sports, Cultural, Technical, Academic)
- **Registration Management**: View all student registrations
- **Sports Selection**: Manage sports events (Cricket, Football, Volleyball, etc.)
- **Image Support**: Upload event images
- **Capacity Management**: Set event limits

### Student Features
- **Event Browsing**: Beautiful cards with category-based images
- **Event Registration**: Easy registration process
- **Sports Selection**: Choose sports for sports events
- **Personal Dashboard**: View registered events
- **User Authentication**: Secure login/signup

### Design
- **Light Theme**: Beautiful gradient background
- **Glass Morphism UI**: Modern transparent design
- **Responsive**: Works on all devices
- **Smooth Animations**: Enhanced user experience

## 🔑 Admin Login

- **Email**: `sanjeev15229@gmail.com`
- **Password**: `12345678`

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Sanjeev0749/-College-Event-Management-System.git
   cd -College-Event-Management-System
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start Backend Server**
   ```bash
   cd ../backend
   npm start
   ```
   Backend will run on `http://localhost:5000`

5. **Start Frontend Server**
   ```bash
   cd ../frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

6. **Access the Application**
   Open `http://localhost:5173` in your browser

## 📁 Project Structure

```
├── backend/
│   ├── config/          # Database configuration
│   ├── middleware/      # Authentication middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   └── index.js         # Server entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # React context
│   │   ├── pages/       # Page components
│   │   └── assets/      # Static assets
│   └── public/          # Public files
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (with in-memory option)
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Router** - Routing
- **Lucide React** - Icons

## 🎨 UI Features

- **Glass Morphism Design**: Modern transparent cards
- **Gradient Backgrounds**: Beautiful color transitions
- **Category Images**: Auto-assigned based on event type
- **Hover Effects**: Interactive animations
- **Responsive Layout**: Mobile-friendly design

## 📊 Database Models

### User Model
- Name, Email, Password (hashed)
- Role: student, organizer, admin

### Event Model
- Title, Description, Date, Location
- Category, Image URL, Capacity
- Organizer reference

### Registration Model
- Student and Event references
- Register Number, Class, Phone
- Selected Sport (for sports events)
- Attendance status

## 🔐 Authentication

- JWT-based authentication
- Role-based access control
- Protected routes for admin functions
- Session management

## 🌐 Deployment Options

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify
1. Build frontend: `npm run build`
2. Deploy to Netlify
3. Configure backend separately

### Railway/Render
1. Deploy backend to Railway/Render
2. Deploy frontend to Vercel/Netlify
3. Update API URLs

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create event (admin)
- `PUT /api/events/:id` - Update event (admin/organizer)
- `DELETE /api/events/:id` - Delete event (admin)

### Registrations
- `POST /api/registrations/:eventId` - Register for event
- `GET /api/registrations/my-events/all` - Get user registrations
- `GET /api/registrations/event/:eventId` - Get event registrations (admin)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

**Sanjeev**
- GitHub: [@Sanjeev0749](https://github.com/Sanjeev0749)
- Email: sanjeev15229@gmail.com

## 🎓 About KSR College

KSR College of Engineering is committed to providing quality education and fostering innovation through various academic and extracurricular activities.

---

**🌟 Star this repository if you found it helpful!**
# Smart Waste Management System

## Project Overview
The Smart Waste Management System is a MERN Stack web application that helps citizens report garbage-filled areas and allows administrators to manage waste collection requests efficiently.

## Technologies Used
- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT (JSON Web Token), bcrypt
- **API Testing:** Postman
- **Development Tools:** VS Code, Git, GitHub

## Features

### User
- User registration and login
- Secure authentication
- Report garbage-filled areas
- View submitted waste reports
- Edit and delete reports while their status is Reported

### Admin
- View all waste reports
- Filter reports by status
- Update collection status
- Delete waste reports
- View total reports by status

## Waste Report Status
1. Reported
2. In Progress
3. Collected

## Project Structure
```text
smart-waste-management/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── .env
    └── server.js
```

## Installation and Setup

### 1. Clone the Repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd smart-waste-management
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

### 4. Start Backend
```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
npm install react-router-dom
```

### 6. Start Frontend
```bash
npm run dev
```

Frontend URL: `http://localhost:5173/`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | User login |
| POST | `/api/reports` | Create report |
| GET | `/api/reports/my-reports` | View own reports |
| GET | `/api/reports/all` | View all reports (Admin) |
| GET | `/api/reports/counts` | View report counts (Admin) |
| PUT | `/api/reports/:id` | Update report |
| DELETE | `/api/reports/:id` | Delete report |

## Local Application URL
http://localhost:5173/

**Note:** This URL is for local development only. A deployed application URL will be added here after deployment.

## Future Enhancements
- Deploy the application online
- Improve dashboard analytics
- Add notifications for waste collection updates

## Author
Developed as an individual MERN Stack project.

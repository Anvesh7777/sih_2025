const express = require('express');
const dotenv = require('dotenv');
dotenv.config(); // Must be at the top to load environment variables

const cors = require('cors');
const connectDB = require('./config/db');

// Import all route files
const studentRoutes = require('./routes/studentRoutes');
const noticeRoutes = require('./routes/noticeRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const resultRoutes = require('./routes/resultRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const resourceRoutes = require('./routes/resourceRoutes');

// Connect to Database
connectDB();

const app = express();

// CORS Configuration to allow requests from your frontend
const corsOptions = {
  origin: 'http://localhost:5173',
  methods: "GET,POST,PUT,DELETE",
  allowedHeaders: "Content-Type,Authorization",
};
app.use(cors(corsOptions));

// Middleware to parse JSON bodies
app.use(express.json());

// API Routes
app.get('/', (req, res) => {
    res.send('SIH Backend API is running...');
});

// Use all imported routes
app.use('/api/students', studentRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/resources', resourceRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
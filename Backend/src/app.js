const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const router = require('./routes/auth.routes');

const app = express();

<<<<<<< HEAD
// ✅ Allowed frontend URLs for CORS
const allowedOrigins = [
    process.env.FRONTEND_URL || "http://localhost:5173"
=======
// ✅ Enable CORS for frontend with cookies
const allowedOrigins = [
    "http://localhost:5173", // Local Vite frontend
    "https://social-media-bynimesh.vercel.app" // Production frontend
>>>>>>> 2ee1042820c7205786467d9dc5e933cb23e61890
];

app.use(cors({
    origin: function (origin, callback) {
<<<<<<< HEAD
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
=======
        // Allow requests with no origin (like mobile apps, curl, etc.)
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        } else {
            return callback(new Error("Not allowed by CORS"));
>>>>>>> 2ee1042820c7205786467d9dc5e933cb23e61890
        }
    },
    credentials: true
}));

// ✅ Middleware
app.use(express.json());
app.use(cookieParser());

// ✅ API routes
app.use('/api', router);

// ✅ Health check
app.get('/', (req, res) => {
    res.send("🚀 Backend is running");
});

// ✅ 404 handler
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal Server Error" });
});

module.exports = app;

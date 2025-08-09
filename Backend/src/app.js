const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const router = require('./routes/auth.routes');

const app = express();

// ✅ Allowed frontend URLs for CORS
const allowedOrigins = [
    process.env.FRONTEND_URL || "http://localhost:5173"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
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

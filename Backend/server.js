require('dotenv').config();
const connectDb = require('./src/db/db');
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

(async () => {
    try {
        await connectDb(); // Wait for DB connection
        app.listen(PORT, () => {
            console.log(`✅ Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error("❌ Failed to start server:", err.message);
        process.exit(1); // Exit process if DB connection fails
    }
})();

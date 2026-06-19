require('dotenv').config();
const express = require('express');
const connectDB = require('./Database/database');
const authMiddleware = require('./Middleware/auth-middleware');

const authRoutes = require('./Routes/auth-routes');
const eventRoutes = require('./Routes/event-routes');
const registrationRoutes = require('./Routes/register-routes')
// const isAdminUser = require('./Middleware/admin-middleware');

const app = express();
connectDB();

// middleware
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/event', authMiddleware, eventRoutes);
app.use('/api/register', authMiddleware, registrationRoutes);

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Server is listening to port ${PORT} `)
})

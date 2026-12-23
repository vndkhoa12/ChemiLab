import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import reactionRoutes from './routes/reactionRoutes.js';
import feedbackRoutes from './routes/feedbackRoutes.js'; // Import dòng này

dotenv.config({ path: './server/.env' }); // Hoặc dotenv.config() tùy vị trí file

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Kết nối DB
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/reactions', reactionRoutes);
app.use('/api/feedback', feedbackRoutes); // Sử dụng dòng này

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
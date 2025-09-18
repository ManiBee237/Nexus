import express from 'express';
import cors from 'cors';
import authRouter from './routes/Auth.js';
import studentsRouter from '../server/controllers/student.controller.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors())
app.use(express.json())
app.use('/api/auth', authRouter);
app.use('/api/students', studentsRouter);


// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`);
})
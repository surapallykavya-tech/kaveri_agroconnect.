import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import api from './routes/api.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'AgroConnect API' }));
app.use('/api', api);
app.use((err, req, res, next) => { console.error(err); res.status(err.name === 'ValidationError' ? 400 : 500).json({ message: err.name === 'ValidationError' ? err.message : 'Something went wrong on the server' }); });
const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agroconnect').then(() => app.listen(port, () => console.log(`AgroConnect API running on ${port}`))).catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });

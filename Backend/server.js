import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import listingRoutes from './routes/listingRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
connectDB();

const app = express();

app.get('/', (req, res) => {
    res.end('server running')
})

app.use(cors());
app.use(express.json());

// Expose the uploads directory globally to allow image rendering via client image src links
app.use('/uploads', express.static(path.join(__dirname, '/uploads/')));

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`⚡ Decoupled Engine spinning on port: ${PORT}`));
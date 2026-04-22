import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import { upload } from './middleware/multer.js';
import PostRoute from './routes/post.js';
import auth from './routes/auth.js';
import cookieParser from 'cookie-parser';
import getRoute from './routes/get.js';

const PORT = 3000;

const app = express();
app.use(cookieParser());
app.use(express.json());

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

app.use('/api/post', upload.single('image'), PostRoute);
app.use('/api/auth', auth);
app.use('/api/get', getRoute);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

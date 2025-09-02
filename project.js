require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const usersRouter = require('./routes/users');
const postsRouter = require('./routes/posts');
const authRouter = require('./routes/auth');

const app = express();

// ====== DB Connection ======
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/day4_lab';
mongoose.connect(mongoUri).then(() => console.log('Mongo connected')).catch((e) => console.error('Mongo error', e));

// ====== Middlewares ======
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limit for API
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100, standardHeaders: true, legacyHeaders: false });
app.use('/api', limiter);

// Static uploads
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// ====== Routes ======
app.get('/', (req, res) => res.json({ status: 'ok', message: 'API is running' }));

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', usersRouter);
app.use('/api/v1/posts', postsRouter);

// ====== 404 ======
app.use((req, res) => res.status(404).json({ message: `Cannot find ${req.originalUrl}` }));

// ====== Global Error ======
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({ message: err.message || 'Something went wrong' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

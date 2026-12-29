import express from 'express';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import expressLayouts from 'express-ejs-layouts';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from '../config/db.js';
import flash from 'connect-flash';
import morgan from 'morgan';
import nocache from 'nocache';
import passport from '../config/passport.js';
import adminRoutes from '../routes/adminRoutes.js';
import userRouter from '../routes/userRoutes.js';
import googleAuthRouter from '../routes/googleAuthRoutes.js';

dotenv.config();
connectDB();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));
app.use(morgan('dev'));
app.use(expressLayouts);
app.set('layout', 'layouts/layout');
app.use(nocache());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24, secure: process.env.NODE_ENV === 'production' },
}));

app.use(flash());
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});
app.use((req, res, next) => {
  res.locals.flashMessage = req.session.flashMessage;
  delete req.session.flashMessage;
  next();
});

app.use(passport.initialize());
app.use(passport.session());

app.use('/admin', adminRoutes);
app.use('/', userRouter);
app.use('/', googleAuthRouter);

app.use('*', (req, res) => res.render('user/404'));
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).send(`Error: ${err.message}`);
});

export default app;

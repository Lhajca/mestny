const express = require('express');
const session = require('express-session');
const path = require('path');

// Init DB first
const db = require('./data/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'mestony-street-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 } // 7 days
}));

// Globals for all views
app.use((req, res, next) => {
  const cart = req.session.cart || [];
  res.locals.cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  res.locals.user = req.session.user || null;
  next();
});

// Routes
app.use('/', require('./routes/shop'));
app.use('/cart', require('./routes/cart'));
app.use('/admin', require('./routes/admin'));
app.use('/auth', require('./routes/auth'));

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: '404 — MESTONY' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('<h2>Something went wrong</h2><pre>' + err.message + '</pre>');
});

app.listen(PORT, () => {
  console.log('');
  console.log('  🔥 MESTONY Store running!');
  console.log('  👉 http://localhost:' + PORT);
  console.log('  🔐 Admin: http://localhost:' + PORT + '/admin');
  console.log('');
});

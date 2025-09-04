const express = require('express');
const morgan = require('morgan');
const config = require('./config'); // Loads environment variables & constants
const connectDB = require('./config/db'); // MongoDB connection
const applySecurity = require('./middlewares/security'); // All security middlewares
const errorHandler = require('./middlewares/errorHandler'); // Global error handler
const productRoutes = require('./routes/product.router');
const Product = require('./models/product.model');
const mongoose = require('mongoose');

const app = express();

// ✅ 1. Connect to Database
connectDB();

// ✅ 2. Core Middlewares
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data
app.use(morgan('dev')); // Log HTTP requests

// ✅ 3. Apply Security Middlewares
applySecurity(app);

// ✅ 4. Test Route (Remove later)
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 Barber Shop API Running Securely!'
  });
});
app.use('/api/products', productRoutes);

app.get('/debug/db', (req, res) => {
  res.json({
    dbName: mongoose.connection.name,
    collections: Object.keys(mongoose.connection.collections)
  });
});


// ✅ 5. Global Error Handler
app.use(errorHandler);

// ✅ 6. Start Server
app.listen(config.port, () => {
  console.log(`🚀 Server running on port ${config.port} in ${config.env} mode`);
});

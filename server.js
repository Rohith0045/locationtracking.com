const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();
const { connectDB } = require('./db');

const app = express();

// Background offline monitor
const { runOfflineCheck } = require('./services/offlineMonitor');
const OFFLINE_CRON_SEC = parseInt(process.env.OFFLINE_CRON_SEC || '300', 10); // default 5 minutes
setInterval(() => {
  runOfflineCheck().then(({ checked, notified }) => {
    if (notified > 0) {
      console.log(`[offline-monitor] checked=${checked} notified=${notified}`);
    }
  }).catch((e) => console.error('[offline-monitor] error:', e?.message || e));
}, Math.max(OFFLINE_CRON_SEC, 60) * 1000);

// Middleware
app.use(helmet());
app.use(cors());
// Increase body size limit to allow inline photo data (base64)
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/locations', require('./routes/locations'));
app.use('/api/emergency', require('./routes/emergency'));
app.use('/api/geofences', require('./routes/geofences'));
app.use('/api/risk', require('./routes/risk'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/admin', require('./routes/adminReports'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Location Tracking Service is running' });
});

// Serve static files from React build
app.use(express.static(path.join(__dirname, 'client/build')));

// Catch all handler: send back React's index.html file for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

// Start server only after DB connects
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err.message);
    process.exit(1);
  });

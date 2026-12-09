/**
 * HealthWay Express Backend Server Entry Point
 * Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const express = require('express');
const cors = require('cors');
const config = require('./config/env');
const requestLogger = require('./middleware/requestLogger');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/auth').router;
const referralsRoutes = require('./routes/referrals');
const diagnosticsRoutes = require('./routes/diagnostics');
const medicinesRoutes = require('./routes/medicines');
const highriskRoutes = require('./routes/highrisk');
const dashboardRoutes = require('./routes/dashboard');
const syncRoutes = require('./routes/sync');
const emergencyRoutes = require('./routes/emergency');
const abdmRoutes = require('./routes/abdm');
const fhirRoutes = require('./routes/fhir');
const interopRoutes = require('./routes/interop');
const docsRoutes = require('./routes/docs');

const app = express();
const PORT = config.port;

// CORS configuration - allow development and configured clients
const corsOptions = {
  origin: config.corsOrigin,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
  credentials: true
};

app.use(cors(corsOptions));
app.use(requestLogger);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint (preserves existing keys + adds operational diagnostics)
app.get('/api/health', (req, res) => {
  const mem = process.memoryUsage();
  res.json({
    status: 'OK',
    service: 'HealthWay Backend API Services',
    state: 'HealthWay Telemedicine Network',
    version: '1.0.0',
    environment: config.nodeEnv,
    uptimeSeconds: Math.floor(process.uptime()),
    memoryUsageMb: Math.round((mem.rss / (1024 * 1024)) * 100) / 100,
    timestamp: new Date().toISOString(),
    checks: {
      api: 'UP',
      auth: 'UP',
      abdmBridge: config.abdm.sandboxMode ? 'SANDBOX' : 'UP',
      fhirEngine: 'UP'
    },
    supportedModules: [
      'auth',
      'referrals',
      'diagnostics',
      'medicines',
      'highrisk',
      'dashboard',
      'sync',
      'emergency',
      'abdm',
      'fhir',
      'interop',
      'docs'
    ]
  });
});

// Fast latency ping endpoint
app.all('/api/ping', (req, res) => {
  res.status(200).json({ status: 'pong', timestamp: Date.now() });
});

// Interactive OpenAPI 3.0.3 API Documentation (mounted before /api/* 404 handler)
app.use('/api/docs', docsRoutes);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/referrals', referralsRoutes);
app.use('/api/diagnostics', diagnosticsRoutes);
app.use('/api/medicines', medicinesRoutes);
app.use('/api/highrisk', highriskRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/sync', syncRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/abdm', abdmRoutes);
app.use('/api/fhir', fhirRoutes);
app.use('/api/interop', interopRoutes);

// 404 Route Handler
app.use('/api/*', notFoundHandler);

// Global Error Handler (never leaks stack traces)
app.use(errorHandler);

// Only listen if executed directly or outside test runner
if (!config.isTest && require.main === module) {
  app.listen(PORT, () => {
    console.log(`[HealthWay Backend] Server active and listening on port ${PORT}`);
    console.log(`[HealthWay Backend] Health Check available at http://localhost:${PORT}/api/health`);
    console.log(`[HealthWay Backend] API Explorer available at http://localhost:${PORT}/api/docs`);
  });
}

module.exports = app;

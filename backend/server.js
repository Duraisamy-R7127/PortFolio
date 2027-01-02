const path = require('path');
require('dotenv').config();
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const aiRoutes = require('./routes/aiRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

const defaultOrigins = [
  'http://localhost:8080',
  'http://127.0.0.1:8080',
  'https://durai-portfolio.vercel.app'
];

const envOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const allowedOrigins = Array.from(new Set([...defaultOrigins, ...envOrigins]));

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.includes('*') ||
        allowedOrigins.includes(origin) ||
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
  })
);

app.use(express.json({ limit: '32kb' }));

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many requests. Please wait a minute before asking again.'
  }
});

app.get('/', (_req, res) => {
  res.json({
    success: true,
    status: 'online',
    service: 'Ask My AI Workbench API',
    endpoints: ['/api/health', '/api/ai/ask', '/api/config/emailjs']
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    status: 'online',
    service: 'Ask My AI Workbench API'
  });
});

app.get('/api/config/emailjs', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    serviceId: (process.env.VITE_EMAILJS_SERVICE_ID || '').trim(),
    templateId: (process.env.VITE_EMAILJS_TEMPLATE_ID || '').trim(),
    publicKey: (process.env.VITE_EMAILJS_PUBLIC_KEY || '').trim()
  });
});

app.use('/api/ai', aiLimiter, aiRoutes);

app.use((err, _req, res, _next) => {
  if (err && err.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ success: false, error: 'CORS origin not allowed.' });
  }
  return res.status(500).json({ success: false, error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`Ask My AI Workbench backend listening on port ${PORT}`);
});

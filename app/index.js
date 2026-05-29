const express = require('express');
const client = require('prom-client');

const app = express();
const port = 5000;

// Initialize standard Prometheus node.js metrics
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ register: client.register });

// Custom metric: Counter for HTTP requests
const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code']
});

// Custom metric: Histogram for response time
const httpRequestDurationMicroseconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.5, 1, 1.5, 2, 3, 5] // buckets for response time from 0.1s to 5s
});

// Middleware to count requests and track response time
app.use((req, res, next) => {
  const start = process.hrtime();
  
  res.on('finish', () => {
    // Basic route extraction to avoid explosion of cardinality for unknown routes
    const route = req.path === '/' || req.path === '/users' || req.path === '/heavy' || req.path === '/metrics'
      ? req.path 
      : 'unknown_route';
      
    httpRequestCounter.labels(req.method, route, res.statusCode).inc();
    
    // Calculate response duration in seconds
    const diff = process.hrtime(start);
    const duration = diff[0] + diff[1] / 1e9;
    httpRequestDurationMicroseconds.labels(req.method, route, res.statusCode).observe(duration);
  });
  next();
});

// Routes
app.get('/', (req, res) => {
  res.send('Monitoring Demo App Running');
});

app.get('/users', (req, res) => {
  res.json([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
  ]);
});

app.get('/heavy', (req, res) => {
  // Simulate CPU load for a few seconds
  const end = Date.now() + 3000; // 3 seconds
  while (Date.now() < end) {
    Math.random() * Math.random();
  }
  res.send('Heavy load simulation completed');
});

// Expose metrics endpoint for Prometheus
app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
  } catch (ex) {
    res.status(500).end(ex);
  }
});

app.listen(port, () => {
  console.log(`Demo app listening on port ${port}`);
});

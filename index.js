const express = require('express');
const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Routes
const usersRoutes = require('./routes/users');

// Mount routes
app.use('/api/users', usersRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Available endpoints:`);
  console.log(`  GET    /api/health`);
  console.log(`  GET    /api/users`);
  console.log(`  GET    /api/users/:id`);
  console.log(`  POST   /api/users`);
  console.log(`  PUT    /api/users/:id`);
  console.log(`  DELETE /api/users/:id`);
});

module.exports = app;

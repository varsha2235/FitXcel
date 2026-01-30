const express = require('express');
const app = express();
const PORT = 5000;

app.get('/health', (req, res) => {
  console.log('Health endpoint called');
  res.json({ status: 'ok' });
});

const server = app.listen(PORT, 'localhost', () => {
  console.log(`✅ Server listening on port ${PORT}`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
  process.exit(1);
});

// Keep process alive
process.on('SIGINT', () => {
  console.log('\nServer stopped');
  process.exit(0);
});

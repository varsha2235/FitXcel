const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

const logStream = fs.createWriteStream('server.log', { flags: 'a' });

function log(msg) {
  const timestamp = new Date().toISOString();
  const line = `[${timestamp}] ${msg}\n`;
  process.stdout.write(line);
  logStream.write(line);
}

app.post('/api/contact', (req, res) => {
  log('[HANDLER] Got contact request: ' + JSON.stringify(req.body));
  try {
    res.json({ message: 'Contact message received', success: true });
    log('[HANDLER] Response sent successfully');
  } catch (err) {
    log('[HANDLER] Error sending response: ' + err.message);
  }
});

const PORT = 5000;

log('[STARTUP] Creating Express server...');

const server = app.listen(PORT, '0.0.0.0', () => {
  log('[LISTEN CALLBACK] Server callback fired!');
  log(`[LISTEN CALLBACK] ✅ Minimal test server listening on port ${PORT}`);
  log(`[LISTEN CALLBACK] Process PID: ${process.pid}`);
  log(`[LISTEN CALLBACK] Server is ready to accept connections`);
});

log('[STARTUP] Server listen() called, waiting for callback...');

server.on('error', (err) => {
  log('[SERVER ERROR] Server error: ' + err.message);
  process.exit(1);
});

server.on('connection', (conn) => {
  log(`[CONNECTION] New connection from ${conn.remoteAddress}`);
});

server.on('close', () => {
  log('[SERVER CLOSE] Server closed');
});

process.on('uncaughtException', (err) => {
  log('[EXCEPTION] Uncaught exception: ' + err.message);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  log('[REJECTION] Unhandled rejection: ' + String(err));
});

// Keep the process alive
log('[STARTUP] Setting up infinite loop to keep process alive...');
setInterval(() => {
  // Do nothing, just keep the process alive
}, 60000);

log('[STARTUP] Waiting for connections...');


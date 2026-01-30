// Test the server directly
const http = require('http');

console.log('Starting direct test...');

const testUrl = 'http://localhost:5000/api/contact';
const postData = JSON.stringify({
  name: 'John Doe',
  email: 'john@example.com',
  subject: 'Test Contact',
  message: 'This is a test message'
});

console.log('Attempting to connect to:', testUrl);
console.log('Data:', postData);

const req = http.request(testUrl, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  },
  timeout: 5000
}, (res) => {
  console.log('\n✅ Connected! Status:', res.statusCode);
  let data = '';
  res.on('data', chunk => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('Response:', data);
    process.exit(0);
  });
});

req.on('error', (err) => {
  console.error('\n❌ Error:', err.code, '-', err.message);
  process.exit(1);
});

req.on('timeout', () => {
  console.error('\n❌ Request timeout');
  req.destroy();
  process.exit(1);
});

req.write(postData);
req.end();

console.log('Request sent, waiting for response...');

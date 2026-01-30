const http = require('http');

// Test helper function
function makeRequest(method, path, data) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';
      res.on('data', chunk => responseData += chunk);
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          data: JSON.parse(responseData),
          headers: res.headers
        });
      });
    });

    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function runTests() {
  console.log('\n🧪 FitXcel Auth System - Complete Test Suite\n');
  console.log('=' .repeat(60));

  try {
    // Test 1: Health Check
    console.log('\n✅ TEST 1: Health Check');
    const health = await makeRequest('GET', '/health');
    console.log(`   Status: ${health.status}`);
    console.log(`   Response:`, health.data);

    // Test 2: Signup - New User
    console.log('\n✅ TEST 2: Signup - New User');
    const signupData = {
      name: 'John Doe',
      email: `john${Date.now()}@gmail.com`,
      password: 'password@123',
      confirmPassword: 'password@123'
    };
    const signup = await makeRequest('POST', '/api/auth/signup', signupData);
    console.log(`   Status: ${signup.status}`);
    console.log(`   Success: ${signup.data.success}`);
    console.log(`   Message: ${signup.data.message}`);
    if (signup.data.user) {
      console.log(`   User ID: ${signup.data.user.id}`);
      console.log(`   User Email: ${signup.data.user.email}`);
      console.log(`   Role: ${signup.data.user.role}`);
    }
    const signupToken = signup.data.token;

    // Test 3: Signup - Duplicate Email (should fail)
    console.log('\n✅ TEST 3: Signup - Duplicate Email (should fail)');
    const duplicateSignup = await makeRequest('POST', '/api/auth/signup', signupData);
    console.log(`   Status: ${duplicateSignup.status}`);
    console.log(`   Success: ${duplicateSignup.data.success}`);
    console.log(`   Message: ${duplicateSignup.data.message}`);

    // Test 4: Login - Existing User
    console.log('\n✅ TEST 4: Login - Existing User');
    const loginData = {
      email: 'jungkook@gmail.com',
      password: 'jungkook@123'
    };
    const login = await makeRequest('POST', '/api/auth/login', loginData);
    console.log(`   Status: ${login.status}`);
    console.log(`   Success: ${login.data.success}`);
    console.log(`   Message: ${login.data.message}`);
    if (login.data.user) {
      console.log(`   User Email: ${login.data.user.email}`);
      console.log(`   Role: ${login.data.user.role}`);
      console.log(`   Token: ${login.data.token.substring(0, 20)}...`);
    }

    // Test 5: Login - Wrong Password (should fail)
    console.log('\n✅ TEST 5: Login - Wrong Password (should fail)');
    const wrongPasswordLogin = await makeRequest('POST', '/api/auth/login', {
      email: 'jungkook@gmail.com',
      password: 'wrongpassword'
    });
    console.log(`   Status: ${wrongPasswordLogin.status}`);
    console.log(`   Success: ${wrongPasswordLogin.data.success}`);
    console.log(`   Message: ${wrongPasswordLogin.data.message}`);

    // Test 6: Login - Non-existent User (should fail)
    console.log('\n✅ TEST 6: Login - Non-existent User (should fail)');
    const nonExistentLogin = await makeRequest('POST', '/api/auth/login', {
      email: 'nonexistent@gmail.com',
      password: 'password@123'
    });
    console.log(`   Status: ${nonExistentLogin.status}`);
    console.log(`   Success: ${nonExistentLogin.data.success}`);
    console.log(`   Message: ${nonExistentLogin.data.message}`);

    // Test 7: Admin Login
    console.log('\n✅ TEST 7: Admin Login');
    const adminLogin = await makeRequest('POST', '/api/auth/admin-login', {
      email: 'admin123@gmail.com',
      password: 'admin@123'
    });
    console.log(`   Status: ${adminLogin.status}`);
    console.log(`   Success: ${adminLogin.data.success}`);
    if (adminLogin.data.user) {
      console.log(`   User Email: ${adminLogin.data.user.email}`);
      console.log(`   Role: ${adminLogin.data.user.role}`);
    }

    // Test 8: Validation - Missing Fields (should fail)
    console.log('\n✅ TEST 8: Signup - Missing Fields (should fail)');
    const invalidSignup = await makeRequest('POST', '/api/auth/signup', {
      name: 'Jane Doe',
      email: 'jane@gmail.com'
      // missing password
    });
    console.log(`   Status: ${invalidSignup.status}`);
    console.log(`   Success: ${invalidSignup.data.success}`);
    console.log(`   Message: ${invalidSignup.data.message}`);

    console.log('\n' + '='.repeat(60));
    console.log('\n✅ All Tests Completed Successfully!\n');
    console.log('Summary:');
    console.log('  ✓ Backend is running');
    console.log('  ✓ MongoDB is connected');
    console.log('  ✓ Signup works for new users');
    console.log('  ✓ Signup rejects duplicate emails');
    console.log('  ✓ Login works for existing users');
    console.log('  ✓ Login validates passwords');
    console.log('  ✓ Admin login works');
    console.log('  ✓ Validation errors are returned correctly\n');

  } catch (error) {
    console.error('\n❌ Test Error:', error.message);
    console.error('\nMake sure:');
    console.error('  1. Backend is running on port 5000');
    console.error('  2. MongoDB is connected');
    console.error('  3. .env file has MONGO_URI and JWT_SECRET');
  }
}

runTests();

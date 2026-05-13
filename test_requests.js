// Example: Making GET requests to your Users API

// Method 1: Using fetch() (Modern JavaScript - works in browser and Node.js 18+)
async function getAllUsers() {
  try {
    const response = await fetch('http://localhost:5000/api/users');
    const users = await response.json();
    console.log('All users:', users);
    return users;
  } catch (error) {
    console.error('Error fetching users:', error);
  }
}

async function getUserById(id) {
  try {
    const response = await fetch(`http://localhost:5000/api/users/${id}`);
    if (response.ok) {
      const user = await response.json();
      console.log('User:', user);
      return user;
    } else {
      console.log('User not found');
    }
  } catch (error) {
    console.error('Error fetching user:', error);
  }
}

// Method 2: Using Node.js built-in http module
const http = require('http');

function getUsersWithHttp() {
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/users',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      const users = JSON.parse(data);
      console.log('Users from http module:', users);
    });
  });

  req.on('error', (error) => {
    console.error('Error:', error);
  });

  req.end();
}

// Method 3: Using axios (install with: npm install axios)
const axios = require('axios');

async function getUsersWithAxios() {
  try {
    const response = await axios.get('http://localhost:5000/api/users');
    console.log('Users from axios:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error with axios:', error.message);
  }
}

async function getUserByIdWithAxios(id) {
  try {
    const response = await axios.get(`http://localhost:5000/api/users/${id}`);
    console.log('User from axios:', response.data);
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log('User not found');
    } else {
      console.error('Error with axios:', error.message);
    }
  }
}

// Method 4: Simple curl command (run in terminal)
// curl http://localhost:5000/api/users
// curl http://localhost:5000/api/users/1

// Usage examples:
console.log('=== Testing GET requests ===');

// Uncomment the methods you want to test:
// getAllUsers();
// getUserById(1);
// getUsersWithHttp();
// getUsersWithAxios();
// getUserByIdWithAxios(1);

// Example: Get all users and then get a specific user
async function testAPI() {
  console.log('Getting all users...');
  await getAllUsers();

  console.log('\nGetting user with ID 1...');
  await getUserById(1);

  console.log('\nGetting user with ID 999 (should not exist)...');
  await getUserById(999);
}

// Run the test
testAPI();


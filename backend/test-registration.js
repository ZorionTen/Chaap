// Test script for user registration
// Run this with: node test-registration.js

const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testRegistration() {
  try {
    console.log('Testing user registration...');
    
    const userData = {
      email: 'test@example.com',
      password: 'password123',
      firstName: 'Test',
      lastName: 'User'
    };

    const response = await axios.post(`${BASE_URL}/auth/register`, userData);
    console.log('Registration successful:', response.data);
    
    // Test login
    console.log('\nTesting login...');
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    console.log('Login successful:', loginResponse.data);
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

testRegistration();

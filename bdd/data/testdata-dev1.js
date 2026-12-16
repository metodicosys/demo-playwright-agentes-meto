'use strict';

module.exports = {
  validUser: { username: 'admin', password: 'admin123' },
  invalidUser: { username: 'invaliduser', password: 'wrongpassword' },
  checkoutInfo: {
    fullName: 'John Smith',
    email: 'john.smith@test.com',
    phone: '1234567890',
    street: '123 Main Street',
    city: 'New York',
    state: 'New York',
    zip: '10001',
    country: 'USA',
  },
  errorMessages: {
    invalidLogin: 'Invalid username or password',
  },
  expectedText: {
    orderConfirmed: 'Order Confirmed!',
    loginToShop: 'Login to Shop',

const request = require('supertest');
const app = require('../../app'); // express app
const User = require('../../models/User.model');
const bcrypt = require('bcrypt');

describe('POST /api/v1/auth/login', () => {
  it('should login user with valid credentials', async () => {
    const hashed = await bcrypt.hash('password123', 10);

    await User.create({
      name: 'Test User',
      email: 'test@test.com',
      password: hashed
    });

    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'test@test.com',
        password: 'password123'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.tokens.accessToken).toBeDefined();
  });

  it('should fail with wrong password', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'wrong@test.com',
        password: 'wrong'
      });

    expect(res.statusCode).toBe(401);
  });
});

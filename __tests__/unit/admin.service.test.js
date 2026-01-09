const adminService = require('../../services/admin.service');
const User = require('../../models/User.model');

describe('Admin Service - getUsers', () => {
  it('should return paginated users', async () => {
    await User.create([
      { name: 'User1', email: 'u1@test.com', password: '123456' },
      { name: 'User2', email: 'u2@test.com', password: '123456' }
    ]);

    const result = await adminService.getUsers(1, 10);

    expect(result.users.length).toBe(2);
    expect(result.totalUsers).toBe(2);
    expect(result.currentPage).toBe(1);
  });
});

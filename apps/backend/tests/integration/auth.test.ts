import { describe, it, expect } from 'vitest';
import { AuthService } from '../../src/services/auth.service.js';
import { UserRole } from '@erp/shared';

describe('Auth Integration Tests', () => {
  it('should authenticate valid user credentials and issue valid JWT tokens', async () => {
    const loginResult = await AuthService.login({
      email: 'admin@enterprise.com',
      password: 'password123'
    });

    expect(loginResult.accessToken).toBeDefined();
    expect(loginResult.refreshToken).toBeDefined();
    expect(loginResult.user.email).toBe('admin@enterprise.com');
    expect(loginResult.user.role).toBe(UserRole.SUPER_ADMIN);
  });

  it('should register new users and prevent duplicate email registrations', async () => {
    const newUser = await AuthService.register({
      email: 'john.doe@enterprise.com',
      password: 'SecurePassword123!',
      firstName: 'John',
      lastName: 'Doe',
      role: UserRole.EMPLOYEE
    });

    expect(newUser.user.email).toBe('john.doe@enterprise.com');

    await expect(
      AuthService.register({
        email: 'john.doe@enterprise.com',
        password: 'SecurePassword123!',
        firstName: 'John',
        lastName: 'Doe'
      })
    ).rejects.toThrow(/already exists/);
  });
});

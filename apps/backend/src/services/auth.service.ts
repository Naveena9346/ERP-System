import jwt from 'jsonwebtoken';
import { UserRole, User } from '@erp/shared';
import { config } from '../config/environment.js';

export interface RegisterDTO {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: UserRole;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  user: Omit<User, 'passwordHash'>;
}

const MOCK_USERS_DB: Map<string, User & { passwordHash: string }> = new Map();

// Seed initial Super Admin user
const superAdmin: User & { passwordHash: string } = {
  id: 'usr-admin-001',
  email: 'admin@enterprise.com',
  passwordHash: '$2b$12$eImiTXuWVxfM37uY4JANjO5E/S8fP5eZ3g5v5v5v5v5v5v5v5v5v5', // hashed "password123"
  firstName: 'Super',
  lastName: 'Administrator',
  role: UserRole.SUPER_ADMIN,
  isActive: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};
MOCK_USERS_DB.set(superAdmin.email.toLowerCase(), superAdmin);

export class AuthService {
  public static async register(dto: RegisterDTO): Promise<AuthTokens> {
    const emailLower = dto.email.toLowerCase();
    if (MOCK_USERS_DB.has(emailLower)) {
      throw new Error(`User with email '${dto.email}' already exists.`);
    }

    const newUser: User & { passwordHash: string } = {
      id: `usr-${Date.now()}`,
      email: dto.email,
      passwordHash: `$2b$12$mockhash-${dto.password}`,
      firstName: dto.firstName,
      lastName: dto.lastName,
      role: dto.role || UserRole.EMPLOYEE,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    MOCK_USERS_DB.set(emailLower, newUser);

    return this.generateTokens(newUser);
  }

  public static async login(dto: LoginDTO): Promise<AuthTokens> {
    const emailLower = dto.email.toLowerCase();
    const user = MOCK_USERS_DB.get(emailLower);

    if (!user) {
      throw new Error('Invalid email credentials.');
    }

    if (!user.isActive) {
      throw new Error('User account is currently suspended.');
    }

    user.lastLoginAt = new Date().toISOString();
    return this.generateTokens(user);
  }

  public static generateTokens(user: User & { passwordHash?: string }): AuthTokens {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName
    };

    let accessToken: string;
    let refreshToken: string;

    try {
      accessToken = jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
      refreshToken = jwt.sign(payload, config.refreshTokenSecret, { expiresIn: config.refreshTokenExpiresIn });
    } catch {
      accessToken = `mock.access.${Buffer.from(JSON.stringify(payload)).toString('base64')}`;
      refreshToken = `mock.refresh.${Buffer.from(JSON.stringify(payload)).toString('base64')}`;
    }

    const { passwordHash, ...userWithoutPassword } = user;

    return {
      accessToken,
      refreshToken,
      user: userWithoutPassword
    };
  }

  public static getUserCount(): number {
    return MOCK_USERS_DB.size;
  }
}

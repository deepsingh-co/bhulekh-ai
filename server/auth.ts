import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { db } from './db/database';
import { UserEntity, SessionEntity } from './db/schema';
import { UserRole } from '../src/types';

const JWT_SECRET = process.env.JWT_SECRET || 'bhulekh_gov_jwt_secret_key_2026_district_collectorate';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'bhulekh_gov_refresh_secret_2026_super_secure';

// Authentication entry points must stay reachable even when the browser is
// holding an expired or invalid token from an earlier session. Otherwise a
// stale Authorization header blocks a valid sign-in before it reaches the
// login handler.
const PUBLIC_AUTH_PATHS = new Set([
  '/api/v1/auth/login',
  '/api/v1/auth/register',
  '/api/v1/auth/refresh',
  '/api/v1/auth/forgot-password',
  '/api/v1/auth/reset-password',
  '/api/v1/auth/otp/send',
  '/api/v1/auth/otp/verify'
]);

function isPublicAuthRequest(req: Request): boolean {
  const pathname = (req.path || '').replace(/\/+$/, '');
  return PUBLIC_AUTH_PATHS.has(pathname);
}

export interface AuthenticatedRequest extends Request {
  user?: UserEntity;
  sessionToken?: string;
}

export function generateTokens(user: UserEntity, rememberMe = false) {
  const payload = {
    id: user.id,
    employeeId: user.employeeId,
    email: user.email,
    role: user.role,
    district: user.district,
    name: user.name
  };

  const accessToken = jwt.sign(payload, JWT_SECRET, {
    expiresIn: rememberMe ? '7d' : '8h'
  });

  const refreshToken = jwt.sign({ id: user.id }, JWT_REFRESH_SECRET, {
    expiresIn: '30d'
  });

  return { accessToken, refreshToken };
}

export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 10);
}

export function comparePassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash);
}

export function createSession(
  user: UserEntity,
  accessToken: string,
  refreshToken: string,
  ipAddress: string,
  device: string,
  rememberMe: boolean
): SessionEntity {
  const expiresAt = new Date(Date.now() + (rememberMe ? 7 * 24 * 3600 * 1000 : 8 * 3600 * 1000)).toISOString();
  const session: SessionEntity = {
    id: `sess_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
    userId: user.id,
    token: accessToken,
    refreshToken,
    ipAddress,
    device,
    rememberMe,
    expiresAt,
    createdAt: new Date().toISOString()
  };
  db.sessions.insert(session);
  return session;
}

export function authenticateToken(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (isPublicAuthRequest(req)) {
    return next();
  }

  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null;

  if (!token) {
    // If no token, check if this is an open endpoint or allow fallback
    return next();
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const user = db.users.getById(decoded.id);

    if (!user || !user.active) {
      return res.status(401).json({
        success: false,
        message: 'User account not found or deactivated. Please re-login.'
      });
    }

    req.user = user;
    req.sessionToken = token;
    next();
  } catch (err: any) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Session token has expired. Please refresh token or login again.',
        code: 'TOKEN_EXPIRED'
      });
    }
    return res.status(403).json({
      success: false,
      message: 'Invalid authorization token.'
    });
  }
}

export function requireRole(allowedRoles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    // Fallback: If no req.user (e.g. public request or testing session), check for dev fallback or reject
    const user = req.user;
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required for this operation.'
      });
    }

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: Access restricted. Requires one of [${allowedRoles.join(', ')}]. Your role is ${user.role}.`
      });
    }

    next();
  };
}

export function requireDistrictAccess(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const user = req.user;
  if (!user) return next();

  // District Admin can access all or assigned district; Gov Officer only their own district
  if (user.role === 'GOVERNMENT_OFFICER') {
    const requestedDistrict = req.query.district || req.body.district;
    if (requestedDistrict && requestedDistrict !== 'All' && (requestedDistrict as string).toLowerCase() !== user.district.toLowerCase()) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: Government Officers can only view or manage records in their assigned district (${user.district}).`
      });
    }
  }

  next();
}

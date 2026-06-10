import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import db from '../config/db.js'; // Imports our active database engine context

export interface AuthUser {
  id: string;
  role: 'Buyer' | 'Seller' | 'Agent';
  agentProfileId?: string | null;
  isVerifiedAgent?: boolean;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

/**
 * Validates the incoming JWT structure and cross-checks the user state 
 * directly against the live Supabase database instance.
 */
export const authenticateToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token signature missing or rejected.' });
  }

  try {
    // 1. Verify token signature
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as AuthUser;

    // 2. Real-Time Security Check: Ensure the user still exists in the database
    const userCheck = await db.query(
      'SELECT id, role FROM users WHERE id = $1', 
      [decoded.id]
    );

    if (userCheck.rows.length === 0) {
      return res.status(401).json({ error: 'User account has been deactivated or removed.' });
    }

    // 3. Dynamic Agent Verification Verification Sync
    let agentProfileId = decoded.agentProfileId || null;
    let isVerifiedAgent = false;

    if (userCheck.rows[0].role === 'Agent') {
      const agentCheck = await db.query(
        'SELECT id, is_verified FROM agent_profiles WHERE user_id = $1',
        [decoded.id]
      );
      if (agentCheck.rows.length > 0) {
        agentProfileId = agentCheck.rows[0].id;
        isVerifiedAgent = agentCheck.rows[0].is_verified;
      }
    }

    // 4. Attach synchronized, fresh payload definitions straight to the request lifecycle
    req.user = {
      id: userCheck.rows[0].id,
      role: userCheck.rows[0].role,
      agentProfileId,
      isVerifiedAgent
    };

    return next();
  } catch (err) {
    return res.status(403).json({ error: 'Session expired or invalid signature authorization token.' });
  }
};

/**
 * RBAC Role Evaluator ensuring clean path isolation across standard and agent tiers
 */
export const authorizeRoles = (...allowedRoles: ('Buyer' | 'Seller' | 'Agent')[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access Forbidden: Inside role clearance mismatch.' });
    }
    return next();
  };
};
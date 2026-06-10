import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body } from 'express-validator';
import { OAuth2Client } from 'google-auth-library';
import db from '../config/db.js';
import { validateFields } from '../middleware/validate.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = Router();
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const registrationRules = [
  body('name').trim().notEmpty().withMessage('Name field is required.'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email formatting required.'),
  body('password').optional({ checkFalsy: true }).isLength({ min: 8 }).withMessage('Password must be 8+ characters long.'),
  body('isAgent').isBoolean().withMessage('Agent toggle status must be a boolean flag.')
];

/**
 * 1. DYNAMIC STEP LOOKUP (New endpoint matching image_43f3e7.png flow)
 * Checks if email exists and tells the frontend to prompt for Login or Registration
 */
router.post('/check-email', authLimiter, [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required.')
], validateFields, async (req: Request, res: Response) => {
  const { email } = req.body;

  try {
    const userQuery = await db.query('SELECT id, role, password FROM users WHERE email = $1', [email]);
    
    if (userQuery.rows.length === 0) {
      return res.status(200).json({ 
        exists: false, 
        message: 'Email does not exist. Route to signup form.' 
      });
    }

    const user = userQuery.rows[0];
    return res.status(200).json({
      exists: true,
      role: user.role,
      isSocialAccount: !user.password, // true if password field is null (OAuth user)
      message: 'Email exists. Prompt for password login.'
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Database check lookup error.' });
  }
});

/**
 * 2. UNIFIED REGISTRATION (Handles Email Sign-up with Agent Toggle)
 */
router.post('/register', authLimiter, registrationRules, validateFields, async (req: Request, res: Response) => {
  const { name, email, password, isAgent, license_number, company_name, bio } = req.body;
  const client = await db.pool.connect();

  try {
    await client.query('BEGIN');

    // Check if account already exists
    const checkUser = await client.query('SELECT id FROM users WHERE email = $1', [email]);
    if (checkUser.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    if (!password) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Password is required for standard email registration.' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const assignedRole = isAgent ? 'Agent' : 'Buyer'; 
    
    const userResult = await client.query(
      `INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4::user_role) RETURNING id, name, email, role`,
      [name, email, hashedPassword, assignedRole]
    );

    const newUser = userResult.rows[0];

    // Check if registering user selected agent layout tracks
    if (isAgent) {
      if (!license_number) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: 'License number is strictly required for Agent registration.' });
      }
      await client.query(
        `INSERT INTO agent_profiles (user_id, license_number, company_name, bio) VALUES ($1, $2, $3, $4)`,
        [newUser.id, license_number, company_name || null, bio || null]
      );
    }

    await client.query('COMMIT');
    
    const token = jwt.sign(
      { id: newUser.id, role: newUser.role, agentProfileId: null },
      process.env.JWT_SECRET as string,
      { expiresIn: '24h' }
    );

    return res.status(201).json({ 
      message: 'Account created successfully.', 
      token,
      user: { ...newUser, agentProfileId: null, isVerifiedAgent: false } 
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error(error);
    return res.status(500).json({ error: 'Registration transactional failure.' });
  } finally {
    client.release();
  }
});

/**
 * 3. STANDARD EMAIL LOGIN
 */
router.post('/login', authLimiter, [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], validateFields, async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const userQuery = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userQuery.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password credentials.' });
    }

    const user = userQuery.rows[0];
    
    if (!user.password) {
      return res.status(401).json({ error: 'This email is linked with a social provider login (Google/Facebook/Apple).' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password credentials.' });
    }

    let profileDetails = { id: null, is_verified: false };
    if (user.role === 'Agent') {
      const agentQuery = await db.query('SELECT id, is_verified FROM agent_profiles WHERE user_id = $1', [user.id]);
      if (agentQuery.rows.length > 0) {
        profileDetails = agentQuery.rows[0];
      }
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, agentProfileId: profileDetails.id },
      process.env.JWT_SECRET as string,
      { expiresIn: '24h' }
    );

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        agentProfileId: profileDetails.id,
        isVerifiedAgent: profileDetails.is_verified
      }
    });
  } catch (error) {
    return res.status(500).json({ error: 'Authentication routine backend failure.' });
  }
});

/**
 * 4. SECURE GOOGLE OAuth PIPELINE
 * Expects idToken from frontend client, validates securely via google-auth-library
 */
router.post('/oauth-sync', authLimiter, [
  body('idToken').notEmpty().withMessage('Google identity ID Token is required.'),
  body('isAgent').isBoolean().withMessage('isAgent profile toggle state flag is required.')
], validateFields, async (req: Request, res: Response) => {
  const { idToken, isAgent, license_number, company_name, bio } = req.body;
  const client = await db.pool.connect();

  try {
    // Safely verify token directly with Google APIs on backend
    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      return res.status(400).json({ error: 'Invalid token payload received from Google.' });
    }

    const email = payload.email.toLowerCase();
    const name = payload.name || 'Google User';

    await client.query('BEGIN');

    let userQuery = await client.query('SELECT * FROM users WHERE email = $1', [email]);
    let user;

    if (userQuery.rows.length === 0) {
      const assignedRole = isAgent ? 'Agent' : 'Buyer';
      const insertUser = await client.query(
        `INSERT INTO users (name, email, role) VALUES ($1, $2, $3::user_role) RETURNING id, name, email, role`,
        [name, email, assignedRole]
      );
      user = insertUser.rows[0];

      if (isAgent) {
        if (!license_number) {
          await client.query('ROLLBACK');
          return res.status(400).json({ error: 'License details required to complete Agent profiling.' });
        }
        await client.query(
          `INSERT INTO agent_profiles (user_id, license_number, company_name, bio) VALUES ($1, $2, $3, $4)`,
          [user.id, license_number, company_name || null, bio || null]
        );
      }
    } else {
      user = userQuery.rows[0];
    }

    let profileDetails = { id: null, is_verified: false };
    if (user.role === 'Agent') {
      const agentQuery = await client.query('SELECT id, is_verified FROM agent_profiles WHERE user_id = $1', [user.id]);
      if (agentQuery.rows.length > 0) {
        profileDetails = agentQuery.rows[0];
      }
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, agentProfileId: profileDetails.id },
      process.env.JWT_SECRET as string,
      { expiresIn: '24h' }
    );

    await client.query('COMMIT');

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        agentProfileId: profileDetails.id,
        isVerifiedAgent: profileDetails.is_verified
      }
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error(error);
    return res.status(500).json({ error: 'Social authentication verification sync failed.' });
  } finally {
    client.release();
  }
});

export default router;
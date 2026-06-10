import { Router, Request, Response } from 'express';
import { body, query } from 'express-validator';
import db from '../config/db.js';
import { validateFields } from '../middleware/validate.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = Router();

const propertyValidationRules = [
  body('title').trim().notEmpty().withMessage('Title missing.'),
  body('description').trim().notEmpty().withMessage('Description text required.'),
  body('price').isFloat({ min: 0 }).withMessage('Numerical price index validation failure.'),
  body('property_type').notEmpty().withMessage('Property type classification missing.'),
  body('beds').isInt({ min: 0 }).withMessage('Bed configuration count payload check failed.'),
  body('baths').isInt({ min: 0 }).withMessage('Baths count allocation configuration error.'),
  body('sqft').isInt({ min: 1 }).withMessage('Square footage tracking scale calculation mismatch.'),
  body('address').trim().notEmpty().withMessage('Physical street address error.'),
  body('city').trim().notEmpty().withMessage('Target city processing failure.'),
  body('state').trim().notEmpty().withMessage('State indexing error.'),
  body('zip_code').trim().notEmpty().withMessage('Postal zip code validation failure.'),
  body('latitude').isFloat({ min: -90, max: 90 }).withMessage('GPS latitude boundary fault.'),
  body('longitude').isFloat({ min: -180, max: 180 }).withMessage('GPS longitude target error.'),
  body('photos').isArray({ min: 1, max: 50 }).withMessage('Photos parameters restriction: 1 to 50 items strictly required.')
];

router.post('/', authenticateToken, authorizeRoles('Agent', 'Seller'), propertyValidationRules, validateFields, async (req: Request, res: Response) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');

    if (req.user?.role === 'Agent') {
      const agentCheck = await client.query(
        'SELECT id, active_listings_count, is_verified FROM agent_profiles WHERE user_id = $1 FOR UPDATE',
        [req.user.id]
      );

      if (agentCheck.rows.length === 0 || !agentCheck.rows[0].is_verified) {
        await client.query('ROLLBACK');
        return res.status(403).json({ error: 'Agent listing generation blocked: Verification state required.' });
      }
    }

    const fields = [
      req.body.title, req.body.description, req.body.price, req.body.property_type,
      req.body.beds, req.body.baths, req.body.sqft, req.body.address,
      req.body.city, req.body.state, req.body.zip_code, req.body.latitude,
      req.body.longitude, req.body.photos, req.user?.id, req.user?.agentProfileId || null
    ];

    // Notice the specific status field casting rule: 'active'::property_status
    const insertQuery = `
      INSERT INTO properties (
        title, description, price, property_type, status, beds, baths, sqft, 
        address, city, state, zip_code, latitude, longitude, photos, listed_by, agent_id
      ) VALUES ($1, $2, $3, $4, 'active'::property_status, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16) 
      RETURNING *`;

    const propertyResult = await client.query(insertQuery, fields);

    if (req.user?.role === 'Agent') {
      await client.query(
        'UPDATE agent_profiles SET active_listings_count = active_listings_count + 1 WHERE id = $1',
        [req.user.agentProfileId]
      );
    }

    await client.query('COMMIT');
    return res.status(201).json(propertyResult.rows[0]);
  } catch (error) {
    await client.query('ROLLBACK');
    console.error(error);
    return res.status(500).json({ error: 'Transactional processing failure writing real estate data assets.' });
  } finally {
    client.release();
  }
});

// Advanced Performance Filter mapping cleanly to your conditional index layout
router.get('/', [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('minPrice').optional().isFloat().toFloat(),
  query('maxPrice').optional().isFloat().toFloat(),
  query('beds').optional().isInt().toInt(),
  query('baths').optional().isInt().toInt()
], validateFields, async (req: Request, res: Response) => {
  try {
    const page = (req.query.page as unknown as number) || 1;
    const limit = (req.query.limit as unknown as number) || 20;
    const { search, minPrice, maxPrice, beds, baths, type } = req.query;
    const offset = (page - 1) * limit;

    let queryText = `SELECT * FROM properties WHERE status = 'active'::property_status`;
    let countQueryText = `SELECT COUNT(*) FROM properties WHERE status = 'active'::property_status`;
    let params: any[] = [];
    let paramCounter = 1;

    if (search) {
      queryText += ` AND (city ILIKE $${paramCounter} OR state ILIKE $${paramCounter} OR zip_code ILIKE $${paramCounter})`;
      countQueryText += ` AND (city ILIKE $${paramCounter} OR state ILIKE $${paramCounter} OR zip_code ILIKE $${paramCounter})`;
      params.push(`%${search}%`);
      paramCounter++;
    }

    if (minPrice !== undefined) {
      queryText += ` AND price >= $${paramCounter}`;
      countQueryText += ` AND price >= $${paramCounter}`;
      params.push(minPrice);
      paramCounter++;
    }

    if (maxPrice !== undefined) {
      queryText += ` AND price <= $${paramCounter}`;
      countQueryText += ` AND price <= $${paramCounter}`;
      params.push(maxPrice);
      paramCounter++;
    }

    if (beds !== undefined) {
      queryText += ` AND beds = $${paramCounter}`;
      countQueryText += ` AND beds = $${paramCounter}`;
      params.push(beds);
      paramCounter++;
    }

    if (baths !== undefined) {
      queryText += ` AND baths = $${paramCounter}`;
      countQueryText += ` AND baths = $${paramCounter}`;
      params.push(baths);
      paramCounter++;
    }

    if (type) {
      queryText += ` AND property_type = $${paramCounter}`;
      countQueryText += ` AND property_type = $${paramCounter}`;
      params.push(type);
      paramCounter++;
    }

    const countParams = [...params];

    queryText += ` ORDER BY created_at DESC LIMIT $${paramCounter} OFFSET $${paramCounter + 1}`;
    params.push(limit, offset);

    const dataPromise = db.query(queryText, params);
    const countPromise = db.query(countQueryText, countParams);

    const [dataResult, countResult] = await Promise.all([dataPromise, countPromise]);
    const totalRecords = parseInt(countResult.rows[0].count);

    return res.json({
      metadata: {
        totalRecords,
        totalPages: Math.ceil(totalRecords / limit),
        currentPage: page,
        limit
      },
      listings: dataResult.rows
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Search retrieval pipeline database system failure.' });
  }
});

export default router;
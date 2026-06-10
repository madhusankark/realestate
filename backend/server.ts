import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.routes.js';
import propertyRoutes from './routes/property.routes.js';
import { apiLimiter } from './middleware/rateLimiter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? ['https://yourrealestateplatform.com'] : '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Attach api limiting safety rules
app.use('/api', apiLimiter);

// Connect routing layers
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);

// Global Error Catch Interceptor
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('💥 Unhandled Runtime Context Event Intercepted:', err.stack);
  res.status(500).json({ error: 'Fatal operation context exception parsing failure. Secure fallback activated.' });
});

app.listen(PORT, () => {
  console.log(`🚀 Production TypeScript ecosystem listening for data traffic on port ${PORT}`);
});
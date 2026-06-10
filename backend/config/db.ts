import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

pool.on('connect', () => {
  console.log('🔒 Secure connection established with Supabase PostgreSQL cluster.');
});

pool.on('error', (err: Error) => {
  console.error('❌ Unexpected database pool connection failure:', err);
});

export default {
  query: (text: string, params?: any[]) => pool.query(text, params),
  pool
};
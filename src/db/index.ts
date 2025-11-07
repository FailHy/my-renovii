import 'dotenv/config';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

// Debug: cek apakah variabel terbaca
console.log('DATABASE_URL =', process.env.DATABASE_URL);

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('❌ DATABASE_URL is not defined. Check your .env file.');
}

const sql = neon(connectionString);
export const db = drizzle(sql);

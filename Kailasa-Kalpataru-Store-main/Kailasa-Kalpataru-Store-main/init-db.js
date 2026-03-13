// Database initialization script
import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Find the database file
const dbPath = path.join(__dirname, '.wrangler/state/v3/d1/miniflare-D1DatabaseObject');
const files = fs.readdirSync(dbPath);
const sqliteFile = files.find(f => f.endsWith('.sqlite'));

if (!sqliteFile) {
  console.error('Database file not found!');
  process.exit(1);
}

const dbFilePath = path.join(dbPath, sqliteFile);
console.log(`Initializing database: ${dbFilePath}`);

// Open database
const db = new Database(dbFilePath);

// Read and execute schema
const schema = fs.readFileSync(path.join(__dirname, 'migrations/0001_initial_schema.sql'), 'utf8');
db.exec(schema);
console.log('✅ Schema applied successfully');

// Read and execute seed data
const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
db.exec(seed);
console.log('✅ Seed data inserted successfully');

// Verify
const count = db.prepare('SELECT COUNT(*) as count FROM products').get();
console.log(`✅ Database initialized with ${count.count} products`);

db.close();
console.log('✅ Database initialization complete!');

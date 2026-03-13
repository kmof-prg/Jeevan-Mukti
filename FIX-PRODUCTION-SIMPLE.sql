-- SAFEST FIX: Add 'program' and 'seva' to product_type constraint
-- Run this in Cloudflare D1 Console: https://dash.cloudflare.com
-- Workers & Pages → D1 → kalpataru-store-db → Console

-- Step 1: Disable foreign key checks temporarily
PRAGMA foreign_keys = OFF;

-- Step 2: Create new products table with updated constraint
CREATE TABLE products_temp (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  short_description TEXT,
  price REAL NOT NULL,
  compare_at_price REAL,
  category_id INTEGER,
  product_type TEXT NOT NULL CHECK(product_type IN ('physical', 'book', 'digital_pdf', 'digital_audio', 'digital_video', 'program', 'seva')),
  digital_file_url TEXT,
  digital_file_type TEXT,
  image_url TEXT,
  gallery_images TEXT,
  stock_quantity INTEGER DEFAULT 0,
  display_order INTEGER DEFAULT 0,
  is_featured INTEGER DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  sku TEXT UNIQUE,
  weight REAL,
  dimensions TEXT,
  vendor_name TEXT,
  vendor_url TEXT,
  tags TEXT,
  meta_title TEXT,
  meta_description TEXT,
  view_count INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Step 3: Copy all existing products
INSERT INTO products_temp SELECT * FROM products;

-- Step 4: Drop old products table
DROP TABLE products;

-- Step 5: Rename temp table to products
ALTER TABLE products_temp RENAME TO products;

-- Step 6: Re-enable foreign key checks
PRAGMA foreign_keys = ON;

-- Step 7: Verify it worked
SELECT id, name, product_type FROM products LIMIT 5;

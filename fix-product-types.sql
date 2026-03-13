-- Fix product types constraint to allow 'program' and 'seva'
-- Run this in Cloudflare D1 Console for production database

-- Step 1: Create new table with updated constraint
CREATE TABLE products_new (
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
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Step 2: Copy all data from old table
INSERT INTO products_new SELECT * FROM products;

-- Step 3: Drop old table
DROP TABLE products;

-- Step 4: Rename new table
ALTER TABLE products_new RENAME TO products;

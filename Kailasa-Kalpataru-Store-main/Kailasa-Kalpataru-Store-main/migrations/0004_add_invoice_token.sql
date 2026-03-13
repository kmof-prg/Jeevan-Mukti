-- Add secure invoice token to orders table
ALTER TABLE orders ADD COLUMN invoice_token TEXT;

-- Create unique index for faster lookups
CREATE INDEX idx_orders_invoice_token ON orders(invoice_token);

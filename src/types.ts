// Type definitions for Kailasa Kalpataru Store

export type Bindings = {
  DB: D1Database;
  R2: R2Bucket;
  Business_Public_Key: string;
  Business_Private_Key: string;
  TerNO: string;
  ADMIN_PASSWORD?: string;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  compare_at_price?: number;
  category_id: number;
  product_type: 'physical' | 'book' | 'digital_pdf' | 'digital_audio' | 'digital_video' | 'program' | 'seva';
  digital_file_url?: string;
  digital_file_type?: string;
  image_url?: string;
  gallery_images?: string;
  stock_quantity: number;
  is_featured: number;
  is_active: number;
  sku?: string;
  weight?: number;
  dimensions?: string;
  vendor_name?: string;
  vendor_url?: string;
  tags?: string;
  meta_title?: string;
  meta_description?: string;
  view_count: number;
  created_at: string;
  updated_at: string;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  parent_id?: number;
  display_order: number;
  is_active: number;
  created_at: string;
  updated_at: string;
};

export type Order = {
  id: number;
  order_number: string;
  customer_email: string;
  customer_name: string;
  customer_phone?: string;
  shipping_address?: string;
  billing_address?: string;
  subtotal: number;
  tax: number;
  shipping_cost: number;
  total: number;
  currency: string;
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  payment_method?: string;
  payment_id?: string;
  payment_details?: string;
  order_status: 'processing' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  notes?: string;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
  updated_at: string;
};

export type OrderItem = {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  product_type: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  digital_download_token?: string;
  digital_download_expires_at?: string;
  digital_download_count: number;
  created_at: string;
};

export type CartItem = {
  product_id: number;
  product_name: string;
  product_type: string;
  price: number;
  quantity: number;
  image_url?: string;
};

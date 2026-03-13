# 🕉️ Kailasa Kalpataru Store

**"Fulfilling Every Desire, Manifesting Divine Abundance"**

A beautiful, fully-functional e-commerce platform dedicated to spiritual products, inspired by the sacred mission of KAILASA and SPH Nithyananda Paramashivam.

---

## 🌟 Project Overview

**Kailasa Kalpataru Store** is a comprehensive e-commerce website built with modern web technologies, featuring:

- **Beautiful, Aesthetic Design**: Soft, divine colors inspired by kailasa.org
- **Full E-commerce Functionality**: Product browsing, shopping cart, checkout, and payment processing
- **Multiple Product Types**: Physical products, books, digital PDFs, audio, and video content
- **Admin Dashboard**: Complete product and order management system
- **Secure Digital Delivery**: Automatic download links for digital products after purchase
- **Responsive Design**: Mobile-friendly interface with elegant UI/UX

---

## 🎯 Completed Features

### ✅ Frontend (Customer-Facing)

1. **Home Page**
   - Hero section with sacred imagery and mission statement
   - Featured products carousel
   - Category navigation
   - About Kailasa preview section

2. **Products Page**
   - Grid display with filtering by category, type, and featured status
   - Product cards with images, prices, and add-to-cart functionality
   - Responsive layout (1-4 columns based on screen size)

3. **Product Detail Page**
   - Full product information
   - Price display with compare-at pricing
   - Add to cart and buy now options
   - Product type indicators

4. **Shopping Cart**
   - View all cart items
   - Quantity management (increase/decrease)
   - Remove items
   - Subtotal, shipping, and total calculation
   - Persistent cart using localStorage

5. **Checkout Page**
   - Customer information form
   - Shipping address (for physical products)
   - Payment method selection (Razorpay, Stripe, PayPal)
   - Order summary
   - Guest checkout (no login required)

6. **About Page**
   - Comprehensive information about Kalpataru
   - SPH Nithyananda Paramashivam's mission
   - KAILASA nation overview
   - Store mission and values

### ✅ Backend API

1. **Product Management**
   - `GET /api/products` - List products with filters
   - `GET /api/products/:slug` - Get single product details
   - `GET /api/categories` - List all categories
   - `POST /api/admin/products` - Create/update products
   - `DELETE /api/admin/products/:id` - Delete/deactivate products

2. **Order Processing**
   - `POST /api/orders` - Create new order
   - `GET /api/orders/:orderId` - Get order details
   - `POST /api/orders/:orderId/payment` - Update payment status
   - `GET /api/admin/orders` - List all orders (admin)

3. **Digital Product Delivery**
   - Automatic download token generation
   - Secure temporary links with expiration
   - Download count tracking

### ✅ Admin Dashboard

1. **Statistics Overview**
   - Total orders
   - Total products
   - Total revenue
   - Customer count

2. **Order Management**
   - View all orders
   - Order status tracking
   - Payment status monitoring
   - Customer information display

3. **Product Management**
   - View all products
   - Quick product status toggle
   - Delete/deactivate products
   - Product type filtering

4. **Add Product Form**
   - Complete product information input
   - Product type selection
   - Pricing with compare-at pricing
   - Featured status toggle
   - Category assignment

### ✅ Database Schema

**Tables Implemented:**
- `products` - All product information
- `categories` - Product categorization
- `orders` - Order records
- `order_items` - Individual order items
- `digital_downloads` - Secure download links
- `admin_users` - Admin access control
- `coupons` - Discount codes
- `newsletter_subscribers` - Email subscribers

**Sample Data:** 15 products across all categories (books, audio, video, PDFs, physical items)

---

## 🎨 Design Aesthetic

### Color Palette (Kailasa-Inspired)

```css
kailasa-gold: #D4AF37      /* Sacred gold for highlights */
kailasa-saffron: #FF9933   /* Divine saffron for accents */
kailasa-burgundy: #800020  /* Deep burgundy for headers */
kailasa-cream: #F5F5DC     /* Soft cream for backgrounds */
kailasa-sage: #9CAF88      /* Calming sage green */
kailasa-lotus: #FFB3D9     /* Lotus pink for softness */
kailasa-divine: #E6E6FA    /* Lavender for divinity */
kailasa-sacred: #8B4513    /* Sacred brown for depth */
```

### Typography
- **Headings**: Cinzel (serif, elegant)
- **Body**: Lora (serif, readable)

### Design Elements
- Mandala background patterns
- Lotus flower gradients
- Sacred border styling
- Golden accents throughout
- Soft shadows and hover effects

---

## 📊 Data Models

### Product Types
1. **Physical Products** - Shipped items (e.g., Rudraksha mala beads, sacred vessels)
2. **Books** - Physical spiritual books
3. **Digital PDFs** - E-books and manuals
4. **Digital Audio** - Podcasts, mantras, meditations
5. **Digital Video** - Courses and workshops

### Product Structure
```typescript
{
  id: number
  name: string
  slug: string
  description: string
  short_description: string
  price: number
  compare_at_price?: number
  category_id: number
  product_type: 'physical' | 'book' | 'digital_pdf' | 'digital_audio' | 'digital_video'
  digital_file_url?: string
  image_url?: string
  stock_quantity: number
  is_featured: boolean
  is_active: boolean
  sku: string
  tags: string[] (JSON)
  view_count: number
}
```

### Order Flow
1. Customer adds products to cart (localStorage)
2. Proceeds to checkout, fills information
3. Creates order via `POST /api/orders`
4. Payment processing (simulated for demo)
5. Payment status updated via `POST /api/orders/:id/payment`
6. For digital products: download tokens automatically generated
7. Email confirmation sent (to be implemented)

---

## 🚀 Technology Stack

### Frontend
- **HTML5/CSS3** - Semantic markup and modern styling
- **TailwindCSS** - Utility-first CSS via CDN
- **JavaScript (ES6+)** - Interactive functionality
- **Axios** - HTTP client for API calls
- **FontAwesome** - Beautiful icons

### Backend
- **Hono Framework** - Lightweight, fast web framework
- **TypeScript** - Type-safe development
- **Cloudflare Workers** - Edge runtime
- **Cloudflare D1** - SQLite database
- **Cloudflare R2** - Object storage (configured)

### Development Tools
- **Vite** - Build tool
- **Wrangler** - Cloudflare CLI
- **PM2** - Process manager
- **Git** - Version control

---

## 📁 Project Structure

```
webapp/
├── src/
│   ├── index.tsx              # Main Hono application (91KB)
│   └── types.ts               # TypeScript type definitions
├── public/
│   └── static/
│       └── app.js             # Frontend JavaScript utilities
├── migrations/
│   └── 0001_initial_schema.sql # Database schema
├── seed.sql                   # Sample data
├── init-db.js                 # Database initialization script
├── ecosystem.config.cjs       # PM2 configuration
├── wrangler.jsonc            # Cloudflare configuration
├── vite.config.ts            # Vite build configuration
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

---

## 🛠️ Local Development

### Prerequisites
- Node.js 20+
- npm or pnpm
- PM2 (pre-installed in sandbox)

### Setup & Run

```bash
# Install dependencies
npm install

# Initialize database
node init-db.js

# Build the project
npm run build

# Start development server
pm2 start ecosystem.config.cjs

# Or use npm script
npm run dev:d1

# View logs
pm2 logs kalpataru-store --nostream

# Stop server
pm2 stop kalpataru-store
```

### Available Scripts

```json
{
  "dev": "vite",
  "dev:sandbox": "wrangler pages dev dist --ip 0.0.0.0 --port 3000",
  "dev:d1": "wrangler pages dev dist --d1=kalpataru-store-db --local --ip 0.0.0.0 --port 3000",
  "build": "vite build",
  "deploy": "npm run build && wrangler pages deploy dist",
  "db:migrate:local": "wrangler d1 migrations apply kalpataru-store-db --local",
  "db:migrate:prod": "wrangler d1 migrations apply kalpataru-store-db"
}
```

---

## 🌐 URLs

### Development
- **Local**: http://localhost:3000
- **Public Sandbox**: https://3000-i49xgfaey3tu11fvtkxcm-2b54fc91.sandbox.novita.ai

### API Endpoints
- `GET /api/products` - List products
- `GET /api/products/:slug` - Product details
- `GET /api/categories` - List categories
- `POST /api/orders` - Create order
- `GET /api/admin/orders` - List orders (admin)
- `POST /api/admin/products` - Manage products (admin)

### Pages
- `/` - Home
- `/products` - Product listing
- `/products/:slug` - Product detail
- `/cart` - Shopping cart
- `/checkout` - Checkout
- `/about` - About Kailasa
- `/admin` - Admin dashboard

---

## 📝 Sample Products

The store is pre-loaded with 15 curated spiritual products:

**Books (3)**
- The Science of Kalpataru - $29.99
- Living Enlightenment - $24.99
- Bhagavad Gita Commentary - $34.99

**Digital Audio (3)**
- Kalpataru Meditation Series - $19.99
- Nithya Dhyaan - Daily Practice - $14.99
- Mantras for Inner Peace - $12.99

**Digital Videos (3)**
- Kalpataru Workshop Complete - $49.99
- Inner Awakening Course - $99.99
- Third Eye Activation - $39.99

**PDFs & E-Books (3)**
- 108 Sacred Mantras PDF - $9.99
- Vedic Astrology Guide - $19.99
- Kundalini Awakening Manual - $24.99

**Physical Products (3)**
- Rudraksha Mala Beads - $44.99
- Copper Kalasha Set - $79.99
- Nithyananda Linga - $149.99

---

## 🎯 Features Not Yet Implemented

### High Priority
1. **Payment Gateway Integration**
   - Real Razorpay API integration
   - Stripe payment processing
   - PayPal integration
   - Payment webhooks

2. **Digital Product Storage**
   - Cloudflare R2 file upload
   - Secure download URLs
   - File type validation
   - Size limits

3. **Email Notifications**
   - Order confirmation emails
   - Digital product delivery emails
   - Admin notifications
   - Newsletter system

4. **User Authentication**
   - Customer accounts (optional)
   - Order history
   - Saved addresses
   - Wishlist

### Medium Priority
5. **Search Functionality**
   - Product search
   - Filter combinations
   - Price range filters
   - Sort options

6. **Reviews & Ratings**
   - Product reviews
   - Star ratings
   - Customer testimonials

7. **Inventory Management**
   - Stock tracking
   - Low stock alerts
   - Out of stock handling
   - Vendor management

8. **Analytics**
   - Sales reports
   - Popular products
   - Customer insights
   - Revenue tracking

### Low Priority
9. **Advanced Features**
   - Coupon system (schema ready)
   - Newsletter (schema ready)
   - Multi-currency support
   - International shipping
   - Dropshipping integration
   - Print-on-demand integration

---

## 🔐 Security Considerations

### Current Implementation
- CORS enabled for API routes
- Input validation on forms
- SQL prepared statements (prevents injection)
- Guest checkout (no password storage)

### To Implement
- Admin authentication
- CSRF protection
- Rate limiting
- API key management for payment gateways
- Secure file storage
- Download link expiration
- Payment token encryption

---

## 📦 Deployment

### Cloudflare Pages Deployment

**Prerequisites:**
1. Cloudflare account
2. Cloudflare API token configured
3. D1 database created on Cloudflare
4. R2 bucket created (optional)

**Steps:**

```bash
# 1. Create production D1 database
npx wrangler d1 create kalpataru-store-db

# 2. Update wrangler.jsonc with database_id

# 3. Apply migrations to production
npm run db:migrate:prod

# 4. Build and deploy
npm run deploy

# 5. Set environment variables/secrets
npx wrangler pages secret put RAZORPAY_KEY_ID
npx wrangler pages secret put RAZORPAY_KEY_SECRET
```

### Environment Variables

For production deployment, configure these secrets:

- `RAZORPAY_KEY_ID` - Razorpay API key
- `RAZORPAY_KEY_SECRET` - Razorpay secret
- `STRIPE_API_KEY` - Stripe secret key
- `SMTP_HOST` - Email server host
- `SMTP_USER` - Email username
- `SMTP_PASS` - Email password
- `ADMIN_PASSWORD_HASH` - Hashed admin password

---

## 👥 Admin Access

**Default Admin Credentials (Development Only):**
- Access: http://localhost:3000/admin
- Note: No authentication implemented yet - for development only

**Admin Capabilities:**
- View all orders and their status
- Manage products (create, edit, delete)
- View sales statistics
- Monitor customer activity

---

## 🙏 About the Mission

This store embodies the sacred mission of **Kalpataru** - the wish-fulfilling tree of Hindu tradition. Through the divine grace of **SPH Nithyananda Paramashivam** and the eternal wisdom of **KAILASA**, we aim to:

1. **Fulfill Material & Spiritual Desires** - Provide products that support both material prosperity and spiritual growth
2. **Preserve Hindu Knowledge** - Share ancient sciences and spiritual teachings
3. **Support KAILASA's Mission** - Every purchase contributes to the revival of enlightened Hindu civilization
4. **Empower Seekers Globally** - Make spiritual resources accessible worldwide

---

## 📞 Contact & Support

- **Email**: contact@kailasa-kalpataru.org
- **Website**: https://kailaasa.org
- **GitHub**: [Your Repository URL]

---

## 📄 License

This project is created for **KAILASA** and SPH Nithyananda Paramashivam's mission.

---

## 🎉 Acknowledgments

- **SPH Nithyananda Paramashivam** - For the divine wisdom and inspiration
- **KAILASA** - For the vision of preserving Hindu civilization
- **Cloudflare** - For providing edge computing platform
- **Hono Framework** - For the lightweight, fast web framework

---

## 🔮 Recommended Next Steps

1. **Integrate Real Payment Gateway**
   - Set up Razorpay account
   - Implement payment webhooks
   - Test payment flow end-to-end

2. **Upload Product Images**
   - Create product imagery
   - Upload to Cloudflare R2
   - Update product records with image URLs

3. **Implement Email System**
   - Choose email service (SendGrid, Mailgun)
   - Create email templates
   - Set up transactional emails

4. **Add Admin Authentication**
   - Implement JWT or session-based auth
   - Create login page
   - Protect admin routes

5. **Deploy to Production**
   - Configure Cloudflare account
   - Deploy to Cloudflare Pages
   - Configure custom domain

6. **Marketing & SEO**
   - Optimize meta tags
   - Create sitemap
   - Set up analytics
   - Social media integration

---

## 📊 Current Statistics

- **Total Products**: 15 (across 5 categories)
- **Product Types**: 5 (Physical, Books, PDFs, Audio, Video)
- **API Endpoints**: 11
- **Database Tables**: 8
- **Frontend Pages**: 7
- **Code Size**: ~91KB (minified worker)
- **Database Schema**: ~6KB

---

**🕉️ May this store fulfill the desires of all seekers and contribute to the manifestation of divine abundance in their lives!**

**Nithyananda Paramashivam Ki Jai!**
# PayWB Integration - Tue Feb  3 05:24:36 UTC 2026

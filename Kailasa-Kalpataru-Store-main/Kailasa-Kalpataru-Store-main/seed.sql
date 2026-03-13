-- Seed Data for Kailasa Kalpataru Store

-- Insert Categories
INSERT OR IGNORE INTO categories (name, slug, description, display_order, is_active) VALUES 
  ('Books', 'books', 'Sacred books and spiritual literature', 1, 1),
  ('Digital Audio', 'digital-audio', 'Podcasts, mantras, and spiritual teachings', 2, 1),
  ('Digital Videos', 'digital-videos', 'Video courses and spiritual discourses', 3, 1),
  ('PDFs & E-Books', 'pdfs-ebooks', 'Digital downloads of spiritual texts', 4, 1),
  ('Physical Products', 'physical-products', 'Spiritual items and artifacts', 5, 1),
  ('Featured Collection', 'featured', 'Specially curated spiritual offerings', 0, 1);

-- Insert Sample Products with Image URLs
INSERT OR IGNORE INTO products (name, slug, description, short_description, price, compare_at_price, category_id, product_type, is_featured, is_active, sku, tags, image_url) VALUES 

-- Physical Books
('The Science of Kalpataru', 'science-of-kalpataru', 'Discover the ancient science of manifestation as taught by SPH Nithyananda Paramashivam. This comprehensive guide reveals the secrets of the Kalpataru - the wish-fulfilling tree of Hindu tradition.', 'Ancient science of manifestation and wish fulfillment', 29.99, 39.99, 1, 'book', 1, 1, 'BOOK-001', '["manifestation", "spirituality", "kalpataru"]', 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop'),

('Living Enlightenment', 'living-enlightenment', 'A transformative journey into the depths of consciousness and enlightenment. Learn practical techniques for awakening your inner divinity.', 'Journey to consciousness and enlightenment', 24.99, 34.99, 1, 'book', 1, 1, 'BOOK-002', '["enlightenment", "consciousness", "spirituality"]', 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=400&h=600&fit=crop'),

('Bhagavad Gita Commentary', 'bhagavad-gita-commentary', 'An enlightening commentary on the timeless wisdom of Bhagavad Gita, bringing ancient knowledge to modern seekers.', 'Timeless wisdom for modern seekers', 34.99, 44.99, 1, 'book', 0, 1, 'BOOK-003', '["bhagavad-gita", "hindu-scripture", "wisdom"]', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop'),

-- Digital Audio/Podcasts
('Kalpataru Meditation Series', 'kalpataru-meditation-series', 'A powerful collection of guided meditations for manifestation and spiritual growth. Includes 12 transformative sessions led by enlightened masters.', '12 guided meditations for manifestation', 19.99, 29.99, 2, 'digital_audio', 1, 1, 'AUDIO-001', '["meditation", "guided", "manifestation"]', 'https://images.unsplash.com/photo-1528319725582-ddc096101511?w=400&h=400&fit=crop'),

('Nithya Dhyaan - Daily Practice', 'nithya-dhyaan-daily', 'Daily meditation practices for inner transformation. 30-day audio program for establishing a powerful spiritual routine.', '30-day daily meditation program', 14.99, 24.99, 2, 'digital_audio', 0, 1, 'AUDIO-002', '["meditation", "daily-practice", "transformation"]', 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop'),

('Mantras for Inner Peace', 'mantras-inner-peace', 'Sacred mantras and chants for peace, prosperity, and spiritual awakening. High-quality audio recordings with explanations.', 'Sacred mantras and powerful chants', 12.99, 19.99, 2, 'digital_audio', 1, 1, 'AUDIO-003', '["mantras", "chanting", "peace"]', 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=400&fit=crop'),

-- Digital Videos
('Kalpataru Workshop Complete', 'kalpataru-workshop-complete', 'Full video recording of the transformative Kalpataru workshop. Experience the power of divine blessings and manifestation techniques.', 'Complete Kalpataru workshop video', 49.99, 79.99, 3, 'digital_video', 1, 1, 'VIDEO-001', '["kalpataru", "workshop", "manifestation"]', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop'),

('Inner Awakening Course', 'inner-awakening-course', 'Comprehensive 21-day video course for spiritual awakening and self-realization. Transform your life through ancient yogic practices.', '21-day spiritual awakening program', 99.99, 149.99, 3, 'digital_video', 1, 1, 'VIDEO-002', '["awakening", "course", "yoga"]', 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop'),

('Third Eye Activation', 'third-eye-activation', 'Step-by-step video guide to awakening your third eye and developing intuitive abilities. Includes practices and techniques.', 'Awaken your intuitive vision', 39.99, 59.99, 3, 'digital_video', 0, 1, 'VIDEO-003', '["third-eye", "intuition", "activation"]', 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&h=400&fit=crop'),

-- PDFs & E-Books
('108 Sacred Mantras PDF', '108-sacred-mantras-pdf', 'Complete collection of 108 powerful mantras with meanings, pronunciations, and benefits. Beautifully formatted digital book.', 'Complete mantra collection', 9.99, 14.99, 4, 'digital_pdf', 0, 1, 'PDF-001', '["mantras", "ebook", "sacred"]', 'https://images.unsplash.com/photo-1506452819137-0422416856b8?w=400&h=600&fit=crop'),

('Vedic Astrology Guide', 'vedic-astrology-guide-pdf', 'Comprehensive guide to understanding Vedic astrology and your cosmic blueprint. Includes charts and interpretation methods.', 'Your cosmic blueprint revealed', 19.99, 29.99, 4, 'digital_pdf', 0, 1, 'PDF-002', '["astrology", "vedic", "guide"]', 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop'),

('Kundalini Awakening Manual', 'kundalini-awakening-manual', 'Detailed manual for safe kundalini awakening practices. Includes chakra work, pranayama, and energy techniques.', 'Safe kundalini awakening practices', 24.99, 34.99, 4, 'digital_pdf', 1, 1, 'PDF-003', '["kundalini", "chakras", "awakening"]', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop'),

-- Physical Products
('Rudraksha Mala Beads', 'rudraksha-mala-beads', 'Authentic 108-bead Rudraksha mala for meditation and spiritual practice. Blessed and energized for maximum benefit.', 'Sacred meditation beads', 44.99, 59.99, 5, 'physical', 1, 1, 'PHYS-001', '["rudraksha", "mala", "meditation"]', 'https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?w=400&h=400&fit=crop'),

('Copper Kalasha Set', 'copper-kalasha-set', 'Traditional copper kalasha (sacred vessel) for puja and spiritual ceremonies. Handcrafted with intricate designs.', 'Sacred copper vessel for worship', 79.99, 99.99, 5, 'physical', 0, 1, 'PHYS-002', '["kalasha", "puja", "copper"]', 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop'),

('Nithyananda Linga', 'nithyananda-linga', 'Sacred Linga blessed by SPH Nithyananda Paramashivam. Powerful spiritual tool for meditation and worship.', 'Blessed sacred Linga', 149.99, 199.99, 5, 'physical', 1, 1, 'PHYS-003', '["linga", "sacred", "blessed"]', 'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=400&h=400&fit=crop');

-- Insert Default Admin User (password: admin123 - hashed)
-- Note: In production, use proper password hashing
INSERT OR IGNORE INTO admin_users (username, email, password_hash, full_name, role, is_active) VALUES 
  ('admin', 'admin@kailasa.org', 'placeholder_hash_change_in_production', 'Administrator', 'admin', 1);

-- Insert Sample Coupon
INSERT OR IGNORE INTO coupons (code, description, discount_type, discount_value, min_order_value, max_uses, is_active) VALUES 
  ('DIVINE10', 'Divine Blessings - 10% Off', 'percentage', 10, 25, 100, 1),
  ('FIRSTORDER', 'First Order - $5 Off', 'fixed', 5, 20, 1000, 1);

-- =====================================================
-- PERSONAL TOUR COMPOSER
-- CLOUDFLARE D1 DATABASE SCHEMA
-- =====================================================

CREATE TABLE IF NOT EXISTS tours (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  destination TEXT NOT NULL,
  description TEXT DEFAULT '',
  price TEXT DEFAULT '',
  date TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  is_current INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS banners (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tour_id INTEGER,
  title TEXT NOT NULL,
  date_text TEXT DEFAULT '',
  price_text TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  extra_text TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tour_id) REFERENCES tours(id)
);

CREATE TABLE IF NOT EXISTS gallery (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image_url TEXT NOT NULL,
  caption TEXT DEFAULT '',
  destination_id TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  site_title TEXT DEFAULT 'Personal Tour Composer',
  phone TEXT DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_tours_current ON tours(is_current);
CREATE INDEX IF NOT EXISTS idx_banners_tour ON banners(tour_id);
CREATE INDEX IF NOT EXISTS idx_gallery_destination ON gallery(destination_id);

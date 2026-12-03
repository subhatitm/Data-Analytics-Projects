-- Analyst Path practice data for SQLite. Open a fresh SQLite Fiddle tab,
-- paste this whole file into the input box, and choose Run.
-- These temporary tables last for this database session only.
CREATE TEMP TABLE IF NOT EXISTS sales (
  order_id INTEGER PRIMARY KEY,
  region TEXT NOT NULL,
  product TEXT NOT NULL,
  units INTEGER NOT NULL,
  unit_price INTEGER NOT NULL,
  order_date TEXT NOT NULL
);

CREATE TEMP TABLE IF NOT EXISTS products (
  product TEXT PRIMARY KEY,
  supplier TEXT
);

INSERT OR IGNORE INTO temp.sales
  (order_id, region, product, units, unit_price, order_date)
VALUES
  (101, 'East', 'Tea',    2, 5, '2025-01-01'),
  (102, 'West', 'Coffee', 1, 8, '2025-01-02'),
  (103, 'East', 'Coffee', 3, 8, '2025-01-03'),
  (104, 'West', 'Tea',    4, 5, '2025-01-04');

INSERT OR IGNORE INTO temp.products (product, supplier)
VALUES
  ('Tea', 'Leaf House'),
  ('Coffee', NULL);

-- One row represents one order. Four rows confirm the sample is ready.
SELECT COUNT(*) AS orders_loaded FROM sales;

-- Dynamic QR Studio. Apply after 0002_link_organisation.sql.
ALTER TABLE qr_codes ADD COLUMN qr_type TEXT NOT NULL DEFAULT 'static';
ALTER TABLE qr_codes ADD COLUMN token TEXT;
ALTER TABLE qr_codes ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1;
ALTER TABLE qr_codes ADD COLUMN campaign_id TEXT REFERENCES campaigns(id) ON DELETE SET NULL;
ALTER TABLE qr_codes ADD COLUMN foreground TEXT NOT NULL DEFAULT '#172B35';
ALTER TABLE qr_codes ADD COLUMN background TEXT NOT NULL DEFAULT '#FFFFFF';
ALTER TABLE qr_codes ADD COLUMN updated_at TEXT;
UPDATE qr_codes SET updated_at=CURRENT_TIMESTAMP WHERE updated_at IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_qr_token ON qr_codes(token) WHERE token IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_qr_campaign ON qr_codes(campaign_id);
CREATE TABLE IF NOT EXISTS qr_scan_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  qr_id TEXT NOT NULL REFERENCES qr_codes(id) ON DELETE CASCADE,
  scanned_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  referrer TEXT,
  country TEXT,
  device_type TEXT
);
CREATE INDEX IF NOT EXISTS idx_qr_scans_qr_date ON qr_scan_events(qr_id,scanned_at DESC);

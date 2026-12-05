-- Smolr link organisation: groups and campaigns
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS link_groups (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, name)
);
CREATE INDEX IF NOT EXISTS idx_link_groups_user ON link_groups(user_id, created_at DESC);
CREATE TABLE IF NOT EXISTS campaigns (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, name)
);
CREATE INDEX IF NOT EXISTS idx_campaigns_user ON campaigns(user_id, created_at DESC);
ALTER TABLE links ADD COLUMN group_id TEXT REFERENCES link_groups(id) ON DELETE SET NULL;
ALTER TABLE links ADD COLUMN campaign_id TEXT REFERENCES campaigns(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_links_group ON links(group_id);
CREATE INDEX IF NOT EXISTS idx_links_campaign ON links(campaign_id);

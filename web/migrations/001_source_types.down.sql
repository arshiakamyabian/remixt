-- Undoes 001_source_types.up.sql. Run the old code first (the new code adds
-- these columns back on its first request). Songs and remixes hidden by
-- scripts/hide-unverified.mjs are made public again (after the triggers that
-- would keep them private are dropped), so nothing stays hidden by a column
-- that no longer exists.

DROP TRIGGER IF EXISTS remixt_track_publishable ON tracks;
DROP TRIGGER IF EXISTS remixt_remix_publishable ON remixes;
DROP TRIGGER IF EXISTS remixt_track_source_type ON tracks;
DROP TRIGGER IF EXISTS remixt_lanes_source_type ON remix_lanes;
-- With the backstop gone, what scripts/hide-unverified.mjs hid is public again.
UPDATE remixes SET published = true WHERE hidden_for_review;
UPDATE tracks SET visibility = 'public' WHERE hidden_for_review;

DROP FUNCTION IF EXISTS remixt_keep_track_private();
DROP FUNCTION IF EXISTS remixt_keep_remix_private();
DROP FUNCTION IF EXISTS remixt_track_type_changed();
DROP FUNCTION IF EXISTS remixt_lanes_changed();
DROP FUNCTION IF EXISTS remixt_remix_source_type(TEXT);

DROP INDEX IF EXISTS idx_tracks_source_type;
DROP INDEX IF EXISTS idx_remixes_source_type;

ALTER TABLE users DROP COLUMN IF EXISTS ban_reason;
ALTER TABLE users DROP COLUMN IF EXISTS banned_at;
ALTER TABLE users DROP COLUMN IF EXISTS copyright_strikes;

ALTER TABLE remixes DROP COLUMN IF EXISTS hidden_for_review;
ALTER TABLE remixes DROP CONSTRAINT IF EXISTS remixes_source_type_check;
ALTER TABLE remixes DROP COLUMN IF EXISTS source_type;

ALTER TABLE tracks DROP COLUMN IF EXISTS taken_down_report;
ALTER TABLE tracks DROP COLUMN IF EXISTS taken_down_at;
ALTER TABLE tracks DROP COLUMN IF EXISTS hidden_for_review;
ALTER TABLE tracks DROP COLUMN IF EXISTS cc_source_url;
ALTER TABLE tracks DROP COLUMN IF EXISTS cc_artist;
ALTER TABLE tracks DROP COLUMN IF EXISTS cc_license_url;
ALTER TABLE tracks DROP COLUMN IF EXISTS cc_license;
ALTER TABLE tracks DROP COLUMN IF EXISTS rights_confirmed_by;
ALTER TABLE tracks DROP COLUMN IF EXISTS fingerprint_checked_at;
ALTER TABLE tracks DROP COLUMN IF EXISTS fingerprint_match;
ALTER TABLE tracks DROP CONSTRAINT IF EXISTS tracks_source_type_check;
ALTER TABLE tracks DROP COLUMN IF EXISTS source_type;
-- rights_confirmed_at was there before this migration: kept.

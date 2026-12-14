-- 001 source types: where each song's music comes from, and the rule that
-- only "original" and "cc" music can be public (lib/sourceType.ts has the
-- same rules in TypeScript). Idempotent: the app also applies it on first
-- use (lib/sourceTypeStore.ts), since hosted databases don't get this run
-- on deploy. Undo with 001_source_types.down.sql
-- (`node scripts/migrate.mjs 001_source_types down`).
--
-- Existing songs and remixes become "unverified". Nothing is hidden or
-- deleted here: scripts/hide-unverified.mjs hides existing public ones
-- (reversibly) as a separate, deliberate step.

-- Songs -------------------------------------------------------------------------------------
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS source_type TEXT NOT NULL DEFAULT 'unverified';
DO $$ BEGIN
  ALTER TABLE tracks ADD CONSTRAINT tracks_source_type_check CHECK (source_type IN ('commercial', 'original', 'cc', 'unverified'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
-- The release the fingerprint service matched: { title, artist, label, score }.
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS fingerprint_match JSONB;
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS fingerprint_checked_at TIMESTAMPTZ;
-- The uploader's statement that they own the music (rights_confirmed_at already holds when).
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS rights_confirmed_at TIMESTAMPTZ;
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS rights_confirmed_by TEXT REFERENCES users(id) ON DELETE SET NULL;
-- Creative Commons imports: the license, the original artist and where it came from.
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS cc_license TEXT;
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS cc_license_url TEXT;
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS cc_artist TEXT;
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS cc_source_url TEXT;
-- Hidden by scripts/hide-unverified.mjs until re-verified (undone by its --undo).
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS hidden_for_review BOOLEAN NOT NULL DEFAULT false;
-- Taken down after a copyright claim (Admin → Reports): when, and which report.
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS taken_down_at TIMESTAMPTZ;
ALTER TABLE tracks ADD COLUMN IF NOT EXISTS taken_down_report TEXT;

-- Remixes -----------------------------------------------------------------------------------
ALTER TABLE remixes ADD COLUMN IF NOT EXISTS source_type TEXT NOT NULL DEFAULT 'unverified';
DO $$ BEGIN
  ALTER TABLE remixes ADD CONSTRAINT remixes_source_type_check CHECK (source_type IN ('commercial', 'original', 'cc', 'unverified'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
ALTER TABLE remixes ADD COLUMN IF NOT EXISTS hidden_for_review BOOLEAN NOT NULL DEFAULT false;

-- People: repeat infringers ----------------------------------------------------------------
ALTER TABLE users ADD COLUMN IF NOT EXISTS copyright_strikes INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS banned_at TIMESTAMPTZ;
ALTER TABLE users ADD COLUMN IF NOT EXISTS ban_reason TEXT;

-- A remix is as restricted as the most restricted song in it --------------------------------
CREATE OR REPLACE FUNCTION remixt_remix_source_type(rid TEXT) RETURNS TEXT AS $$
  SELECT CASE
    WHEN COUNT(*) = 0 THEN 'unverified'
    WHEN bool_or(t.source_type = 'commercial') THEN 'commercial'
    WHEN bool_or(t.source_type NOT IN ('original', 'cc')) THEN 'unverified'
    WHEN bool_or(t.source_type = 'cc') THEN 'cc'
    ELSE 'original'
  END
  FROM remix_lanes rl
  JOIN stems s ON s.id = rl.stem_id
  JOIN tracks t ON t.id = s.track_id
  WHERE rl.remix_id = rid
$$ LANGUAGE sql STABLE;

-- Lanes added, removed or swapped: the remix's type again.
CREATE OR REPLACE FUNCTION remixt_lanes_changed() RETURNS trigger AS $$
BEGIN
  IF TG_OP IN ('INSERT', 'UPDATE') THEN
    UPDATE remixes SET source_type = remixt_remix_source_type(NEW.remix_id) WHERE id = NEW.remix_id;
  END IF;
  IF TG_OP IN ('DELETE', 'UPDATE') THEN
    UPDATE remixes SET source_type = remixt_remix_source_type(OLD.remix_id) WHERE id = OLD.remix_id;
  END IF;
  RETURN NULL;
END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS remixt_lanes_source_type ON remix_lanes;
CREATE TRIGGER remixt_lanes_source_type AFTER INSERT OR UPDATE OF stem_id OR DELETE ON remix_lanes
  FOR EACH ROW EXECUTE FUNCTION remixt_lanes_changed();

-- A song's type changed (verified, taken down): every remix using it again.
CREATE OR REPLACE FUNCTION remixt_track_type_changed() RETURNS trigger AS $$
BEGIN
  UPDATE remixes r SET source_type = remixt_remix_source_type(r.id)
  WHERE r.id IN (SELECT rl.remix_id FROM remix_lanes rl JOIN stems s ON s.id = rl.stem_id WHERE s.track_id = NEW.id);
  RETURN NULL;
END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS remixt_track_source_type ON tracks;
CREATE TRIGGER remixt_track_source_type AFTER UPDATE OF source_type ON tracks
  FOR EACH ROW WHEN (OLD.source_type IS DISTINCT FROM NEW.source_type)
  EXECUTE FUNCTION remixt_track_type_changed();

-- The backstop: nothing commercial or unverified is ever made public, whatever
-- code writes it. It's kept private instead of failing the write.
CREATE OR REPLACE FUNCTION remixt_keep_remix_private() RETURNS trigger AS $$
BEGIN
  IF NEW.published AND NEW.source_type NOT IN ('original', 'cc') THEN
    NEW.published := false;
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS remixt_remix_publishable ON remixes;
CREATE TRIGGER remixt_remix_publishable BEFORE INSERT OR UPDATE OF published, source_type ON remixes
  FOR EACH ROW EXECUTE FUNCTION remixt_keep_remix_private();

CREATE OR REPLACE FUNCTION remixt_keep_track_private() RETURNS trigger AS $$
BEGIN
  IF NEW.visibility = 'public' AND NEW.source_type NOT IN ('original', 'cc') THEN
    NEW.visibility := 'private';
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS remixt_track_publishable ON tracks;
CREATE TRIGGER remixt_track_publishable BEFORE INSERT OR UPDATE OF visibility, source_type ON tracks
  FOR EACH ROW EXECUTE FUNCTION remixt_keep_track_private();

CREATE INDEX IF NOT EXISTS idx_tracks_source_type ON tracks(source_type);
CREATE INDEX IF NOT EXISTS idx_remixes_source_type ON remixes(source_type);

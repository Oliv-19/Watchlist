PRAGMA foreign_keys=OFF;--> statement-breakpoint
ALTER TABLE media ADD COLUMN media_type text;
ALTER TABLE media ADD COLUMN runtime integer;
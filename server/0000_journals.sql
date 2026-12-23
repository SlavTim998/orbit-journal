CREATE TABLE journals (
  account TEXT PRIMARY KEY NOT NULL,
  salt TEXT NOT NULL,
  verifier TEXT NOT NULL,
  payload TEXT NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1
);
--> statement-breakpoint
CREATE TABLE throttle (
  bucket TEXT PRIMARY KEY NOT NULL,
  expires INTEGER NOT NULL,
  hits INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX throttle_expiry ON throttle(expires);
